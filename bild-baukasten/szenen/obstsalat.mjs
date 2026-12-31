// Der Trainer (grau) ruft „Banane“: Die beiden mit den gelben Reifen rennen los und tauschen die Plätze
export default {
  feld: [10.5, 7],
  aufbau({ teil, person, pfeil, sprechblase }) {
    for (const x of [1.1, 9.4]) teil('reifen', x, 5.4, { farbe: 'gelb' });
    for (const [x, y, farbe] of [[1.6, 1.05, 'rot'], [1.0, 3.2, 'lila'], [8.0, 1.05, 'lila'], [9.45, 3.0, 'rot']]) {
      teil('reifen', x, y, { farbe });
      person(x, y, { blick: (Math.atan2(2.4 - y, 4.1 - x) * 180) / Math.PI });
    }
    pfeil(person(3.6, 4.75, { blick: 4, rennt: true }), [8.55, 5.1]);
    pfeil(person(6.9, 6.05, { blick: 184, rennt: true }), [1.95, 5.7]);
    sprechblase(['banane'], { an: person(4.1, 2.4, { blick: 0, trainer: true }), groesse: 1.35 });
  },
};
