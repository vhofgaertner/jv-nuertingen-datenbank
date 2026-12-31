// Zwei tragen ein krankes Kind auf den Weichboden in der Mitte, rechts wartet das nächste; die Krankheit (blau) steckt weitere an
export default {
  feld: [9.6, 6.4],
  aufbau({ teil, person, marke, pfeil }) {
    teil('weichboden', 5.3, 2.4);
    marke('kreuz', { x: 6.15, y: 2.4 });
    // Griff von außen an Handgelenken und Knöcheln, so bleiben Hände und Füße sichtbar
    const x = 2.62, y = 2.4;
    person(x, y, { haltung: 'rumpf-ruecken', blick: 0, arme: { links: [x + 0.98, y - 0.22], rechts: [x + 0.98, y + 0.22] }, beine: { links: [x - 1.56, y - 0.17], rechts: [x - 1.56, y + 0.17] } });
    const vorn = person(x + 1.58, y, { blick: 180, arme: { links: [x + 0.72, y + 0.45], rechts: [x + 0.72, y - 0.45] } });
    person(x - 2.1, y, { blick: 0, arme: { links: [x - 1.16, y - 0.41], rechts: [x - 1.16, y + 0.41] } });
    pfeil(vorn, [5.45, y]);
    person(8.4, 2.3, { haltung: 'rueckenlage', blick: -80 });

    const krankheit = person(3.6, 5.15, { blick: 0, farbe: 'blau', rennt: true });
    marke('virus', { an: krankheit, seite: 180 });
    const gesund = person(7.0, 5.05, { blick: -5, rennt: true });
    pfeil(krankheit, gesund, { bogen: 0.08 });
  },
};
