// Links sagt der Trainer eine andere Farbe: Die Paare bleiben Rücken an Rücken sitzen. Rechts hat der Trainer „schwarz“ gesagt: Schwarz läuft zum Mattenende, Weiß fängt
export default {
  feld: [9, 6],
  aufbau({ wie, person, pfeil, sprechblase, trennung }) {
    trennung(4);
    const vorher = [], nachher = [];
    for (const y of [3.05, 4.95]) vorher.push(person(1.5, y, { haltung: 'sitzend', blick: 180, haut: y < 4 ? 'dunkel' : 'hell' }), person(2.26, y, { haltung: 'sitzend', blick: 0, farbe: 'schwarz', haut: 'hell' })); // Hautfarbe nicht passend zur Teamfarbe
    for (const y of [3.05, 4.95]) {
      nachher.push(person(5.4, y, { blick: 0, rennt: true }));
      const laeuft = person(7.1, y, { blick: 0, farbe: 'schwarz', rennt: true });
      nachher.push(laeuft);
      pfeil(laeuft, [8.65, y]);
    }
    nachher.forEach((p, i) => { wie(p, vorher[i]); }); // dieselben zwei Paare
    sprechblase(['rot'], { an: person(1.1, 1.15, { blick: 40, trainer: true, haut: 'hell' }) });
    sprechblase(['schwarz'], { an: person(5.4, 1.15, { blick: 40, trainer: true, haut: 'hell' }) });
  },
};
