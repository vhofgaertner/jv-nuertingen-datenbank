// Die Jäger (blau) werfen von außen, die Hasen weichen in der Mitte aus
export default {
  feld: [9, 6],
  matten: [0.75, 0.75],
  rot: [[0, 0, 9, 0.75], [0, 5.25, 9, 0.75], [0, 0.75, 0.75, 4.5], [8.25, 0.75, 0.75, 4.5]],
  aufbau({ teil, person, punkt, marke, pfeil, ballweg }) {
    const hase1 = person(3.5, 2.45, { blick: 12, rennt: true });
    marke('hase', { an: hase1, seite: -80 });
    const hase2 = person(6.2, 2.6, { blick: -60, rennt: true });
    const hase3 = person(3.4, 4.3, { blick: 165, rennt: true });
    pfeil(hase2, [6.95, 1.3]);
    pfeil(hase3, [1.9, 4.6], { bogen: 0.1 });
    const wirft = (x, y, blick, ziel, wahl) => {
      const jaeger = person(x, y, { haltung: 'haende-vor', waagerecht: true, blick, farbe: 'blau' }), ball = punkt(jaeger, 68, 0);
      teil('ball', ...ball);
      if (ziel) ballweg(ball, ziel, wahl);
    };
    wirft(0.42, 2.7, -5, hase1);
    wirft(5.8, 5.58, -90, hase2);
    wirft(8.58, 2.9, 178);
  },
};
