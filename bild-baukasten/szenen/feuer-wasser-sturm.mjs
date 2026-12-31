// Der Trainer ruft „Wasser“: Alle retten sich auf den Weichboden. Die Ecke für „Feuer“ (rot) bleibt leer
export default {
  feld: [9, 6],
  matten: [0.75, 0.75],
  rot: [[0, 3.75, 2.25, 2.25]],
  aufbau({ teil, person, marke, pfeil, sprechblase }) {
    marke('feuer', { x: 1.12, y: 4.88 });
    teil('weichboden', 7.0, 1.55);
    marke('wasser', { x: 8.0, y: 1.55 });
    person(6.75, 1.1, { blick: 165 });
    person(5.85, 1.95, { blick: 150 });
    for (const [x, y, zx, zy] of [[1.5, 1.1, 3.0, 1.2], [3.1, 2.55, 4.75, 2.1], [7.5, 4.6, 7.2, 3.1]]) {
      pfeil(person(x, y, { blick: (Math.atan2(zy - y, zx - x) * 180) / Math.PI, rennt: true }), [zx, zy]);
    }
    sprechblase(['wasser'], { an: person(3.9, 4.85, { blick: -25, trainer: true }), groesse: 1.15 });
  },
};
