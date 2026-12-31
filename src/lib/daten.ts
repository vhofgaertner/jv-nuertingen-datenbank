/** Lädt die Einträge und bereitet sie für Übersicht und Detailseiten auf. */
import { getCollection, type CollectionEntry } from 'astro:content';
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import { SAMMLUNGEN, type Feld } from '../content.config';
import { hinzugefuegt } from './hinzugefuegt';

export type Eintrag = CollectionEntry<'spiele'> & { data: Record<string, any> };

const EINZAHL: Record<string, string> = { spiele: 'Spiel', techniken: 'Technik', uebungen: 'Übung' };
export const typName = (typ: string) => EINZAHL[typ] ?? SAMMLUNGEN.find((s) => s.name === typ)?.label ?? typ;
export const typLabel = (typ: string) => SAMMLUNGEN.find((s) => s.name === typ)?.label ?? typ;
export const felderVon = (typ: string) => SAMMLUNGEN.find((s) => s.name === typ)!.fields;

/** Felder mit eigener Darstellung, die nicht im Steckbrief auftauchen (dazu alle Textfelder, siehe textFelder) */
const SONDERFELDER = new Set(['titel', 'kurz', 'sammlung', 'bild', 'videos', 'entwurf', 'body', 'autor', 'quelle']);
export const steckbriefFelder = (typ: string) =>
  felderVon(typ).filter((f) => !SONDERFELDER.has(f.name) && f.type !== 'reference' && f.type !== 'rich-text');
/** Zusätzliche Textfelder (rich-text außer body), z. B. Variationsmöglichkeiten: eigener Abschnitt unter der Beschreibung */
/** Kategorien ohne Kurzbeschreibung (Techniken) zeigen an ihrer Stelle die kurzen Textfelder, z. B. den deutschen Namen */
export const untertitelFelder = (typ: string) =>
  felderVon(typ).some((f) => f.name === 'kurz') ? [] : steckbriefFelder(typ).filter((f) => f.type === 'string' && !f.list);
export const textFelder = (typ: string) => felderVon(typ).filter((f) => f.type === 'rich-text' && f.name !== 'body');

/** Link relativ zur Basis-Adresse (nötig für GitHub Pages) */
export function pfad(p = ''): string {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
}
export const eintragLink = (e: { collection: string; id: string }) => pfad(`${e.collection}/${e.id}/`);

// ---------- Pages CMS ----------
/** Bearbeitungsoberfläche dieses Repositorys in Pages CMS (Anmeldung mit GitHub nötig) */
export const PAGES_CMS = 'https://app.pagescms.org/github/vhofgaertner/jv-nuertingen-datenbank/main';

// ---------- Titelbild: "../../assets/bilder/x.jpg" (so speichert es Pages CMS) → Datei in src/assets/bilder ----------
// Es zählt nur der Dateiname, ältere Angaben wie "/bilder/x.jpg" funktionieren also weiter.
const BILDER = import.meta.glob<{ default: ImageMetadata }>('/src/assets/bilder/*', { eager: true });
export function bild(wert: string, eintrag: string): ImageMetadata {
  const datei = BILDER[`/src/assets/bilder/${wert.replace(/^.*\//, '')}`];
  if (!datei) throw new Error(`Bild „${wert}“ in Eintrag „${eintrag}“ nicht gefunden (erwartet in src/assets/bilder/)`);
  return datei.default;
}

// ---------- Links im Text auf andere Einträge ----------
/** „/uebungen/purzelbaum/“, „../purzelbaum/“ oder die volle Adresse der Website → „uebungen/purzelbaum“. Andere Links: null */
export function linkZiel(href: string, sammlung: string): string | null {
  let url: URL;
  try { url = new URL(href, `https://eintrag.invalid/${sammlung}/x/`); } catch { return null; }
  const eigene = ['eintrag.invalid', 'localhost', new URL(import.meta.env.SITE ?? 'http://localhost').hostname];
  if (!eigene.includes(url.hostname) && !url.pathname.startsWith('/jv-nuertingen-datenbank/')) return null;
  const m = decodeURIComponent(url.pathname).match(/\/([^/]+)\/([^/]+?)(?:\.md)?\/?$/);
  return m && SAMMLUNGEN.some((s) => s.name === m[1]) ? `${m[1]}/${m[2]}` : null;
}
const textLinks = (e: Eintrag): string[] =>
  [e.body ?? '', ...textFelder(e.collection).map((f) => e.data[f.name] ?? '')]
    .flatMap((md) => [...md.matchAll(/(?<!!)\[[^\]]*\]\(<?([^)\s>]+)/g)].map((m) => linkZiel(m[1], e.collection)))
    .filter((z): z is string => Boolean(z));

