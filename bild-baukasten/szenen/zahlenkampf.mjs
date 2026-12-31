// Der Trainer ruft „2“: Aus jedem Team rennt die Nummer 2 (die mittlere der drei) zum Knäuel in der Mitte
export default {
  feld: [9.9, 6.6],
  matten: [0.45, 1],
  aufbau({ teil, person, pfeil, sprechblase }) {
    teil('guertel-knoten', 4.95, 4, { groesse: 1.3 });
    for (const y of [2.55, 5.45]) { person(2.1, y, { haltung: 'bauchlage', blick: 0 }); person(7.8, y, { haltung: 'bauchlage', blick: 180, farbe: 'blau' }); }
    const a = person(2.75, 4, { blick: 0, rennt: true }), b = person(7.15, 4, { blick: 180, farbe: 'blau', rennt: true });
    a.aussehen.haar = '#3a312d'; // nicht dieselbe Farbe wie daneben
    pfeil(a, [4.2, 4]); pfeil(b, [5.7, 4]);
    const trainer = person(4.18, 1.2, { blick: 90, trainer: true });
    sprechblase(['zwei'], { an: trainer });
  },
};
