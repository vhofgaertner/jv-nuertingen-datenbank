// Der Hai (blau) läuft der Gruppe entgegen, alle wollen auf die andere Seite
export default {
  feld: [9, 6],
  aufbau({ person, marke, pfeil }) {
    const hai = person(6.2, 3.0, { blick: 180, farbe: 'blau', rennt: true });
    marke('hai', { x: 7.85, y: 3.0, groesse: 1.2, fuellung: 1.15 });
    pfeil(hai, [4.3, 3.0]);
    const gruppe = [0.85, 2.3, 3.7, 5.15].map((y, i) => person(i % 3 ? 1.6 : 1.2, y, { blick: 0, rennt: true }));
    pfeil(gruppe[0], [7.9, 0.85]);
    pfeil(gruppe[1], [3.7, 2.3]);
    pfeil(gruppe[2], [3.7, 3.7]);
    pfeil(gruppe[3], [7.9, 5.15]);
  },
};