// ---------- Einträge ----------
let cache: Eintrag[] | undefined;
export async function alleEintraege(): Promise<Eintrag[]> {
  if (cache) return cache;
  const sichtbar = (e: Eintrag) => import.meta.env.DEV || !e.data.entwurf;
  const alle = (await Promise.all(SAMMLUNGEN.map((s) => getCollection(s.name as 'spiele')))).flat() as Eintrag[];

  // Verweise prüfen, damit keine kaputten Links online gehen
  const ids = new Set(alle.map((e) => `${e.collection}/${e.id}`));
  for (const e of alle)
    for (const f of felderVon(e.collection).filter((f) => f.type === 'reference'))
      for (const ziel of e.data[f.name] ?? [])
        if (!ids.has(`${f.options!.collection}/${ziel}`))
          throw new Error(`Eintrag „${e.collection}/${e.id}“: ${f.label ?? f.name} verweist auf „${ziel}“, den es nicht gibt`);

  for (const e of alle)
    for (const ziel of textLinks(e))
      if (!ids.has(ziel)) throw new Error(`Eintrag „${e.collection}/${e.id}“: Ein Link im Text führt zu „${ziel}“, den es nicht gibt`);

  cache = alle.filter(sichtbar).sort((a, b) => a.data.titel.localeCompare(b.data.titel, 'de'));
  return cache;
}

const verweise = (e: Eintrag) =>
  felderVon(e.collection)
    .filter((f) => f.type === 'reference')
    .flatMap((f) => (e.data[f.name] as string[]).map((id) => `${f.options!.collection}/${id}`));

/** „Passt dazu“ gilt in beide Richtungen: eingetragene Verweise zuerst, dann Einträge, die auf diesen verweisen (auch per Link im Text).
 *  Was im eigenen Text schon verlinkt ist, wird nicht wiederholt. */
export async function verwandte(e: Eintrag): Promise<Eintrag[]> {
  const alle = await alleEintraege();
  const schluessel = (x: Eintrag) => `${x.collection}/${x.id}`;
  const eigene = verweise(e)
    .map((k) => alle.find((x) => schluessel(x) === k))
    .filter((x): x is Eintrag => Boolean(x));
  const rueck = alle.filter((x) => x !== e && [...verweise(x), ...textLinks(x)].includes(schluessel(e)));
  const imText = textLinks(e);
  return [...new Set([...eigene, ...rueck])].filter((x) => !imText.includes(schluessel(x)));
}

/** Wert eines Feldes als Liste von Texten */
export function alsListe(wert: unknown): string[] {
  if (wert === undefined || wert === null || wert === '') return [];
  return Array.isArray(wert) ? wert.map(String) : [String(wert)];
}

/** Material, das nicht immer nötig ist, steht in Klammern oder beginnt mit „evtl.“, „teilweise“, „ggf.“ oder „optional“ */
export function materialTeilen(werte: string[]): { noetig: string[]; optional: string[] } {
  const noetig: string[] = [], optional: string[] = [];
  for (const w of werte.map((x) => x.trim())) {
    const m = w.match(/^\(([^()]*)\)$/) ?? w.match(/^(?:evtl\.?|eventuell|teilweise|ggf\.?|optional:?)\s+(.+)$/i);
    m ? optional.push(m[1]) : noetig.push(w);
  }
  return { noetig, optional };
}

/** Fasst Auswahllisten zusammen, wenn alle verfügbaren Optionen gewählt sind */
const ALLE_LABELS: Record<string, string> = {
  alter: 'Alle Altersgruppen',
  niveau: 'Alle Niveaus',
};
export function kurzWerte(feld: Feld | undefined, werte: string[]): string[] {
  const alleOptionen = feld?.options?.values ?? [];
  if (alleOptionen.length > 0 && werte.length === alleOptionen.length && ALLE_LABELS[feld!.name]) {
    return [ALLE_LABELS[feld!.name]];
  }
  return werte;
}

// ---------- Für die Übersicht (Suche, Filter, Karten) ----------
export interface KatalogEintrag {
  id: string;
  typ: string;
  typName: string;
  titel: string;
  kurz: string;
  link: string;
  vorschau: string | null;
  sammlung: boolean; // fasst mehrere kleine Spiele oder Übungen zusammen
  hatVideo: boolean;
  neu: string | null; // wann dazugekommen (ISO), siehe hinzugefuegt.ts
  werte: Record<string, string[]>; // Filterwerte je Feld
  details: string[];
  meta: string[];
  suchtext: string;
  namen: string; // Titel, alternative und deutsche Namen: Treffer darin stehen in der Suche oben
}
export interface Filter {
  key: string;
  label: string;
  optionen: string[];
  nurFuer?: string; // nur sichtbar, wenn diese Kategorie gewählt ist
}

/** Angaben in der unteren Zeile der Karte, in dieser Reihenfolge, soweit die Kategorie das Feld hat */
const KARTEN_INFO = ['gruppe', 'untergruppe', 'dauer', 'gruppengroesse', 'material'];
const MAX_MATERIAL = 2; // weitere als „+3“

