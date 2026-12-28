/** Nachbearbeitung der fertigen Beschreibung (HTML) auf der Detailseite. */
import { alleEintraege, eintragLink, linkZiel, type Eintrag } from './daten';

/** Links auf andere Einträge: richtige Adresse einsetzen (Basis-Adresse von GitHub Pages). Ziele, die nicht online sind (Entwürfe), werden zu Text. */
export async function linksAnpassen(html: string, e: Eintrag): Promise<string> {
  const alle = await alleEintraege();
  return html.replace(/<a\b([^>]*?)href="([^"]*)"([^>]*)>([\s\S]*?)<\/a>/g, (ganz, vor, href, nach, text) => {
    const ziel = linkZiel(href, e.collection);
    if (!ziel) return ganz;
    const eintrag = alle.find((x) => `${x.collection}/${x.id}` === ziel);
    return eintrag ? `<a${vor}href="${eintragLink(eintrag)}"${nach}>${text}</a>` : text;
  });
}

/** Ab so vielen Punkten der Form „**Name:** Beschreibung“ in einem Abschnitt (Überschrift 2) wird dieser eingeklappt.
 *  Kurze Abschnitte wie „Worauf es ankommt“ und nummerierte Listen bleiben offen. */
const AB_PUNKTEN = 6;
/** … aber nur, wenn im ganzen Eintrag mindestens so viele zusammenkommen (sonst z. B. kurze Abfolgen wie „Pizza backen“) */
const AB_GESAMT = 8;
const PUNKT = /^\s*(<p>)?\s*<strong>([\s\S]*?)<\/strong>\s*(\([^)]*\))?\s*:?\s*([\s\S]*)$/;

/** Zerlegt das HTML in Listenpunkte der obersten Ebene und den Text dazwischen */
function zerlegen(html: string): { punkt: boolean; text: string }[] {
  const teile: { punkt: boolean; text: string }[] = [];
  let tiefe = 0, ab = 0;
  for (const m of html.matchAll(/<li\b[^>]*>|<\/li>/g)) {
    if (m[0] !== '</li>') {
      if (tiefe++ === 0) { teile.push({ punkt: false, text: html.slice(ab, m.index) }); ab = m.index + m[0].length; }
    } else if (--tiefe === 0) { teile.push({ punkt: true, text: html.slice(ab, m.index) }); ab = m.index + m[0].length; }
  }
  return [...teile, { punkt: false, text: html.slice(ab) }];
}

export function sammlungEinklappen(html: string): { html: string; eingeklappt: boolean } {
  let anzahl = 0;
  const neu = html.split(/(?=<h[12]\b)/).map((abschnitt) => {
    const fertig = abschnittEinklappen(abschnitt);
    anzahl += fertig?.match(/<details class="punkt">/g)?.length ?? 0;
    return fertig ?? abschnitt;
  });
  return anzahl < AB_GESAMT ? { html, eingeklappt: false } : { html: neu.join(''), eingeklappt: true };
}

function abschnittEinklappen(html: string): string | null {
  const teile = zerlegen(html);
  let nummeriert = false;
  const punkte = teile.map((t) => {
    if (!t.punkt) {
      const liste = [...t.text.matchAll(/<(ul|ol)\b/g)].at(-1);
      if (liste) nummeriert = liste[1] === 'ol';
      return null;
    }
    const m = nummeriert ? null : t.text.match(PUNKT);
    return m && !m[2].includes('<a') && m[4].replace(/<[^>]+>/g, '').trim() ? m : null;
  });
  if (punkte.filter(Boolean).length < AB_PUNKTEN) return null;
  return teile.map((t, i) => {
    if (!t.punkt) return t.text;
    const m = punkte[i];
    if (m) {
      const [, p, name, zusatz, rest] = m;
      return `<li class="klapp"><details class="punkt"><summary><strong>${name.replace(/:\s*$/, '')}</strong>${zusatz ? ` ${zusatz}` : ''}</summary><div>${p ?? ''}${rest}</div></details></li>`;
    }
    // Punkt besteht nur aus einem Link: führt zur eigenen Seite der Übung
    const nurLink = /^\s*(<p>)?\s*(<strong>)?<a\b[^>]*>[^<]*<\/a>(<\/strong>)?(<\/p>)?\s*$/.test(t.text);
    return `<li class="${nurLink ? 'verweis' : 'schlicht'}">${t.text}</li>`;
  }).join('');
}
