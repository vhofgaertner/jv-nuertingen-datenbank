// Der Judohase verlässt seinen Bau (rot) und tippt die wartenden Häschen an; zwei Wölfe (blau) jagen
export default {
  feld: [9, 6],
  matten: [0, 0.75],
  rot: [[0, 3.75, 3, 2.25]],
  aufbau({ person, marke, pfeil }) {
    const hockt = (x, y, blick) => { // Hände vorn am Boden, wie ein sitzender Hase
      const w = (blick * Math.PI) / 180, hand = (quer) => [x + 0.62 * Math.cos(w) - quer * Math.sin(w), y + 0.62 * Math.sin(w) + quer * Math.cos(w)];
      return person(x, y, { haltung: 'hocke', blick, arme: { links: hand(-0.13), rechts: hand(0.13) } });
    };
    const judohase = person(2.35, 4.95, { blick: -10, rennt: true });
    marke('hase', { x: 0.78, y: 5.05 });
    const wartet = hockt(5.5, 4.6, 185);
    pfeil(judohase, wartet, { bogen: 0.06 });
    hockt(1.5, 1.5, 35);
    const wolf1 = person(7.1, 3.0, { blick: -120, farbe: 'blau', rennt: true });
    marke('wolf', { an: wolf1, seite: -12 });
    person(3.7, 2.6, { blick: 160, farbe: 'blau', rennt: true });
    const laeuft = person(5.9, 1.2, { blick: 185, rennt: true });
    pfeil(wolf1, laeuft, { bogen: 0.12 });
    pfeil(laeuft, [3.9, 1.0]);
  },
};
