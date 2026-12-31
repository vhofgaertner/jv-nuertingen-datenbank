// Dasselbe Team in zwei Staffeln. Oben wandert der Medizinball nach hinten, die letzte Person läuft damit nach vorne. Unten Bockspringen
export default {
  feld: [9, 6],
  aufbau({ wie, teil, person, pfeil, ballweg, trennung }) {
    trennung(null, 3);
    const y = 1.45, z = 4.75, [a, b, c, d] = [1.6, 3.3, 5.0, 6.7];
    const oben = [
      person(a, y, { blick: 0 }),
      person(b, y, { blick: 0, arme: { links: [b + 0.7, y - 0.2], rechts: [b + 0.7, y + 0.2] } }),
      person(c, y, { blick: 0, arme: { links: [c - 0.62, y - 0.17], rechts: [c - 0.62, y + 0.17] } }),
      person(d, y, { blick: 0, haut: 'dunkel' }),
    ];
    teil('medizinball', 4.2, y);
    ballweg([6.8, 0.5], [1.9, 0.5]);
    pfeil([1.6, 2.2], [7.9, 2.1], { bogen: 0.05 });

    const unten = [person(a, z, { haltung: 'bocksprung', blick: 0 }), ...[b, c, d].map((x) => person(x, z, { haltung: 'paeckchen', blick: 0 }))];
    pfeil([2.2, 3.85], [8.0, 3.85], { huepfen: 3 });
    unten.forEach((p, i) => { wie(p, oben[i]); });
  },
};
