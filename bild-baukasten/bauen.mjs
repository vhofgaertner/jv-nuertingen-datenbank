// Setzt Titelbilder (Draufsichten) aus Bauteilen und Symbolen zusammen. Anleitung: LIESMICH.md
// Fertige Bilder landen in src/assets/bilder/
//   node bild-baukasten/bauen.mjs klofange        ein Bild
//   node bild-baukasten/bauen.mjs                 alle Bilder und die Übersicht der Bauteile
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const HIER = import.meta.dirname;
const ZIEL = path.join(HIER, '..', 'src', 'assets', 'bilder');

// ---------- Aussehen, für alle Bilder gleich ----------
const TINTE = '#1f1d1c', GRUEN = '#9bb996', ROT = '#cf8d80', FUGE = '#f3efe6';
const FARBEN = { weiss: '#ffffff', blau: '#7096b6', gelb: '#e2bb52', rot: '#c96f5f', orange: '#e08a3c', lila: '#9b82b5', schwarz: '#4c5057', grau: '#8d9399' };
const SCHATTEN = '#7d9d79', SCHATTEN_ROT = '#ab6d61'; // auf grüner und auf roter Matte
const HAUT = '#e8c9a8'; // steht so in den Bauteilen
const HAEUTE = { hell: { haut: HAUT }, mittel: { haut: '#bd8558', haar: '#3a312d' }, dunkel: { haut: '#80502f', haar: '#2b2422' } }; // mittel und dunkel haben immer dunkle Haare
const HAUTFOLGE = ['hell', 'dunkel', 'hell', 'hell', 'hell', 'hell', 'mittel', 'hell', 'hell', 'hell']; // der Reihe nach, der Name des Bildes entscheidet, wo es losgeht
const BETONT = { gelb: '#f2cf5b', lila: '#b79fd6' };
const HAAR = '#5b4030'; // steht so in den Bauteilen und bleibt beim Trainer, alle anderen bekommen der Reihe nach diese Haarfarben:
const HAARE = ['#5b4030', '#86613f', '#d3b475', '#3a312d', '#5b4030', '#d3b475', '#86613f', '#5b4030', '#3a312d', '#d3b475'];
const GURT = '#d3a43b'; // steht so in den Bauteilen
const GUERTEL = { gelb: '#e6bf45', orange: '#dd8242', gruen: '#5f9152', blau: '#4f76a3', braun: '#7b5236' };
const GURTPAARE = [['gelb', 'gruen'], ['orange', 'blau'], ['gruen', 'orange'], ['blau', 'gelb'], ['braun', 'gelb'], ['orange', 'gelb'], ['gruen', 'braun']]; // höchstens zwei Farben je Bild, der Name des Bildes entscheidet
const LIEGT = ['person-liegend', 'person-rumpf', 'person-rumpf-ruecken']; // Arme und Beine setzen anders an als im Stand
const BEUGT = ['person-verbeugt', 'person-absprung']; // Oberkörper nach vorn gebeugt
const FLACH = ['weichboden', 'matte-umgedreht', 'reifen', 'karte-verdeckt', 'karte-offen', 'guertel']; // liegt am Boden: Pfeile laufen darüber
const BREITE = 1200, HOEHE = 800; // Verhältnis 3:2 wie auf der Karte, die Matte füllt das ganze Bild
const RAND = 0.01; // so weit bleibt alles vom Bildrand weg (Anteil an der Breite)
const STRICH = 4.6, PFEILSTRICH = 8, PFEILSPITZE = 30, TEMPOSTRICH = 6; // im fertigen Bild, unabhängig vom Maßstab
const MARKE = 60; // Radius der weißen Scheibe in cm
const FUELLUNG = 0.75; // so weit reicht ein Symbol höchstens in seine Scheibe
const LUFT = 7; // Abstand einer Marke zur Person in cm
const PFEILLUFT = 24; // Abstand der Pfeile zu Personen und Geräten in cm
const MATTE = 1.5; // Kantenlänge einer 1 x 1 m großen Matte in den Maßen der Szenen: Personen sind absichtlich größer als in echt gezeichnet, die Matten wachsen mit
const TRAINER = 1.17; // Erwachsene sind etwas größer

// Wo ein Arm oder Bein am Körper beginnt, in cm nach vorn und nach rechts
function ansatz(was, art, seite) {
  const [vor, quer] = was === 'person-vierfuessler' && art === 'arm' ? [14, 30] : LIEGT.includes(was) ? { arm: [12, 32], bein: [-46, 16] }[art] : BEUGT.includes(was) ? { arm: [28, 32], bein: [-12, 17] }[art] : { arm: [2, 31], bein: [0, 17] }[art];
  return [vor, seite === 'links' ? -quer : quer];
}

const zahl = (n) => String(Math.round(n * 10) / 10);
const grad = (g) => (g * Math.PI) / 180;
const meldungen = [];

// ---------- Bauteile und Symbole einlesen ----------
const speicher = {};
function laden(ordner, name) {
  return (speicher[`${ordner}/${name}`] ??= (() => {
    const datei = path.join(HIER, ordner, `${name}.svg`);
    if (!fs.existsSync(datei)) {
      const da = fs.readdirSync(path.join(HIER, ordner)).map((d) => d.replace('.svg', ''));
      throw new Error(`„${name}“ gibt es in ${ordner}/ nicht. Vorhanden: ${da.join(', ')}`);
    }
    const inhalt = fs.readFileSync(datei, 'utf8').replace(/^[\s\S]*?<svg[^>]*>\s*/, '').replace(/\s*<\/svg>\s*$/, '');
    return { inhalt, umriss: punkte(inhalt, name) };
  })());
}

// Hängende Arme (data-arm) weglassen, wenn die Person diesen Arm für etwas anderes braucht
const ohneArme = (inhalt, seiten) => seiten.reduce((s, seite) => s.replace(new RegExp(`\\s*<\\w+ data-arm="${seite}"[^>]*/>`, 'g'), ''), inhalt);