const istFilter = (f: Feld) => f.type === 'select' && !SONDERFELDER.has(f.name);

/** Auswahllisten werden Filter. Was in allen Kategorien vorkommt (z. B. Altersgruppe, Niveau),
 *  gilt immer und steht in der Übersicht als Einstellung über den Kategorien. */
export function filterListe(): Filter[] {
  const liste: Filter[] = [];
  const gemeinsam = (name: string) => SAMMLUNGEN.every((s) => s.fields.some((f) => f.name === name && istFilter(f)));
  for (const s of SAMMLUNGEN)
    for (const f of s.fields.filter(istFilter)) {
      const allgemein = gemeinsam(f.name);
      if (allgemein && liste.some((x) => x.key === f.name)) continue;
      const optionen = (f.options?.values ?? []).map((v) => (typeof v === 'string' ? v : v.value));
      liste.push({ key: f.name, label: f.label ?? f.name, optionen, nurFuer: allgemein ? undefined : s.name });
    }
  return liste;
}

function klartext(md = ''): string {
  return md.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[#>*_`~|-]/g, ' ');
}

/** Erster Textabsatz der Beschreibung (ohne Überschriften, Bilder, Listenzeichen), als Ersatz für eine fehlende Kurzbeschreibung. */
export function anriss(md = '', max = 220): string {
  const absatz = md
    .replace(/<[^>]+>/g, ' ')
    .split(/\n\s*\n/)
    .map((a) => a.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/^\s*(#{1,6}\s.*|[*+-]\s+|\d+\.\s+|>\s*)/gm, '').replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim())
    .find((a) => a.length > 0) ?? '';
  return absatz.length > max ? absatz.slice(0, max).replace(/\s+\S*$/, '') + ' …' : absatz;
}

export async function fuerKatalog(e: Eintrag): Promise<KatalogEintrag> {
  const d = e.data;
  const felder = felderVon(e.collection);
  const vorschau = d.bild
    ? (await getImage({ src: bild(d.bild, e.id), width: 480, height: 320, fit: 'cover', format: 'webp' })).src
    : null;

  const werte: Record<string, string[]> = {};
  for (const f of felder.filter(istFilter)) werte[f.name] = alsListe(d[f.name]);

  const hatKurz = felder.some((f) => f.name === 'kurz');
  const details = steckbriefFelder(e.collection).filter((f) => f.type === 'string' && !f.list).flatMap((f) => alsListe(d[f.name]));
  const info = KARTEN_INFO.filter((n) => felder.some((f) => f.name === n)).flatMap((n) => {
    // Material auf der Karte: nur, was man immer braucht
    const w = n === 'material' ? materialTeilen(alsListe(d[n])).noetig : alsListe(d[n]);
    if (!w.length) return [];
    if (n === 'dauer') return [`${w[0]} Min.`];
    if (n === 'material' && w.length > MAX_MATERIAL) return [`${w.slice(0, MAX_MATERIAL).join(', ')} +${w.length - MAX_MATERIAL}`];
    return [w.join(', ')];
  });
  return {
    id: e.id,
    typ: e.collection,
    typName: typName(e.collection),
    titel: d.titel.trim(),
    // Ohne Kurzbeschreibungsfeld (Techniken) stehen die Angaben (deutscher Name) auf der Karte; fehlen sie, der Anfang der Beschreibung
    kurz: hatKurz ? d.kurz || anriss(e.body) : details.join(' · ') || anriss(e.body),
    link: eintragLink(e),
    vorschau,
    sammlung: Boolean(d.sammlung),
    hatVideo: d.videos.length > 0,
    neu: hinzugefuegt(e.filePath),
    werte,
    details: hatKurz ? details : [],
    meta: info,
    namen: [d.titel, ...alsListe(d.alternativeNamen), ...alsListe(d.deutsch)].join(' '),
    suchtext: [d.titel, d.kurz ?? '', ...Object.values(werte).flat(), ...steckbriefFelder(e.collection).flatMap((f) => alsListe(d[f.name])), klartext(e.body), ...textFelder(e.collection).map((f) => klartext(d[f.name] ?? ''))].join(' '),
  };
}

// ---------- Videos ----------
/** YouTube-Link → Einbettungs-Adresse (datenschutzfreundliche Variante), sonst null */
export function youtubeEmbed(url: string): string | null {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^(www|m)\./, '');
    const id =
      host === 'youtu.be' ? u.pathname.slice(1)
      : host.endsWith('youtube.com') ? u.searchParams.get('v') ?? u.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1]
      : null;
    if (!id) return null;
    const t = u.searchParams.get('t')?.match(/^(?:(\d+)m)?(\d+)s?$/);
    const start = t ? Number(t[1] ?? 0) * 60 + Number(t[2]) : 0;
    return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0${start ? `&start=${start}` : ''}`;
  } catch {
    return null;
  }
}