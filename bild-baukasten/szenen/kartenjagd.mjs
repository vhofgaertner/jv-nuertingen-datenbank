// Zwei Teams starten links, die Karten liegen verdeckt am anderen Ende; immer einer pro Team dreht eine Karte um
export default {
  feld: [9, 6],
  matten: [0.8, 0],
  aufbau({ teil, person, pfeil }) {
    for (const y of [0.6, 3, 5.4]) teil('huetchen', 2.3, y); // Startlinie
    for (const [i, x] of [6.5, 7.4, 8.3].entries()) for (const [j, y] of [1.05, 2.35, 3.65, 4.95].entries()) teil(i === 0 && j === 1 ? 'karte-offen' : 'karte-verdeckt', x, y);
    for (const x of [0.55, 1.2, 1.85]) { person(x, 1.8, { blick: 0 }); person(x, 4.2, { blick: 0, farbe: 'blau' }); }
    const dreht = person(5.5, 1.95, { blick: 0, arme: { rechts: [6.2, 2.35] } });
    pfeil([2.45, 1.8], dreht);
    const laeuft = person(4.5, 4.2, { blick: 0, farbe: 'blau', rennt: true });
    pfeil([2.45, 4.2], laeuft);
    pfeil(laeuft, [6.1, 3.9]);
  },
};