// Punkte auf allen Linien eines Bauteils: Grundlage für Mitte, Größe und Abstände
function punkte(inhalt, name) {
  const liste = [];
  const strecke = (a, b) => {
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4));
    for (let i = 0; i <= n; i++) liste.push([a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]);
  };
  for (const [, art, attribute] of inhalt.matchAll(/<(\w+)\s([^>]*?)\/?>/g)) {
    const wert = (k) => Number(attribute.match(new RegExp(`(?:^|\\s)${k}="([^"]*)"`))?.[1] ?? 0);
    const anfang = liste.length;
    if (art === 'circle') {
      for (let i = 0; i < 48; i++) liste.push([wert('cx') + wert('r') * Math.cos(grad(i * 7.5)), wert('cy') + wert('r') * Math.sin(grad(i * 7.5))]);
    } else if (art === 'rect') {
      const [x, y, b, h] = ['x', 'y', 'width', 'height'].map(wert);
      const ecken = [[x, y], [x + b, y], [x + b, y + h], [x, y + h], [x, y]];
      for (let i = 0; i < 4; i++) strecke(ecken[i], ecken[i + 1]);
    } else if (art === 'path') {
      const d = attribute.match(/(?:^|\s)d="([^"]*)"/)[1];
      if (/[^MLCZ\d\s.,-]/.test(d)) throw new Error(`${name}.svg: Pfade dürfen nur die Befehle M, L, C und Z (Großbuchstaben) enthalten.`);
      let p, start;
      for (const [, befehl, rest] of d.matchAll(/([MLCZ])([^MLCZ]*)/g)) {
        const w = (rest.match(/-?\d*\.?\d+/g) ?? []).map(Number);
        if (befehl === 'M') p = start = w;
        else if (befehl === 'Z') strecke(p, start);
        else for (let i = 0; i < w.length; i += befehl === 'C' ? 6 : 2) {
          if (befehl === 'L') { strecke(p, [w[i], w[i + 1]]); p = [w[i], w[i + 1]]; continue; }
          const k = [p, [w[i], w[i + 1]], [w[i + 2], w[i + 3]], [w[i + 4], w[i + 5]]];
          for (let j = 0; j <= 16; j++) {
            const t = j / 16, u = 1 - t, g = [u ** 3, 3 * u * u * t, 3 * u * t * t, t ** 3];
            liste.push([0, 1].map((a) => g.reduce((s, x, n) => s + x * k[n][a], 0)));
          }
          p = k[3];
        }
      }
    } else throw new Error(`${name}.svg: <${art}> wird nicht unterstützt, nur path, circle und rect.`);
    const dick = wert('stroke-width') / 2; // dicke Linien (z. B. Geweih) zählen mit ihrer Breite
    if (dick) for (const [x, y] of liste.slice(anfang)) liste.push([x - dick, y], [x + dick, y], [x, y - dick], [x, y + dick]);
  }
  return liste;
}

const kasten = (p) => {
  const x = p.map((q) => q[0]), y = p.map((q) => q[1]);
  return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)];
};

// Wörter in Sprechblasen: nur ganz kurze, sonst sind sie auf der Karte nicht lesbar
const WOERTER = ['hey', 'hi', 'hajime'], WORT = 0.55;
const wortBreite = (name) => { const [x0, , x1] = kasten(laden('symbole', name).umriss); return (x1 - x0) * WORT + 14; };

// Symbol so setzen, dass links/rechts und oben/unten gleich viel Platz bleibt und alle gleich groß wirken
function symbolSvg(name, x, y, radius, m, fest) { // fest: vorgegebener Maßstab, damit Wörter gleich große Buchstaben haben
  const { inhalt, umriss } = laden('symbole', name);
  const [x0, y0, x1, y1] = kasten(umriss), mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
  const weite = Math.max(...umriss.map((p) => Math.hypot(p[0] - mx, p[1] - my)), 0.58 * Math.sqrt((x1 - x0) * (y1 - y0))); // volle Formen (Ball) etwas kleiner
  const s = fest ?? (radius * FUELLUNG) / weite;
  return `<g transform="translate(${zahl(x * m)} ${zahl(y * m)}) scale(${(s * m).toFixed(4)}) translate(${zahl(-mx)} ${zahl(-my)})" stroke-width="${(STRICH / s / m).toFixed(2)}">\n${raender(inhalt, STRICH / s / m)}\n</g>`;
}

// Bänder (Gürtel, Schlange): der dunkle Rand soll in jedem Maßstab so dick sein wie alle anderen Umrisse
const raender = (inhalt, strich) => inhalt.replace(/class="rand"([^>]*) stroke-width="([\d.]+)"/g, (_, rest, b) => `${rest.trim()} stroke-width="${zahl(Number(b) + strich * 2)}"`);

// Arm (Ärmel und Hand) oder Bein (Hose und Fuß) in Maßen des Bauteils
function gliedSvg(von, nach, bein, knie, naht = true, flach) {
  if (knie) { // angewinkelt: Oberschenkel und Unterschenkel als ein Stück mit Ecke am Knie, Fuß wie beim geraden Bein. Arme genauso mit Ellbogen und Hand
    const saum = bein ? -16 : -9;
    const richtung = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
    const u = richtung(von, knie), v = richtung(knie, nach), k = 13.5 / (1 + u[0] * v[0] + u[1] * v[1]), aussen = u[0] * v[1] - u[1] * v[0] > 0 ? -1 : 1;
    const neben = (o, r, vor, quer) => [o[0] + r[0] * vor - r[1] * quer, o[1] + r[1] * vor + r[0] * quer];
    const ecke = (q) => [knie[0] - (u[1] + v[1]) * k * q, knie[1] + (u[0] + v[0]) * k * q], zu = (a, b) => a.map((w, n) => w + (b[n] - w) * 0.6);
    const a = neben(knie, u, 0, 13.5 * aussen), b = neben(knie, v, 0, 13.5 * aussen), e = ecke(aussen); // außen ist das Knie rund
    const ort = (q) => q.map(zahl).join(' ');
    const fuss = gliedSvg(knie, nach, bein).split('\n')[0];
    return `${fuss}\n<path d="M${ort(neben(von, u, 0, 14.5 * aussen))}L${ort(a)}C${ort(zu(a, e))} ${ort(zu(b, e))} ${ort(b)}L${ort(neben(nach, v, saum, 12.5 * aussen))}L${ort(neben(nach, v, saum, -12.5 * aussen))}L${ort(ecke(-aussen))}L${ort(neben(von, u, 0, -14.5 * aussen))}Z" class="farbe" fill="#ffffff"/>`;
  }
  const l = Math.hypot(nach[0] - von[0], nach[1] - von[1]), u = [(nach[0] - von[0]) / l, (nach[1] - von[1]) / l];
  const p = (o, vor, quer) => `${zahl(o[0] + u[0] * vor - u[1] * quer)} ${zahl(o[1] + u[1] * vor + u[0] * quer)}`;
  const saum = bein ? -16 : flach ? -5 : -9, k = 0.5523, [a, b] = [16, 9.5];
  const ende = bein
    ? `<path d="M${p(nach, 0, 0)}C${p(nach, 0, b * k)} ${p(nach, a * k - a, b)} ${p(nach, -a, b)}C${p(nach, -a - a * k, b)} ${p(nach, -2 * a, b * k)} ${p(nach, -2 * a, 0)}C${p(nach, -2 * a, -b * k)} ${p(nach, -a - a * k, -b)} ${p(nach, -a, -b)}C${p(nach, a * k - a, -b)} ${p(nach, 0, -b * k)} ${p(nach, 0, 0)}Z" fill="${HAUT}"/>`
    : flach // Handfläche von oben, z. B. gegen eine andere gedrückt: schmal, quer zum Blick
    ? `<path d="M${[[-5.5, -9], [-5.5, 9]].map(([v, q]) => [nach[0] + v, nach[1] + q].map(zahl).join(' ')).join('L')}C${[[-5.5, 16.5], [5.5, 16.5], [5.5, 9]].map(([v, q]) => [nach[0] + v, nach[1] + q].map(zahl).join(' ')).join(' ')}L${[nach[0] + 5.5, nach[1] - 9].map(zahl).join(' ')}C${[[5.5, -16.5], [-5.5, -16.5], [-5.5, -9]].map(([v, q]) => [nach[0] + v, nach[1] + q].map(zahl).join(' ')).join(' ')}Z" fill="${HAUT}"/>`
    : `<circle cx="${zahl(nach[0])}" cy="${zahl(nach[1])}" r="12.6" fill="${HAUT}"/>`;
  return `${ende}\n<path${naht ? '' : ' data-naht="weg"'} d="M${p(von, 0, 14.5)}L${p(nach, saum, 12.5)}L${p(nach, saum, -12.5)}L${p(von, 0, -14.5)}Z" class="farbe" fill="#ffffff"/>`;
}

