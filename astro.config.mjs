// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import { satteri } from '@astrojs/markdown-satteri';

/**
 * Die Beschreibung startet in Pages CMS mit vorgegebenen Überschriften (z. B. Ablauf / Regeln / Hinweise).
 * Wer eine davon nicht ausfüllt, soll keine leere Überschrift auf der Seite haben: Eine Überschrift ohne Inhalt
 * bis zur nächsten gleich hohen oder höheren Überschrift (oder bis zum Ende) wird entfernt.
 */
const leereUeberschriftenEntfernen = {
  name: 'leere-ueberschriften-entfernen',
  before(/** @type {any} */ wurzel, /** @type {any} */ ctx) {
    let rest = [...wurzel.children].filter((k) => k.type !== 'html' || k.value.trim()); // leere HTML-Reste zählen nicht als Inhalt
    const weg = [];
    // Wiederholen, denn ohne eine leere „### Unterpunkt“ ist auch die „## Überschrift“ darüber leer
    for (let geaendert = true; geaendert; ) {
      geaendert = false;
      rest = rest.filter((k, i, alle) => {
        const leer = k.type === 'heading' && (!alle[i + 1] || (alle[i + 1].type === 'heading' && alle[i + 1].depth <= k.depth));
        if (leer) { weg.push(k); geaendert = true; }
        return !leer;
      });
    }
    for (const k of weg) ctx.removeNode(k);
  },
};

// SITE und BASE_PATH setzt der GitHub-Workflow automatisch.
// Lokal (npm run dev) läuft die Seite unter http://localhost:4321/
export default defineConfig({
  site: process.env.SITE ?? 'http://localhost:4321',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'ignore',
  integrations: [react()],
  markdown: { processor: satteri({ mdastPlugins: [leereUeberschriftenEntfernen] }) },
});
