/**
 * Liest die Felder aus .pages.yml und macht daraus die Prüfregeln für die Einträge.
 * Felder änderst du nur in .pages.yml, nicht hier.
 */
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { defineCollection } from 'astro:content';
import { glob, type Loader } from 'astro/loaders';
import { z } from 'astro/zod';

export interface Feld {
  name: string;
  label?: string;
  type: string;
  required?: boolean;
  list?: boolean | object;
  fields?: Feld[];
  options?: { multiple?: boolean | object; values?: (string | { value: string })[]; collection?: string };
}
interface Sammlung { name: string; label: string; path: string; fields: Feld[] }

const PAGES_YML = readFileSync('.pages.yml', 'utf8');
export const SAMMLUNGEN: Sammlung[] = parse(PAGES_YML).content;

const werte = (f: Feld) => (f.options?.values ?? []).map((v) => (typeof v === 'string' ? v : v.value));
const mehrfach = (f: Feld) => Boolean(f.list || f.options?.multiple);

/** Ein Feld aus .pages.yml → Prüfregel */
function regel(f: Feld): z.ZodType {
  let r: z.ZodType;
  switch (f.type) {
    case 'number': r = z.number(); break;
    case 'boolean': return z.boolean().default(false);
    case 'select': r = z.enum(werte(f) as [string, ...string[]]); break;
    case 'object': r = z.object(Object.fromEntries((f.fields ?? []).map((u) => [u.name, regel(u)]))); break;
    // Verweise: Pages CMS speichert den Dateipfad, von Hand reicht der Dateiname
    case 'reference': r = z.string().transform((s) => s.replace(/^.*\//, '').replace(/\.md$/, '')); break;
    default: r = z.string(); // string, text, image
  }
  if (mehrfach(f))
    // Pflichtfeld: mindestens ein Wert. Sonst leere Liste als Vorgabe, damit Astro immer eine saubere Liste bekommt
    return f.required
      ? z.array(r, { error: `„${f.label ?? f.name}“ ist ein Pflichtfeld` }).min(1, `„${f.label ?? f.name}“ ist ein Pflichtfeld: mindestens eine Angabe auswählen`)
      : z.array(r).default([]);
  return f.required ? r : r.optional().nullable();
}

/** Liest die Einträge eines Ordners. Astro merkt sich eingelesene Einträge und bemerkt Änderungen an .pages.yml nicht:
 *  Neue Felder würden fehlen, bis man jeden Eintrag einzeln ändert. Deshalb hier alles neu einlesen, wenn sich .pages.yml geändert hat. */
function eintraege(ordner: string): Loader {
  const dateien = glob({ pattern: '*.md', base: ordner });
  return {
    ...dateien,
    load: async (kontext) => {
      const stand = kontext.generateDigest(PAGES_YML);
      if (kontext.meta.get('pages-yml') !== stand) {
        kontext.store.clear();
        kontext.meta.set('pages-yml', stand);
      }
      await dateien.load(kontext);
    },
  };
}

export const collections = Object.fromEntries(
  SAMMLUNGEN.map((s) => [
    s.name,
    defineCollection({
      loader: eintraege(s.path),
      schema: z.object(Object.fromEntries(s.fields.filter((f) => f.name !== 'body').map((f) => [f.name, regel(f)]))),
    }),
  ]),
);