// Links sagt der Trainer eine andere Farbe: Die Paare bleiben Rücken an Rücken sitzen. Rechts hat der Trainer „schwarz“ gesagt: Schwarz läuft zum Mattenende, Weiß fängt
export default {
  feld: [9, 6],
  aufbau({ person, pfeil, sprechblase, trennung }) {
    trennung(4);
    const vorher = [], nachher = [];
    for (const y of [3.05, 4.95]) vorher.push(person(1.5, y, { haltung: 'sitzend', blick: 180 }), person(2.26, y, { haltung: 'sitzend', blick: 0, farbe: 'schwarz' }));
    for (const y of [3.05, 4.95]) {
      nachher.push(person(5.4, y, { blick: 0, rennt: true }));
      const laeuft = person(7.1, y, { blick: 0, farbe: 'schwarz', rennt: true });
      nachher.push(laeuft);
      pfeil(laeuft, [8.65, y]);
    }
    nachher.forEach((p, i) => { p.haar = vorher[i].haar; }); // dieselben zwei Paare
    sprechblase(['rot'], { an: person(1.1, 1.15, { blick: 40, trainer: true }) });
    sprechblase(['schwarz'], { an: person(5.4, 1.15, { blick: 40, trainer: true }) });
  },
};
