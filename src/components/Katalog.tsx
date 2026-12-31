/** Übersicht mit Suche, Filtern und Karten. Läuft im Browser. */
import { useEffect, useMemo, useState } from 'react';
import type { Filter, KatalogEintrag } from '../lib/daten';
import { Karte, Kartenstapel, SammlungsZeichen } from './Symbole';

interface Props {
  eintraege: KatalogEintrag[];
  filter: Filter[];
  typen: { key: string; label: string }[];
}
type Auswahl = Record<string, string[]>;

/** Ab diesem Anteil an Einträgen mit Titelbild gibt es die Kacheln mit Bild. In einer Kategorie reichen wenige Bilder,
 *  bei „Alle“ müssen es fast alle sein: Sonst stehen dort die Spiele zwischen lauter Techniken mit demselben allgemeinen Bild */
const BILDANTEIL = { kategorie: 0.2, alle: 0.9 };

/** Für die Suche: Kleinbuchstaben ohne Akzente, Bindestriche und Leerzeichen ("osotogari" findet "O-soto-gari") */
const norm = (s: string) =>
  s.toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');

const datum = (iso: string) => new Date(iso).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: '2-digit', timeZone: 'Europe/Berlin' });

export default function Katalog({ eintraege, filter, typen }: Props) {
  const [q, setQ] = useState('');
  const [typ, setTyp] = useState<string | null>(null);
  const [auswahl, setAuswahl] = useState<Auswahl>({});
  const [bereit, setBereit] = useState(false);
  const [filterOffen, setFilterOffen] = useState(false); // nur auf dem Handy relevant
  const [ansicht, setAnsicht] = useState<'kacheln' | 'liste'>('kacheln');
  const [neueste, setNeueste] = useState(false); // Neueste zuerst statt A–Z; steht nur in der Adresse, der nächste Besuch beginnt wieder mit A–Z
  const [mitBild, setMitBild] = useState(true); // Kacheln mit Titelbild oder nur mit Text, wo beides angeboten wird

  // Allgemeine Filter (in allen Kategorien, z. B. Altersgruppe, Niveau) sind eine Einstellung unter den Kategorien,
  // die übrigen stehen in der Seitenleiste
  const allgemein = useMemo(() => filter.filter((f) => !f.nurFuer), [filter]);
  const istAllgemein = (key: string) => allgemein.some((f) => f.key === key);

  // Zustand aus der Adresszeile lesen und dorthin schreiben → Filter-Links lassen sich teilen.
  // Die Einstellung wird zusätzlich für den nächsten Besuch gemerkt; ein Link hat Vorrang.
  useEffect(() => {
    const p = new URLSearchParams(location.search);
    setQ(p.get('q') ?? '');
    const t = p.get('typ');
    setTyp(t && typen.some((x) => x.key === t) ? t : null);
    setNeueste(p.get('sortierung') === 'neueste');
    let gemerkt: Auswahl = {};
    try { gemerkt = JSON.parse(localStorage.getItem('einstellung') ?? '{}'); } catch {}
    // Werte, die es nicht mehr gibt (z. B. nach dem Umbenennen einer Option in .pages.yml), verwerfen
    const wert = (f: Filter) =>
      (p.get(f.key)?.split('|') ?? (f.nurFuer ? undefined : gemerkt[f.key]))?.filter((w) => !f.optionen.length || f.optionen.includes(w));
    setAuswahl(Object.fromEntries(filter.filter((f) => wert(f)?.length).map((f) => [f.key, wert(f)!])));
    if (localStorage.getItem('ansicht') === 'liste') setAnsicht('liste');
    if (localStorage.getItem('kachelbilder') === 'nein') setMitBild(false);
    setBereit(true);
  }, []);
  // Vorliebe für den nächsten Besuch merken. Ohne Angabe zu den Bildern bleibt die bisherige Wahl erhalten
  const ansichtWaehlen = (a: 'kacheln' | 'liste', bilder = mitBild) => {
    setAnsicht(a);
    setMitBild(bilder);
    localStorage.setItem('ansicht', a);
    localStorage.setItem('kachelbilder', bilder ? 'ja' : 'nein');
  };
  // Die Ansicht mit Bildern gibt es nur, wenn genug Einträge eines haben (siehe BILDANTEIL), der Kartenstapel der Sammlungen zählt mit. Gezählt wird ohne Filter, damit der Knopf beim Filtern nicht verschwindet.
  const bilderMoeglich = useMemo(() => {
    const alle = eintraege.filter((e) => !typ || e.typ === typ);
    return alle.length > 0 && alle.filter((e) => e.vorschau || e.sammlung).length / alle.length >= (typ ? BILDANTEIL.kategorie : BILDANTEIL.alle);
  }, [eintraege, typ]);
  const zeigtBilder = bilderMoeglich && mitBild && ansicht === 'kacheln';
  useEffect(() => {
    if (!bereit) return;
    const p = new URLSearchParams();
    if (q) p.set('q', q);
    if (typ) p.set('typ', typ);
    for (const [k, v] of Object.entries(auswahl)) if (v.length) p.set(k, v.join('|'));
    if (neueste) p.set('sortierung', 'neueste');
    history.replaceState(null, '', p.size ? `?${p}` : location.pathname);
    sessionStorage.setItem('katalog', p.toString()); // für „Zurück zur Übersicht“ auf der Detailseite
    localStorage.setItem('einstellung', JSON.stringify(Object.fromEntries(allgemein.map((f) => [f.key, auswahl[f.key] ?? []]))));
  }, [q, typ, auswahl, neueste, bereit]);

  const index = useMemo(() => eintraege.map((e) => ({ e, text: norm(e.suchtext), namen: norm(e.namen) })), [eintraege]);
  // Filtergruppen ohne Treffer (z. B. Judo-Übungsform, wenn nur Athletik gewählt ist) blendet die Seitenleiste von selbst aus
  const sichtbar = useMemo(() => filter.filter((f) => !f.nurFuer || f.nurFuer === typ), [filter, typ]);
  const hatFilter = sichtbar.some((f) => f.nurFuer); // Seitenleiste nur, wenn die Kategorie eigene Filter hat

  // Treffer: alle Suchwörter UND alle Filter (innerhalb eines Filters reicht eine Option)
  const { treffer, zaehler, anderswo } = useMemo(() => {
    const woerter = q.split(/\s+/).map(norm).filter(Boolean);
    const passt = (e: KatalogEintrag, ausser?: string) =>
      sichtbar.every((f) => f.key === ausser || !auswahl[f.key]?.length || auswahl[f.key].some((w) => e.werte[f.key]?.includes(w)));
    const basis = index.filter((x) => (!typ || x.e.typ === typ) && woerter.every((w) => x.text.includes(w)));
    const imNamen = (x: (typeof index)[number]) => (woerter.length && woerter.every((w) => x.namen.includes(w)) ? 0 : 1);
    const treffer = basis
      .filter((x) => passt(x.e))
      .sort((a, b) => (neueste ? (b.e.neu ?? '').localeCompare(a.e.neu ?? '') : imNamen(a) - imNamen(b)) || a.e.titel.localeCompare(b.e.titel, 'de'))
      .map((x) => x.e);
    // Anzahl je Option, wenn man sie zusätzlich wählen würde
    const zaehler: Record<string, Record<string, number>> = {};
    for (const f of sichtbar) {
      const z: Record<string, number> = (zaehler[f.key] = {});
      for (const x of basis) if (passt(x.e, f.key)) for (const w of x.e.werte[f.key] ?? []) z[w] = (z[w] ?? 0) + 1;
    }
    // Treffer in den anderen Kategorien, für den Hinweis, wenn hier nichts gefunden wird.
    // Gezählt wie nach dem Umschalten: Suche und Einstellung bleiben, die Filter der Seitenleiste entfallen.
    const anderswo: Record<string, number> = {};
    if (typ && !treffer.length)
      for (const x of index)
        if (x.e.typ !== typ && woerter.every((w) => x.text.includes(w)) &&
            allgemein.every((f) => !auswahl[f.key]?.length || auswahl[f.key].some((w) => x.e.werte[f.key]?.includes(w))))
          anderswo[x.e.typ] = (anderswo[x.e.typ] ?? 0) + 1;
    return { treffer, zaehler, anderswo };
  }, [index, q, typ, auswahl, neueste, sichtbar, allgemein]);

  const umschalten = (key: string, wert: string) =>
    setAuswahl((a) => {
      const alt = a[key] ?? [];
      return { ...a, [key]: alt.includes(wert) ? alt.filter((x) => x !== wert) : [...alt, wert] };
    });

  const typWaehlen = (t: string | null) => {
    setTyp(t);
    // Filter, die zur neuen Kategorie nicht passen, entfernen
    setAuswahl((a) => Object.fromEntries(Object.entries(a).filter(([k]) => filter.find((f) => f.key === k && (!f.nurFuer || f.nurFuer === t)))));
  };

  // Zählt nur die Filter der Seitenleiste; die Einstellung oben bleibt beim Zurücksetzen erhalten
  const anzahlAktiv = Object.entries(auswahl).reduce((n, [k, v]) => n + (istAllgemein(k) ? 0 : v.length), 0);
  const zuruecksetzen = () => {
    setQ('');
    setAuswahl((a) => Object.fromEntries(Object.entries(a).filter(([k]) => istAllgemein(k))));
  };
  const zufall = () => treffer.length && (location.href = treffer[Math.floor(Math.random() * treffer.length)].link);

  // Optionen in der Reihenfolge aus .pages.yml, nur solche, die vorkommen (gewählte immer)
  const optionenVon = (f: Filter) => {
    const da = Object.keys(zaehler[f.key] ?? {});
    const liste = f.optionen.length ? f.optionen.filter((o) => da.includes(o)) : da.sort((a, b) => a.localeCompare(b, 'de'));
    return [...liste, ...(auswahl[f.key] ?? []).filter((g) => !liste.includes(g))];
  };

  return (
    // Bis die gespeicherten Einstellungen (Ansicht, Filter) übernommen sind, unsichtbar bleiben –
    // sonst blitzt kurz die vorgerenderte Standardansicht auf
    <div className="katalog" style={bereit ? undefined : { visibility: 'hidden' }}>
      <input
        className="suche"
        type="search"
        placeholder="Suchen … z. B. „osoto“"
        value={q}
        onChange={(ev) => setQ(ev.target.value)}
        aria-label="Suche"
      />

      <nav className="typen" aria-label="Kategorie">
        {[{ key: null, label: 'Alle' }, ...typen].map((t) => (
          <button key={t.label} type="button" className={`${t.key ? `farbe-${t.key}` : ''}${typ === t.key ? ' an' : ''}`} aria-pressed={typ === t.key} onClick={() => typWaehlen(t.key)}>
            {t.label} <span className="anzahl">{t.key ? eintraege.filter((e) => e.typ === t.key).length : eintraege.length}</span>
          </button>
        ))}
      </nav>

      {allgemein.length > 0 && (
        <div className="einstellung">
          {allgemein.map((f) => {
            const gewaehlt = auswahl[f.key] ?? [];
            return (
              <div key={f.key} className="einstellung-gruppe" role="group" aria-label={f.label}>
                <span className="einstellung-name">{f.label}</span>
                <div className="chips">
                  {/* Kein „Alle“-Chip: nichts gewählt heißt alle, wie bei den Filtern in der Seitenleiste.
                      Immer alle Optionen zeigen, auch ohne Treffer: die Einstellung soll nicht verschwinden */}
                  {(f.optionen.length ? f.optionen : optionenVon(f)).map((o) => {
                    const an = gewaehlt.includes(o);
                    return (
                      <button key={o} type="button" className={`chip${an ? ' an' : ''}${zaehler[f.key]?.[o] ? '' : ' ohne'}`} aria-pressed={an} onClick={() => umschalten(f.key, o)}>
                        {o} <span className="anzahl">{zaehler[f.key]?.[o] ?? 0}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className={`inhalt${hatFilter ? '' : ' ohne-filter'}`}>
        <aside className="filter" hidden={!hatFilter}>
          {/* Handy: Filterknopf, daneben Zurücksetzen (am PC steht Zurücksetzen über den Ergebnissen) */}
          <div className="filterzeile">
            <button type="button" className="filterknopf" aria-expanded={filterOffen} onClick={() => setFilterOffen((o) => !o)}>
              {/* Ohne Anzahl gewählter Filter: man könnte sie für die Zahl der Einträge halten. Die gewählten Filter stehen als Chips darunter. */}
              <span>Filter</span>
              {/* Gezeichneter Winkel statt ▼-Zeichen: sieht auf allen Geräten gleich aus, dreht sich beim Aufklappen */}
              <svg className="winkel" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            {(q || anzahlAktiv > 0) && <button type="button" className="link zuruecksetzen" onClick={zuruecksetzen}>Zurücksetzen</button>}
          </div>
          {/* Handy, Filter zugeklappt: gewählte Filter trotzdem zeigen, mit × zum Entfernen */}
          {!filterOffen && anzahlAktiv > 0 && (
            <div className="chips aktiv">
              {sichtbar.filter((f) => f.nurFuer).flatMap((f) =>
                (auswahl[f.key] ?? []).map((o) => (
                  <button key={`${f.key}/${o}`} type="button" className="chip an" onClick={() => umschalten(f.key, o)} aria-label={`${f.label}: ${o} entfernen`}>
                    {o} <span aria-hidden="true">×</span>
                  </button>
                )),
              )}
            </div>
          )}
          <div className={`filterinhalt${filterOffen ? ' offen' : ''}`}>
            {sichtbar.filter((f) => f.nurFuer).map((f) => {
              const opts = optionenVon(f);
              return opts.length === 0 ? null : (
                <fieldset key={f.key}>
                  <legend>{f.label}</legend>
                  <div className="chips">
                    {opts.map((o) => {
                      const an = auswahl[f.key]?.includes(o) ?? false;
                      return (
                        <button key={o} type="button" className={`chip${an ? ' an' : ''}`} aria-pressed={an} onClick={() => umschalten(f.key, o)}>
                          {o} <span className="anzahl">{zaehler[f.key]?.[o] ?? 0}</span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              );
            })}
          </div>
        </aside>

        <section aria-live="polite">
          <div className="ergebniskopf">
            <span>{treffer.length} {treffer.length === 1 ? 'Eintrag' : 'Einträge'}</span>
            <span className="aktionen">
              {/* Platz immer freihalten, damit die Zeile nicht springt, wenn der Knopf erscheint */}
              <button type="button" className="link zuruecksetzen" onClick={zuruecksetzen} style={{ visibility: q || anzahlAktiv > 0 ? 'visible' : 'hidden' }}>Zurücksetzen</button>
              <span className="umschalter" role="group" aria-label="Ansicht">
                {bilderMoeglich && (
                  <button type="button" className={zeigtBilder ? 'an' : ''} aria-pressed={zeigtBilder} onClick={() => ansichtWaehlen('kacheln', true)} title="Kacheln mit Bild">
                    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path fill="currentColor" fillRule="evenodd" d="M1 2h14v12H1zM2.5 3.5v7.2l3.2-3.4 2.6 2.7 2-1.9 3.2 3V3.5zM10.8 4.6a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6z" /></svg>
                    <span className="sr">Kacheln mit Bild</span>
                  </button>
                )}
                <button type="button" className={ansicht === 'kacheln' && !zeigtBilder ? 'an' : ''} aria-pressed={ansicht === 'kacheln' && !zeigtBilder} onClick={() => ansichtWaehlen('kacheln', bilderMoeglich ? false : mitBild)} title={bilderMoeglich ? 'Kacheln ohne Bild' : 'Kachelansicht'}>
                  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M1 1h6v6H1zM9 1h6v6H9zM1 9h6v6H1zM9 9h6v6H9z" /></svg>
                  <span className="sr">{bilderMoeglich ? 'Kacheln ohne Bild' : 'Kacheln'}</span>
                </button>
                <button type="button" className={ansicht === 'liste' ? 'an' : ''} aria-pressed={ansicht === 'liste'} onClick={() => ansichtWaehlen('liste')} title="Listenansicht">
                  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M1 2h3v3H1zM6 2.75h9v1.5H6zM1 6.5h3v3H1zM6 7.25h9v1.5H6zM1 11h3v3H1zM6 11.75h9v1.5H6z" /></svg>
                  <span className="sr">Liste</span>
                </button>
              </span>
              {eintraege.some((e) => e.neu) && (
                <button type="button" className="knopf sortierung" aria-label={`Sortierung: ${neueste ? 'Neueste zuerst' : 'A bis Z'}. Umschalten`} onClick={() => setNeueste(!neueste)} title={neueste ? 'Wieder von A bis Z sortieren' : 'Neueste zuerst'}>
                  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M5 13V3M2.2 5.8L5 3l2.8 2.8M11 3v10M8.2 10.2L11 13l2.8-2.8" /></svg>
                  {/* Zeigt, was gerade gilt */}
                  <span className="sortierung-text">{neueste ? <>Neu<span className="knopf-text">este</span></> : 'A–Z'}</span>
                </button>
              )}
              <button type="button" className="knopf" onClick={zufall} disabled={!treffer.length} title="Zufälligen Eintrag aus den Treffern öffnen">
                🎲<span className="knopf-text"> Zufällig</span>
              </button>
            </span>
          </div>

          {treffer.length === 0 ? (
            <div className="leer">
              {typ && Object.keys(anderswo).length > 0 ? (
                <>
                  <p>Nichts in {typen.find((t) => t.key === typ)?.label}.</p>
                  <p className="anderswo">
                    {typen.filter((t) => anderswo[t.key]).map((t) => (
                      <button key={t.key} type="button" className="knopf" onClick={() => typWaehlen(t.key)}>
                        {anderswo[t.key]} Treffer in {t.label} →
                      </button>
                    ))}
                  </p>
                </>
              ) : (
                <p>Nichts gefunden. Weniger Filter oder ein anderes Suchwort probieren.</p>
              )}
            </div>
          ) : (
            <ul className={`raster${ansicht === 'liste' ? ' liste' : ''}`}>
              {treffer.map((e) => (
                <li key={`${e.typ}/${e.id}`}>
                  {/* Ansicht mit Bildern: Einträge ohne Titelbild bekommen das allgemeine Bild (Karte oder Kartenstapel). Ansicht ohne Bilder: mehr Text und oben ein Streifen in der Farbe der Kategorie */}
                  <a className={`karte farbe-${e.typ}${zeigtBilder ? '' : ' ohne-bild'}`} href={e.link}>
                    {zeigtBilder && (
                      <div className="vorschau">
                        {e.vorschau ? <img src={e.vorschau} alt="" loading="lazy" width={480} height={320} /> : e.sammlung ? <Kartenstapel /> : <Karte />}
                        <span className={`typ typ-${e.typ}`}>{e.typName}</span>
                      </div>
                    )}
                    <div className="text">
                      <h3>
                        <span>
                          {e.titel}
                          {e.hatVideo && <span className="video-klein" title="Mit Video">▶</span>}
                          {e.sammlung && <SammlungsZeichen />}
                        </span>
                        <span className={`typ typ-${e.typ}`}>{e.typName}</span>
                      </h3>
                      {e.details.length > 0 && <p className="details">{e.details.join(' · ')}</p>}
                      <p className="kurz">{e.kurz}</p>
                      <p className="meta">{e.meta.join(' · ')}</p>
                      {neueste && e.neu && <p className="datum"><span className="datum-text">Hinzugefügt am </span>{datum(e.neu)}</p>}
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