// Waagerecht gestreckte Arme (data-naht="weg") gehen ohne Strich und ohne Knick in den Rumpf über: Der Ärmel ist die Hülle um
// Schulter und Ärmelende. Unter dem Rumpf liegt er mit Umriss, darüber noch einmal nur als Fläche, die den Strich dazwischen verdeckt.
// Der Rumpf ist die Form, die vorn in der Mitte beginnt (M… 0C…). Er wird etwas schmaler, sonst wirken die Schultern zu breit
function ohneNaht(inhalt, strich) {
  const RUMPF = /<path d="(M[\d.]+ 0C[^"]*)"[^>]*class="farbe"[^>]*\/>/, fund = inhalt.match(RUMPF), flaechen = [];
  if (!fund || !inhalt.includes('data-naht="weg"')) return inhalt;
  const liegt = /-6[0-9]/.test(fund[1]), SCHULTER = liegt ? 0.98 : 0.88, AERMEL = liegt ? 0.8 : 0.86;
  const schmal = fund[0].replace(fund[1], fund[1].replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${x} ${zahl(y * SCHULTER)}`));
  const rand = punkte(schmal, 'Rumpf'), breit = Math.max(...rand.map((p) => p[1])), vorn = rand.find((p) => p[1] === breit)[0];
  const schulter = liegt ? 5 : vorn > 5 ? vorn - 7 : -Infinity; // im Liegen und vorgebeugt beginnt der Ärmel erst an der Schulter, im Stand liegt sie in der Mitte
  const pfad = (p) => `M${p.map((q) => q.map((v) => v.toFixed(2)).join(' ')).join('L')}Z`;
  const aussen = `paint-order="stroke" stroke-width="${(strich * 2).toFixed(2)}"`; // Strich nur außen: So treffen sich die Umrisse ohne Reste
  const neu = inhalt.replace(/data-naht="weg" d="([^"]*)"/g, (_, d) => {
    const z = d.match(/-?\d*\.?\d+/g).map(Number), [a, b, c, e] = [0, 2, 4, 6].map((i) => [z[i], z[i + 1]]);
    const seite = Math.sign(a[1] + e[1]), m = [(a[0] + e[0]) / 2, ((a[1] + e[1]) / 2) * SCHULTER], h = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2];
    const ende = [b, c].map((q) => [h[0] + (q[0] - h[0]) * AERMEL, h[1] + (q[1] - h[1]) * AERMEL]);
    const l = Math.hypot(h[0] - m[0], h[1] - m[1]), u = [(h[0] - m[0]) / l, (h[1] - m[1]) / l];
    const achsel = schulter - 23 * Math.max(0, -u[0]); // zeigt der Arm schräg nach unten, setzt der Ärmel tiefer am Rumpf an, sonst wird er oben zu dünn
    const form = huelle([...rand.filter((p) => p[1] * seite >= breit - 19 && p[0] >= achsel), ...ende]);
    const innen = schneiden(form, [-u[0], -u[1]], -(u[0] * m[0] + u[1] * m[1] + (liegt ? 42 : 33))); // nur bis kurz hinter die Schulter, sonst liegt die Fläche auf dem anderen Arm
    flaechen.push(`<path d="${pfad(innen)}" class="farbe" fill="#ffffff" stroke="none"/>`);
    return `${aussen} d="${pfad(form)}"`;
  });
  return neu.replace(RUMPF, () => [schmal.replace('<path', `<path ${aussen}`), ...flaechen].join('\n'));
}
// Konvexe Hülle, und was davon auf der Seite n·p >= d liegt
function huelle(p) {
  const s = [...p].sort((a, b) => a[0] - b[0] || a[1] - b[1]), halb = (q) => { const h = []; for (const v of q) { while (h.length > 1 && (h.at(-1)[0] - h.at(-2)[0]) * (v[1] - h.at(-2)[1]) - (h.at(-1)[1] - h.at(-2)[1]) * (v[0] - h.at(-2)[0]) <= 1e-9) h.pop(); h.push(v); } return h.slice(0, -1); };
  return [...halb(s), ...halb(s.reverse())];
}
const schneiden = (p, n, d) => p.flatMap((a, i) => {
  const b = p[(i + 1) % p.length], x = n[0] * a[0] + n[1] * a[1] - d, y = n[0] * b[0] + n[1] * b[1] - d, t = x / (x - y);
  return [...(x >= 0 ? [a] : []), ...(x >= 0 !== y >= 0 ? [[a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]] : [])];
});

// Hilfen für Linien aus vielen Punkten
const teilen = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
const laenge = (p) => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
function gleichmaessig(p, schritt = 2) { // gleich lange Schritte (cm)
  const n = Math.max(2, Math.round(laenge(p) / schritt)), l = laenge(p) / n, neu = [p[0]];
  let rest = l;
  for (let i = 1; i < p.length; i++) {
    let a = p[i - 1], d = Math.hypot(p[i][0] - a[0], p[i][1] - a[1]);
    while (d >= rest && neu.length < n) { a = [0, 1].map((j) => a[j] + ((p[i][j] - a[j]) * rest) / d); neu.push(a); d -= rest; rest = l; }
    rest -= d;
  }
  return [...neu, p.at(-1)];
}

// ---------- Ein Bild ----------
// Alle Orte in Metern (= Matten), gemessen von der linken oberen Ecke. 0 Grad = nach rechts, 90 Grad = nach unten
const nummer = (name) => [...name].reduce((n, z) => (n * 31 + z.charCodeAt(0)) % 9973, 7); // aus dem Namen des Bildes, immer dieselbe
function bild(name, { feld = [9, 6], matten = [0, 0], rot = [], fugen, guertel = GURTPAARE[nummer(name) % GURTPAARE.length], aufbau }) {
  if (Math.abs(feld[0] / feld[1] - 1.5) > 0.001) throw new Error(`${name}: Das Feld muss das Verhältnis 3:2 haben, z. B. 6 x 4, 9 x 6 oder 12 x 8.`);
  const m = BREITE / (feld[0] * 100); // Bildpunkte je cm
  let koepfe = 0, gurte = 0;
  const unten = [], pfeile = [], oben = [], gesetzt = [], bunt = []; // bunt: Striche farbiger Wege
  const merken = (was, x, y, umriss) => {
    const teil = { was, x, y, umriss };
    gesetzt.push(teil);
    return teil;
  };

  // Vom Bauteil aufs Feld und zurück (alles in cm)
  const aufsFeld = ({ x, y, drehung, sx, sy }, [a, b]) => {
    const c = Math.cos(grad(drehung)), s = Math.sin(grad(drehung));
    return [x + a * sx * c - b * sy * s, y + a * sx * s + b * sy * c];
  };
  const amTeil = ({ x, y, drehung, sx, sy }, [a, b]) => {
    const c = Math.cos(grad(drehung)), s = Math.sin(grad(drehung));
    return [((a - x) * c + (b - y) * s) / sx, (-(a - x) * s + (b - y) * c) / sy];
  };
  const teilSvg = (t) => {
    if (!t.schatten) return koerperSvg(t);
    const ton = rot.some(([x, y, b, h]) => t.x > x * 100 && t.x < (x + b) * 100 && t.y > y * 100 && t.y < (y + h) * 100) ? SCHATTEN_ROT : SCHATTEN;
    return koerperSvg(t).replace(/(fill|stroke)="#[^"]*"/g, `$1="${ton}"`).replace('<g ', `<g stroke="${ton}" `);
  };
  // Einzelner Arm über allen Personen: nur außerhalb des eigenen Rumpfs zu sehen, die Fläche (flick) verdeckt den Strich an der Schulter
  let ausschnitte = 0;
  const ausserhalb = (was, arm, flick) => {
    const rumpf = laden('bauteile', was).inhalt.match(/ d="(M[\d.]+ 0C[^"]*)"[^>]*class="farbe"/)[1], id = `aussen-${++ausschnitte}`;
    return `<clipPath id="${id}"><path clip-rule="evenodd" d="M-300 -300L300 -300L300 300L-300 300Z${rumpf}"/></clipPath>\n<g clip-path="url(#${id})">\n${arm}\n</g>\n${flick}`;
  };
  const koerperSvg = ({ was, blass, verdeckt, waagerecht, gurt, x, y, drehung, sx, sy, farbe, glieder, aussehen, ohne, nur, flicken = {}, flick }) => {
    const glatt = (t) => (verdeckt ? t.split('\n').filter((z) => !z.includes(GURT) && !/fill="none"/.test(z)).join('\n') : t); // liegt jemand darauf: ohne Gürtel und Revers, sonst schauen Reste davon hervor
    const roh = glatt(ohneArme(waagerecht ? laden('bauteile', was).inhalt : laden('bauteile', was).inhalt.replaceAll(' data-naht="weg"', ''), ohne)).replaceAll(HAAR, HAEUTE[aussehen?.haut]?.haar ?? aussehen?.haar ?? HAAR).replaceAll(GURT, gurt ?? GURT), arme = '<!--arme-->'; // steht in der Datei, wenn die Arme nicht ganz unten liegen sollen
    const inhalt = ohneNaht(roh.includes(arme) ? roh.replace(arme, glieder.join('\n')) : [...glieder, roh, ...(nur === undefined ? Object.values(flicken).map((f) => f(1)) : [])].join('\n'), STRICH / m / sx).split('\n').slice(...(nur === undefined ? [0] : [nur * 2, nur * 2 + 2])).join('\n'); // nur: ein einzelner Arm (zwei Zeilen: Hand und Ärmel)
    const mitHaut = inhalt.replaceAll(HAUT, HAEUTE[aussehen?.haut ?? 'hell'].haut);
    const bunt = farbe ? mitHaut.replace(/class="farbe"([^>]*?) (fill|stroke)="[^"]*"/g, `class="farbe"$1 $2="${FARBEN[farbe]}"`) : mitHaut;
    return `<g${blass ? ` opacity="${blass}"` : ''} transform="translate(${zahl(x * m)} ${zahl(y * m)}) rotate(${zahl(drehung)}) scale(${(m * sx).toFixed(4)} ${(m * sy).toFixed(4)})" stroke-width="${(STRICH / m / sx).toFixed(2)}">\n${flick ? ausserhalb(was, raender(bunt, STRICH / m / sx), flick) : raender(bunt, STRICH / m / sx)}\n</g>`;
  };

  function teil(was, xm, ym, { drehung = 0, groesse = 1, farbe, spiegeln } = {}) {
    if (farbe && !FARBEN[farbe]) throw new Error(`${name}: Farbe „${farbe}“ gibt es nicht. Vorhanden: ${Object.keys(FARBEN).join(', ')}`);
    const t = { was, x: xm * 100, y: ym * 100, drehung, sx: groesse, sy: spiegeln ? -groesse : groesse, farbe, glieder: [], ohne: [] };
    t.umriss = laden('bauteile', was).umriss.map((p) => aufsFeld(t, p));
    (FLACH.includes(was) ? unten : oben).push(t);
    gesetzt.push(t);
    return t;
  }
  function person(x, y, { blick = 0, haltung, trainer, farbe = trainer ? 'grau' : undefined, spiegeln, rennt, springt, blass, verdeckt, haende, haut, waagerecht = /liegend|rumpf|lage/.test(haltung), arme = {}, beine = {} } = {}) { // waagerecht: Arme auf Schulterhöhe gestreckt oder im Liegen, dann ohne Strich an der Schulter. Nur ein Arm: 'links' oder 'rechts'
    const p = teil(haltung ? `person-${haltung}` : 'person', x, y, { drehung: blick, farbe, spiegeln, groesse: trainer ? TRAINER : 1 });
    p.waagerecht = waagerecht;
    p.haende = haende;
    p.verdeckt = verdeckt;
    if (laden('bauteile', p.was).inhalt.includes(GURT)) {
      const zur = farbe === 'blau' ? guertel.filter((g) => g !== 'blau') : guertel; // Blau auf Blau sieht man nicht
      p.gurt = GUERTEL[zur[[0, 1, 0, 0, 1][gurte++ % 5] % zur.length]];
    }
    p.aussehen = trainer ? { haut: haut ?? (nummer(name) % 6 ? 'hell' : 'dunkel') } : { haar: HAARE[koepfe % HAARE.length], haut: haut ?? HAUTFOLGE[(nummer(name) + koepfe) % HAUTFOLGE.length] };
    if (!trainer) koepfe++;
    for (const [seite, ziel] of Object.entries(beine)) glied(p, 'bein', seite, ziel);
    if (!arme) for (const seite of ['links', 'rechts']) armFrei(p, seite);
    else for (const [seite, ziel] of Object.entries(arme)) glied(p, 'arm', seite, ziel, waagerecht === true || waagerecht === seite);
    p.blass = blass; // z. B. 0.4: dieselbe Person kurz vorher
    if (springt) { // in der Luft: Der Schatten liegt daneben am Boden und zählt zum Umriss, Pfeile enden davor
      const hoch = springt === true ? 34 : springt * 100;
      unten.push({ ...p, x: p.x + 14, y: p.y + hoch, schatten: true });
      p.umriss.push(...p.umriss.map(([a, b]) => [a + 14, b + hoch]));
    }
    if (rennt) for (const [quer, l] of [[-30, 24], [0, 36], [30, 24]]) { // drei Bewegungsstriche hinter dem Rücken, zählen zum Umriss: Pfeile enden davor
      const strich = teilen(8, (t) => aufsFeld(p, [-38 - l * t, quer]));
      pfeile.push(`<path d="M${[strich[0], strich.at(-1)].map((q) => q.map((v) => zahl(v * m)).join(' ')).join('L')}" fill="none" stroke-width="${TEMPOSTRICH}"/>`);
      p.umriss.push(...strich);
    }
    return p;
  }
  // Dieselbe Person noch einmal, z. B. in der zweiten Hälfte eines geteilten Bildes: gleiche Haut, gleiche Haare
  const wie = (p, vorbild) => Object.assign(p.aussehen, vorbild.aussehen);
  // Ort am Körper einer Person, z. B. ihre rechte Schulter: punkt(p, 0, 35). Angaben in cm nach vorn und nach rechts
  const punkt = (p, vor, rechts) => aufsFeld(p, [vor, rechts]).map((v) => v / 100);
  // Ort auf einem Kreis um (x, y)
  const rund = (x, y, radius, winkel) => [x + radius * Math.cos(grad(winkel)), y + radius * Math.sin(grad(winkel))];

  // Der hängende Arm auf dieser Seite fällt weg
  function armFrei(p, seite) {
    const { inhalt } = laden('bauteile', p.was), vorher = punkte(ohneArme(inhalt, p.ohne), p.was).length;
    p.ohne.push(seite);
    p.umriss = [...punkte(ohneArme(inhalt, p.ohne), p.was).map((q) => aufsFeld(p, q)), ...p.umriss.slice(vorher)];
  }

  // Arm oder Bein bis zu einem Ort auf dem Feld, liegt unter dem eigenen Körper
  function glied(p, art, seite, ziel, waagerecht) {
    const von = ansatz(p.was, art, seite), hoechstens = art === 'bein' ? 120 : Array.isArray(ziel[0]) ? 132 : 98; // angewinkelte Arme dürfen länger sein, sie legen sich um etwas herum
    const [knie, ende] = Array.isArray(ziel[0]) ? ziel : [undefined, ziel], cm = (o) => amTeil(p, [o[0] * 100, o[1] * 100]); // zwei Orte: angewinkeltes Bein über das Knie
    const nach = cm(ende), k = knie && cm(knie), lang = laenge(k ? [von, k, nach] : [von, nach]);
    if (lang < 24 || lang > hoechstens) meldungen.push(`${name}: Ein ${art === 'arm' ? 'Arm' : 'Bein'} (${seite}) ist mit ${Math.round(lang)} cm zu ${lang < 24 ? 'kurz' : 'lang'}.`);
    if (art === 'arm') armFrei(p, seite);
    const svg = gliedSvg(von, nach, art === 'bein', k, art === 'bein' || !waagerecht, p.haende === 'flach');
    if (k && art === 'arm' && waagerecht) { // angewinkelt auf Schulterhöhe, z. B. eingehakt: Eine Fläche verdeckt den Strich zwischen Ärmel und Schulter
      const l = Math.hypot(k[0] - von[0], k[1] - von[1]), u = [(k[0] - von[0]) / l, (k[1] - von[1]) / l], b = 13.2 - STRICH / m / 2;
      const ort = (vor, quer) => [von[0] + u[0] * vor - u[1] * quer, von[1] + u[1] * vor + u[0] * quer].map(zahl).join(' ');
      (p.flicken ??= {})[seite] = (vorn) => `<path d="M${ort(vorn, -b)}L${ort(l * 0.75, -b)}L${ort(l * 0.75, b)}L${ort(vorn, b)}Z" class="farbe" fill="#ffffff" stroke="none"/>`;
    }
    p.glieder.push(svg);
    p.armNr = { ...p.armNr, ...(art === 'arm' && { [seite]: p.glieder.length - 1 }) };
    p.umriss.push(...punkte(svg, art).map((q) => aufsFeld(p, q)));
  }

  // Eine Person hält eine andere am Handgelenk (art: 'arm') oder am Knöchel (art: 'bein'). Beides liegt in einer Linie,
  // so verschwindet die gehaltene Hand oder der Fuß ganz unter dem Griff. lang: Abstand des Griffs vom Körper in cm
  function halten(wer, seite, wen, art, seiteWen, lang = art === 'arm' ? 55 : 86) {
    if (oben.indexOf(wer) < oben.indexOf(wen)) meldungen.push(`${name}: Wer jemanden hält, muss in der Szene nach ihm kommen.`);
    const von = aufsFeld(wen, ansatz(wen.was, art, seiteWen)), zu = aufsFeld(wer, ansatz(wer.was, 'arm', seite)), l = Math.hypot(zu[0] - von[0], zu[1] - von[1]);
    const ort = (d) => [0, 1].map((i) => (von[i] + ((zu[i] - von[i]) * d) / l) / 100);
    glied(wen, art, seiteWen, ort(art === 'arm' ? lang : lang + 16), wen.waagerecht);
    glied(wer, 'arm', seite, ort(lang));
  }

  // Eine Person umklammert den Arm einer anderen: Ihr Arm auf dieser Seite geht unter dem Arm der anderen durch, der andere darüber.
  // Beide Arme vorher mit arme: { … } angeben
  function umklammern(wer, seite, wen, seiteWen) {
    const nr = wer.armNr[seite];
    oben.splice(oben.indexOf(wer), 0, { ...wer, glieder: [...wer.glieder], nur: nr }, { ...wen, nur: wen.armNr[seiteWen] });
    wer.glieder.splice(nr, 1);
  }

  // Zwei haken sich unter: Der Arm von wer geht unter dem Arm von wen durch, seine Hand schaut vor dessen Brust heraus.
  // Beide Arme vorher angewinkelt und mit waagerecht: true angeben, der Aufruf kommt nach allen Personen
  function einhaken(wer, seite, wen, seiteWen) {
    for (const [p, s] of [[wer, seite], [wen, seiteWen]]) {
      const nr = p.armNr[s];
      oben.push({ ...p, glieder: [...p.glieder], nur: nr, flick: p.flicken[s](1) });
      p.glieder[nr] = '\n'; // Platz bleibt, damit die Nummern der anderen Glieder stimmen
      delete p.flicken[s];
    }
  }

  // Nachbarn fassen sich an den Händen oder haken sich ein. ring: der Letzte hält den Ersten
  function kette(personen, { ring = false, eingehakt = false } = {}) {
    const seite = (p, zu) => (amTeil(p, [zu.x, zu.y])[1] > 0 ? 'rechts' : 'links');
    personen.forEach((a, i) => {
      const b = personen[i + 1] ?? (ring ? personen[0] : null);
      if (!b) return;
      if (!eingehakt) {
        const l = Math.hypot(b.x - a.x, b.y - a.y), ort = (t) => [(a.x + (b.x - a.x) * t) / 100, (a.y + (b.y - a.y) * t) / 100];
        glied(a, 'arm', seite(a, b), ort(0.5 - 6 / l));
        glied(b, 'arm', seite(b, a), ort(0.5 + 6 / l));
        return;
      }
      armFrei(a, seite(a, b));
      armFrei(b, seite(b, a));
      const [p, q] = [[a, b], [b, a]].map(([v, w]) => aufsFeld(v, [LIEGT.includes(v.was) ? 12 : 0, seite(v, w) === 'rechts' ? 34 : -34]).map((v) => v * m));
      const d = `M${p.map(zahl).join(' ')}L${q.map(zahl).join(' ')}`, dick = 25 * m;
      oben.splice(Math.min(...personen.map((v) => oben.indexOf(v))), 0,
        `<path d="${d}" stroke-width="${zahl(dick + STRICH * 2)}"/>`, `<path d="${d}" stroke="${FARBEN[a.farbe ?? 'weiss']}" stroke-width="${zahl(dick)}"/>`);
      if (a.waagerecht && b.waagerecht) oben.splice(Math.max(...personen.map((v) => oben.indexOf(v))) + 1, 0, `<path d="${d}" stroke="${FARBEN[a.farbe ?? 'weiss']}" stroke-width="${zahl(dick)}" stroke-linecap="butt"/>`); // im Liegen ohne Strich an der Schulter
    });
  }

  // Platz direkt neben einer Person (oder Gruppe) suchen: von außen heranrücken bis zum festen Abstand
  function daneben(an, seite, radius, abstand = LUFT) {
    const alle = [an].flat(), p = alle.flatMap((t) => t.umriss);
    const x = alle.reduce((s, t) => s + t.x, 0) / alle.length, y = alle.reduce((s, t) => s + t.y, 0) / alle.length;
    const u = [Math.cos(grad(seite)), Math.sin(grad(seite))];
    let d = 600;
    while (d > 0 && p.every((q) => Math.hypot(q[0] - x - u[0] * d, q[1] - y - u[1] * d) >= radius + abstand)) d--;
    return [x + u[0] * (d + 1), y + u[1] * (d + 1)];
  }
  const ort = ({ an, seite = 0, x, y, abstand }, radius) => (an ? daneben(an, seite, radius, abstand) : [x * 100, y * 100]);
  const ring = (x, y, r) => Array.from({ length: 60 }, (_, i) => [x + r * Math.cos(grad(i * 6)), y + r * Math.sin(grad(i * 6))]);

  // Symbol auf weißer Scheibe. Ort: { x, y } oder { an: person, seite: Grad }
  function marke(was, wo) {
    const r = MARKE * (wo.groesse ?? 1), [x, y] = ort(wo, r);
    for (const t of gesetzt) if (wo.an && t.umriss.some((q) => Math.hypot(q[0] - x, q[1] - y) < r)) meldungen.push(`${name}: Marke „${was}“ überdeckt „${t.was}“.`);
    oben.push(`<circle cx="${zahl(x * m)}" cy="${zahl(y * m)}" r="${zahl(r * m)}" fill="${wo.grund ? FARBEN[wo.grund] : '#fff'}"/>`, symbolSvg(was, x, y, r * (wo.fuellung ?? 1), m));
    return merken(`Marke ${was}`, x, y, ring(x, y, r));
  }
  // Symbol ohne Scheibe
  function symbol(was, wo) {
    const r = 33 * (wo.groesse ?? 1), [x, y] = ort(wo, r * FUELLUNG);
    oben.push(symbolSvg(was, x, y, r, m));
    return merken(`Symbol ${was}`, x, y, ring(x, y, r * FUELLUNG));
  }

  // Pfeile laufen immer unter Personen und Geräten. Von/nach: Person, Gerät, Marke oder [x, y]
  const mitte = (o) => (Array.isArray(o) ? [o[0] * 100, o[1] * 100] : [o.x, o.y]);
  function pfeil(von, nach, { bogen = 0, ...wahl } = {}) {
    const a = mitte(von), b = mitte(nach), k = [(a[0] + b[0]) / 2 - (b[1] - a[1]) * bogen, (a[1] + b[1]) / 2 + (b[0] - a[0]) * bogen];
    zeichnen(teilen(300, (t) => [0, 1].map((i) => (1 - t) ** 2 * a[i] + 2 * (1 - t) * t * k[i] + t * t * b[i])), von, nach, wahl);
  }
  // Längerer Laufweg durch mehrere Punkte. eckig: gerade Strecken, Ecken mit diesem Radius in m (true = 0.16)
  function weg(orte, { eckig = false, ...wahl } = {}) {
    const p = orte.map(mitte), n = p.length - 1, linie = [];
    if (eckig) {
      linie.push(p[0]);
      for (let i = 1; i < n; i++) {
        const [e, r] = [p[i], (q) => { const l = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), k = Math.min(eckig === true ? 16 : eckig * 100, l / 2) / l; return [0, 1].map((j) => p[i][j] + (q[j] - p[i][j]) * k); }];
        const a = r(p[i - 1]), b = r(p[i + 1]);
        linie.push(...teilen(20, (t) => [0, 1].map((j) => (1 - t) ** 2 * a[j] + 2 * (1 - t) * t * e[j] + t * t * b[j])));
      }
      linie.push(p[n]);
    } else for (let i = 0; i < n; i++) {
      const [q0, q1, q2, q3] = [p[i - 1] ?? p[i], p[i], p[i + 1], p[i + 2] ?? p[i + 1]];
      linie.push(...teilen(40, (t) => [0, 1].map((j) => 0.5 * (2 * q1[j] + (q2[j] - q0[j]) * t + (2 * q0[j] - 5 * q1[j] + 4 * q2[j] - q3[j]) * t * t + (3 * q1[j] - q0[j] - 3 * q2[j] + q3[j]) * t ** 3))));
    }
    zeichnen(gleichmaessig(linie), orte[0], orte[n], wahl);
  }
  // Laufweg auf einem Kreis um (x, y), von einem Winkel zum anderen
  const kreisbahn = (x, y, radius, von, bis, wahl = {}) => zeichnen(teilen(120, (t) => rund(x * 100, y * 100, radius * 100, von + (bis - von) * t)), [], [], wahl);

  // Fertige Linie (Punkte in cm) kürzen und als Pfeil ablegen
  function zeichnen(p, von, nach, { ball = false, beidseitig = false, huepfen = 0, hoehe = 0.24, farbe }) {
    const nah = (o, q) => !Array.isArray(o) && o.umriss.some((r) => Math.hypot(r[0] - q[0], r[1] - q[1]) < PFEILLUFT);
    let i0 = 0, i1 = p.length - 1;
    for (let i = 0; i < p.length; i++) if (nah(von, p[i])) i0 = i;
    for (let i = p.length - 1; i >= i0; i--) if (nah(nach, p[i])) i1 = i;
    if (laenge(p.slice(i0, i1 + 1)) < 30) return meldungen.push(`${name}: Für einen Pfeil ist zu wenig Platz.`);
    p = gleichmaessig(p.slice(i0, i1 + 1));
    const quer = (i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; };
    if (huepfen) p = p.map((q, i) => { const h = hoehe * 100 * Math.sign(huepfen) * Math.abs(Math.sin((Math.PI * huepfen * i) / (p.length - 1))), n = quer(i); return [q[0] + n[0] * h, q[1] + n[1] * h]; });
    const ton = farbe ? FARBEN[farbe] : TINTE, g = farbe ? 38 : PFEILSPITZE, spitzen = [];
    let q = p.map((v) => v.map((w) => w * m));
    const spitze = () => { // Spitze ans Ende setzen, Linie davor enden lassen
      const e = q.at(-1), vor = (l) => { let i = q.length - 1; while (i > 0 && Math.hypot(q[i][0] - e[0], q[i][1] - e[1]) < l) i--; return i; };
      const b = q[vor(g)], l = Math.hypot(e[0] - b[0], e[1] - b[1]), u = [(e[0] - b[0]) / l, (e[1] - b[1]) / l];
      const ort = (r, s) => [e[0] - u[0] * r - u[1] * s, e[1] - u[1] * r + u[0] * s];
      spitzen.push(`<path d="M${[ort(0, 0), ort(g, g / 2), ort(g, -g / 2)].map((v) => v.map(zahl).join(' ')).join('L')}Z" fill="${ton}"/>`);
      q = [...q.slice(0, vor(g * 0.8) + 1), ort(g * 0.7, 0)];
    };
    spitze();
    if (beidseitig) { q.reverse(); spitze(); }
    const strich = (l, dick, f) => `<path d="M${l.map((v) => v.map(zahl).join(' ')).join('L')}" fill="none" stroke="${f}" stroke-width="${dick}"`;
    if (!farbe) return pfeile.push(...spitzen, `${strich(q, PFEILSTRICH, ton)}${ball ? ' stroke-dasharray="20 17"' : ''}/>`);
    // Farbig: etwas dicker und mit dunklem Rand, sonst sieht man ihn auf der Matte schlecht. Beim Ballweg gehen die Striche genau auf, vor der Spitze bleibt eine Lücke
    let stuecke = [q];
    if (ball) {
      const fein = gleichmaessig(q, 1), takt = (fein.length - 1) / Math.max(1, Math.round(laenge(q) / 46));
      stuecke = Array.from({ length: Math.round((fein.length - 1) / takt) }, (_, i) => fein.slice(Math.round(i * takt), Math.round(i * takt) + 17))
        .filter((a) => bunt.every((b) => a.every((v) => b.every((w) => Math.hypot(v[0] - w[0], v[1] - w[1]) > 22)))); // kreuzt er einen anderen farbigen Weg, fällt dort ein Strich weg
    }
    bunt.push(...stuecke);
    pfeile.push(...stuecke.flatMap((l) => [`${strich(l, 12 + STRICH * 2, TINTE)}/>`, `${strich(l, 12, ton)}/>`]), ...spitzen);
  }
  const ballweg = (von, nach, wahl = {}) => pfeil(von, nach, { ...wahl, ball: true });

  // Farbiger Fleck am Boden: Dieses Körperteil berührt die Matte
  const kontakt = (farbe, ...orte) => { for (const [x, y] of orte) unten.push(`<circle cx="${zahl(x * 100 * m)}" cy="${zahl(y * 100 * m)}" r="${zahl(21 * m)}" fill="${BETONT[farbe]}" stroke="none"/>`); };

  // Gürtel als Leine oder Seil zwischen zwei Orten
  function gurt(von, nach, { bogen = 0, farbe = 'gelb' } = {}) {
    const [a, b] = [mitte(von), mitte(nach)].map((p) => p.map((v) => v * m)), k = [(a[0] + b[0]) / 2 - (b[1] - a[1]) * bogen, (a[1] + b[1]) / 2 + (b[0] - a[0]) * bogen];
    const d = `M${a.map(zahl).join(' ')}Q${k.map(zahl).join(' ')} ${b.map(zahl).join(' ')}`, dick = 9 * m;
    oben.push(`<path d="${d}" fill="none" stroke-linecap="square" stroke-width="${zahl(dick + STRICH * 2)}"/>`, `<path d="${d}" fill="none" stroke-linecap="square" stroke="${FARBEN[farbe]}" stroke-width="${zahl(dick)}"/>`);
  }

  // Gerade Linie auf der Matte, z. B. Start oder Mittellinie
  const linie = (von, nach) => unten.push(`<path d="M${mitte(von).map((v) => zahl(v * m)).join(' ')}L${mitte(nach).map((v) => zahl(v * m)).join(' ')}" stroke="#fff" stroke-width="13" stroke-linecap="butt"/>`);

  // Zwei Szenen nebeneinander, z. B. mit und ohne Musik: schräger weißer Schnitt mit Rand. Die Matten verschieben sich so, dass in der Mitte des Schnitts eine Fuge liegt
  const fuge = matten.map((v) => Math.round((v % MATTE) * 100) / 100); // erste Fuge von links und von oben
  function trennung(x, y) { // mit y: zusätzlich ein Schnitt quer, dann sind es vier Felder. trennung(null, y): nur quer
    const d = [...(x ? [`M${zahl(x * 100 * m + 34)} -10L${zahl(x * 100 * m - 34)} ${HOEHE + 10}`] : []), ...(y ? [`M-10 ${zahl(y * 100 * m + 24)}L${BREITE + 10} ${zahl(y * 100 * m - 24)}`] : [])].join('');
    if (x && !matten[0]) fuge[0] = x % MATTE;
    for (const [dick, farbe] of [[22 + STRICH * 2, TINTE], [22, '#fff']]) unten.push(`<path d="${d}" stroke="${farbe}" stroke-width="${dick}" stroke-linecap="butt"/>`);
  }

  // Sprechblase rechts oder links neben einer Person, mit versatz höher (-) oder tiefer (+). Symbole mit gleichem Abstand. Zusammengehöriges als Liste, z. B. ['zwei', 'hand']
  function sprechblase(symbole, { an, seite = 'rechts', groesse = 1, betont = {}, versatz = 0, blase = 1 }) {
    const wort = WOERTER.includes(symbole[0]), r = 46 * blase, h = wort ? 88 * groesse : 104 * blase, plaetze = []; // Mitte jedes Symbols
    let b = 16;
    for (const s of symbole) for (const [i, name] of [s].flat().entries()) {
      const breit = wort ? wortBreite(name) * groesse : !Array.isArray(s) ? 88 * blase : i ? 80 : 60; // die Zahl steht nah bei ihrem Symbol
      if (Array.isArray(s) && !i && plaetze.length) b += 18;
      plaetze.push([name, b + breit / 2]);
      b += breit;
    }
    b += 16;
    const rund = wort ? 26 : 30, d = seite === 'links' ? -1 : 1;
    const spitze = [kasten(an.umriss)[d > 0 ? 2 : 0] + LUFT * d, an.y - 8 + Math.sign(versatz) * 14 + (versatz > 0 ? 16 : 0)], y = versatz ? an.y + versatz * 100 - h / 2 : spitze[1] - h / 2 - 14, x = (v) => spitze[0] + (26 + v) * d;
    const P = (px, py) => [px, py].map((v) => zahl(v * m)).join(' '), R = zahl(rund * m), ecke = (px, py) => `A${R} ${R} 0 0 ${d > 0 ? 1 : 0} ${P(px, py)}`;
    oben.push(`<path d="M${P(x(rund), y)}L${P(x(b - rund), y)}${ecke(x(b), y + rund)}L${P(x(b), y + h - rund)}${ecke(x(b - rund), y + h)}L${P(x(rund), y + h)}${ecke(x(0), y + h - rund)}${versatz > 0 ? `L${P(x(0), y + h / 2 + 12)}` : ''}L${P(...spitze)}L${P(x(0), versatz > 0 ? y + rund : y + h / 2 - 12)}L${P(x(0), y + rund)}${ecke(x(rund), y)}Z" fill="#fff"/>`);
    const anfang = Math.min(x(0), x(b));
    for (const [name, wo] of plaetze) {
      if (betont[name]) oben.push(`<circle cx="${zahl((anfang + wo) * m)}" cy="${zahl((y + h / 2) * m)}" r="${zahl(41 * m)}" fill="${BETONT[betont[name]]}" stroke="none"/>`);
      oben.push(symbolSvg(name, anfang + wo, y + h / 2, r * groesse, m, wort ? WORT * groesse : undefined));
    }
    return merken('Sprechblase', x(b / 2), y + h / 2, [[x(0), y], [x(b), y], [x(b), y + h], [x(0), y + h], spitze]);
  }

  // Aufprall: drei kurze Striche rund um eine Hand oder einen Fuß, der auf die Matte schlägt. richtung: wohin sie zeigen, vom Körper weg
  function schlag([x, y], richtung, { klein } = {}) { // klein: nur zwei kurze Striche, wenn viele Personen klatschen
    for (const [w, l] of klein ? [[-24, 11], [24, 11]] : [[-52, 15], [0, 19], [52, 15]]) {
      const [a, b] = [22, 22 + l].map((r) => rund(x * 100, y * 100, r, richtung + w));
      pfeile.push(`<path d="M${[a, b].map((q) => q.map((v) => zahl(v * m)).join(' ')).join('L')}" fill="none" stroke-width="${TEMPOSTRICH}"/>`);
    }
  }

  aufbau({ teil, person, wie, punkt, rund, halten, umklammern, einhaken, kette, marke, symbol, pfeil, weg, kreisbahn, ballweg, gurt, linie, trennung, kontakt, schlag, sprechblase });

  for (const { was, umriss } of gesetzt) {
    const [x0, y0, x1, y1] = kasten(umriss), rand = FLACH.includes(was) ? 0 : RAND * feld[0] * 100;
    if (x0 < rand || y0 < rand || x1 > feld[0] * 100 - rand || y1 > feld[1] * 100 - rand) meldungen.push(`${name}: „${was}“ ist zu nah am Bildrand.`);
  }
  const fertig = (liste) => liste.map((t) => (typeof t === 'string' ? t : teilSvg(t)));

  const matte = BREITE / feld[0], linien = [];
  for (let x = fuge[0] || MATTE; x < feld[0]; x += MATTE) linien.push(`M${zahl(x * matte)} 0V${HOEHE}`);
  for (let y = fuge[1] || MATTE; y < feld[1]; y += MATTE) linien.push(`M0 ${zahl(y * matte)}H${BREITE}`);
  return svg(BREITE, HOEHE, [
    ...rot.map(([x, y, b, h]) => `<rect x="${zahl(x * matte)}" y="${zahl(y * matte)}" width="${zahl(b * matte)}" height="${zahl(h * matte)}" fill="${ROT}" stroke="none"/>`),
    `<path d="${linien.join('')}" fill="none" stroke="${FUGE}" stroke-width="${fugen === 'breit' ? 13 : 3}" stroke-linecap="butt"/>`,
    ...fertig(unten), ...pfeile, ...fertig(oben),
  ]);
}

// Zeichenfläche mit grüner Matte
const svg = (b, h, zeilen) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b} ${h}" width="1800" height="${Math.round((1800 * h) / b)}" stroke="${TINTE}" stroke-width="${STRICH}" stroke-linecap="round" stroke-linejoin="round">\n<rect width="${b}" height="${h}" fill="${GRUEN}" stroke="none"/>\n${zeilen.join('\n')}\n</svg>\n`;

// ---------- Übersicht aller Bauteile, alle im selben Maßstab ----------
function uebersicht() {
  const B = 1350, zeilen = [];
  let y = 40;
  const namen = (o) => fs.readdirSync(path.join(HIER, o)).filter((d) => d.endsWith('.svg')).map((d) => d.replace('.svg', '')).sort();
  // eine Reihe nebeneinander, Beschriftung darunter; stück = { n, b, h, zeichnen(mitteX, mitteY) }
  const reihe = (stuecke) => {
    const h = Math.max(...stuecke.map((s) => s.h)), luft = (B - stuecke.reduce((s, t) => s + t.b, 0)) / (stuecke.length + 1);
    let x = luft;
    for (const s of stuecke) {
      zeilen.push(s.zeichnen(x + s.b / 2, y + h / 2), `<text x="${zahl(x + s.b / 2)}" y="${zahl(y + h + 34)}" font-family="Arial, sans-serif" font-size="18" text-anchor="middle" fill="${TINTE}" stroke="none">${s.n}</text>`);
      x += s.b + luft;
    }
    y += h + 80;
  };
  const alleReihen = (stuecke) => {
    let r = [], b = 0;
    for (const s of stuecke) {
      if (b + s.b + 40 * (r.length + 2) > B) { reihe(r); r = []; b = 0; }
      r.push(s); b += s.b;
    }
    reihe(r);
  };
  const teile = namen('bauteile').map((n) => {
    const { inhalt, umriss } = laden('bauteile', n), [x0, y0, x1, y1] = kasten(umriss);
    return { n, h: y1 - y0, b: Math.max(x1 - x0, n.length * 9.5), zeichnen: (x, my) => `<g transform="translate(${zahl(x - (x0 + x1) / 2)} ${zahl(my - (y0 + y1) / 2)})" stroke-width="4">\n${raender(inhalt, 4)}\n</g>` };
  });
  const personen = teile.filter((t) => t.n.startsWith('person')), geraete = teile.filter((t) => !t.n.startsWith('person'));
  alleReihen(personen);
  alleReihen(geraete.sort((a, b) => a.h - b.h || a.b - b.b));
  alleReihen(namen('symbole').map((n) => ({ n, b: MARKE * 2, h: MARKE * 2, zeichnen: (x, my) => `<circle cx="${zahl(x)}" cy="${zahl(my)}" r="${MARKE}" fill="#fff"/>\n${symbolSvg(n, x, my, MARKE, 1)}` })));
  return svg(B, Math.round(y - 15), zeilen);
}

// ---------- Speichern ----------
function alsPng(bilder) {
  const ordner = fs.mkdtempSync(path.join(os.tmpdir(), 'bild-baukasten-'));
  try {
    for (const [name, inhalt] of bilder) fs.writeFileSync(path.join(ordner, `${name}.svg`), inhalt);
    execFileSync('inkscape', ['--export-type=png', ...bilder.map(([name]) => path.join(ordner, `${name}.svg`))], { stdio: 'ignore' });
    for (const [name] of bilder) fs.copyFileSync(path.join(ordner, `${name}.png`), path.join(ZIEL, `${name}.png`));
  } catch {
    throw new Error('Die Bilder konnten nicht gespeichert werden. Ist Inkscape installiert und im Suchpfad (PATH)?');
  } finally {
    fs.rmSync(ordner, { recursive: true });
  }
}

const gewuenscht = process.argv.slice(2);
const alle = fs.readdirSync(path.join(HIER, 'szenen')).map((d) => d.replace('.mjs', ''));
const bilder = [];
for (const name of gewuenscht.length ? gewuenscht : alle) {
  if (!alle.includes(name)) throw new Error(`„${name}“ gibt es in szenen/ nicht. Vorhanden: ${alle.join(', ')}`);
  const { default: beschreibung } = await import(pathToFileURL(path.join(HIER, 'szenen', `${name}.mjs`)));
  bilder.push([name, beschreibung.zeichnung ? svg(BREITE, HOEHE, [beschreibung.zeichnung]) : bild(name, beschreibung)]); // zeichnung: fertiges SVG statt einer Szene auf der Matte
}
alsPng(bilder);
for (const [name] of bilder) console.log(`fertig: src/assets/bilder/${name}.png`);
if (!gewuenscht.length) fs.writeFileSync(path.join(HIER, 'uebersicht.svg'), uebersicht());
for (const t of meldungen) console.warn(`Achtung: ${t}`);
