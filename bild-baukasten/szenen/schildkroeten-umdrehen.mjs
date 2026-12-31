// Schildkröten krabbeln hinüber, der Fänger (blau) in der Mitte dreht eine auf den Rücken
export default {
  feld: [9, 6],
  aufbau({ person, punkt, marke, pfeil }) {
    for (const y of [0.95, 5.05]) pfeil(person(1.95, y, { haltung: 'vierfuessler', blick: 0 }), [7.9, y]);
    marke('schildkroete', { x: 1.75, y: 3 });
    const x = 5.1, y = 2.45;
    const liegt = person(x, y, { haltung: 'rumpf-ruecken', blick: 0, arme: { links: [x + 0.45, y - 0.8], rechts: [x + 0.9, y + 0.55] }, beine: { links: [x - 1.45, y - 0.6], rechts: [x - 1.5, y + 0.45] } });
    person(x - 0.1, y + 1.2, { haltung: 'kniend', blick: -90, farbe: 'blau', arme: { links: punkt(liegt, -33, 32), rechts: punkt(liegt, 10, 32) } });
  },
};
