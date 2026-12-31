/** Wann ein Eintrag dazugekommen ist, für „Neueste zuerst“ in der Übersicht und unten im Eintrag. Kommt aus der Git-Historie, im Eintrag steht dazu nichts. */
import { execFileSync } from 'node:child_process';

/** Pfad des Eintrags → Zeitpunkt des Commits, mit dem er angelegt wurde. Umbenannte Einträge behalten ihr Datum. */
function lesen(): Map<string, string> | null {
  const daten = new Map<string, string>();
  try {
    const git = (...args: string[]) => execFileSync('git', ['-c', 'core.quotepath=false', ...args], { encoding: 'utf8', maxBuffer: 1e8, stdio: ['ignore', 'pipe', 'ignore'] });
    // Ohne vollständige Historie hätten alle alten Einträge dasselbe falsche Datum
    if (git('rev-parse', '--is-shallow-repository').trim() === 'true') return null;
    const heute = new Map<string, string>(); // früherer Name → heutiger Name
    let zeit = '';
    // Vom neuesten Commit zum ältesten
    for (const zeile of git('log', '--format=@%aI', '--name-status', '--find-renames', '--', 'src/content').split('\n')) {
      if (zeile.startsWith('@')) zeit = zeile.slice(1);
      const [art, a, b] = zeile.normalize('NFC').split('\t');
      if (art === 'A') {
        const name = heute.get(a) ?? a;
        if (!daten.has(name)) daten.set(name, zeit); // gelöscht und wieder angelegt: das letzte Anlegen zählt
        heute.delete(a);
      } else if (art.startsWith('R')) {
        heute.set(a, heute.get(b) ?? b);
        heute.delete(b);
      }
    }
  } catch {
    return null; // kein Git vorhanden
  }
  return daten;
}

const daten = lesen();
const jetzt = new Date().toISOString();

/** ISO-Zeitpunkt. Noch nicht gespeicherte (nicht committete) Einträge gelten als gerade angelegt. null: Historie fehlt */
export const hinzugefuegt = (datei = ''): string | null =>
  daten && new Date(daten.get(datei.replaceAll('\\', '/').normalize('NFC')) ?? jetzt).toISOString();
