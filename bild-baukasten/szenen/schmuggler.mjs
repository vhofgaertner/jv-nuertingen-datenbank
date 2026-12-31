// Schmuggler holen Gürtel aus der letzten Mattenreihe, zwei Wachleute (blau) wollen sie vorher abschlagen, der obere hat schon einen
export default {
  feld: [9, 6],
  matten: [0.5, 0],
  rot: [[8, 0, 1, 6]],
  aufbau({ teil, person, pfeil }) {
    ['gelb', 'orange', 'blau', 'gelb', 'weiss'].forEach((farbe, i) => teil('guertel', 8.5, 0.74 + i * 1.13, { farbe, drehung: [-14, 14, -10, 12, -14][i], groesse: 0.8 }));
    person(4.3, 1.7, { blick: 0, rennt: true, haut: 'hell' });
    person(4.72, 0.8, { blick: 145, farbe: 'blau', rennt: true, arme: { rechts: [4.2, 1.35] } });
    pfeil(person(1.6, 3, { blick: 0, rennt: true }), [7.9, 3]);
    person(6.3, 4.6, { haut: 'dunkel', blick: 185, farbe: 'blau', rennt: true });
    pfeil(person(2.6, 4.8, { blick: 0, rennt: true }), [5.2, 5.0], { bogen: 0.05 });
  },
};
