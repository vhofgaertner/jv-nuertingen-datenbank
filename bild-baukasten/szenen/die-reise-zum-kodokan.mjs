// Links läuft die Musik: Alle bewegen sich durch die Halle. Rechts ist sie aus: Dieselben vier haben einen Partner gefunden und lösen die Aufgabe (Haltegriff)
export default {
  feld: [9, 6],
  guertel: ['gelb', 'gruen'],
  aufbau({ teil, person, marke, weg, trennung, umklammern }) {
    const musik = (x, symbol) => marke(symbol, { an: teil('musikbox', x, 5.1, { groesse: 1.25 }), seite: -90, fuellung: 1.2 });
    trennung(4.5);
    musik(0.95, 'note');
    const alle = [
      [0.95, 0.95, 15, , [2.0, 1.25], [2.7, 0.75], [3.7, 1.0]],
      [3.75, 2.2, 170, 'blau', [2.8, 2.35], [2.1, 1.95], [1.1, 2.4]],
      [2.3, 3.65, 10, , [3.0, 3.75], [3.45, 3.3], [4.05, 3.5]],
      [3.75, 5.2, 190, 'blau', [3.0, 5.0], [2.5, 5.35], [1.9, 5.0]],
    ].map(([x, y, blick, farbe, ...orte]) => { const p = person(x, y, { blick, farbe }); weg([p, ...orte]); return p; });

    // Mune-gatame: Blau kniet neben Weiß, Brust auf Brust, und umklammert mit beiden Armen den Arm von Weiß
    const paar = (x, y, dreh, vonWeiss, vonBlau) => {
      const w = (dreh * Math.PI) / 180, ort = (a, b) => [x + a * Math.cos(w) - b * Math.sin(w), y + a * Math.sin(w) + b * Math.cos(w)];
      const weiss = person(...ort(0.1, -0.2), { haltung: 'rumpf-ruecken', verdeckt: true, blick: dreh, arme: { links: ort(-0.02, -1.33), rechts: ort(0.95, 0.35) }, beine: { links: ort(-1.4, -0.5), rechts: ort(-1.4, 0.15) } });
      const blau = person(...ort(0.03, 0.1), { haltung: 'verbeugt', blick: dreh - 90, farbe: 'blau', arme: { links: [ort(-0.33, -0.6), ort(0.34, -0.86)], rechts: [ort(0.41, -0.6), ort(-0.24, -0.89)] }, beine: { links: [ort(-0.42, 0.6), ort(-0.32, 1.05)], rechts: [ort(0.48, 0.6), ort(0.38, 1.05)] } });
      umklammern(blau, 'links', weiss, 'links');
      for (const [p, vorher] of [[weiss, vonWeiss], [blau, vonBlau]]) p.haar = vorher.haar;
    };
    musik(5.5, 'note-aus');
    paar(6.6, 1.6, -6, alle[0], alle[1]);
    paar(7.75, 4.55, 8, alle[2], alle[3]);
  },
};
