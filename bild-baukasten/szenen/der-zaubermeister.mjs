// Der Zauberer (blau) hat den Stab gerade auf den Boden geworfen und will jemanden fangen, alle fliehen in ihre Ecken (rot)
export default {
  feld: [9, 6],
  matten: [0.75, 0.75],
  rot: [[0, 0, 2.25, 2.25], [6.75, 0, 2.25, 2.25], [0, 3.75, 2.25, 2.25], [6.75, 3.75, 2.25, 2.25]],
  aufbau({ teil, person, marke, pfeil, rund, schlag }) {
    const zauberer = person(4.4, 3.05, { blick: 25, farbe: 'blau', rennt: true, arme: { rechts: [4.62, 3.75] } });
    marke('zauberhut', { an: zauberer, seite: -72 });
    const stab = [4.7, 4.08], schraeg = -20;
    teil('stab', ...stab, { drehung: schraeg });
    for (const richtung of [schraeg, schraeg + 180]) schlag(rund(...stab, 0.32, richtung), richtung); // schlägt mit beiden Enden auf
    for (const [x, y, zx, zy] of [[2.85, 1.35, 1.1, 1.1], [6.15, 1.35, 7.9, 1.1], [2.85, 4.75, 1.1, 5.0], [6.15, 4.75, 7.9, 5.0]]) {
      pfeil(person(x, y, { blick: (Math.atan2(zy - y, zx - x) * 180) / Math.PI, rennt: true }), [zx, zy]);
    }
  },
};
