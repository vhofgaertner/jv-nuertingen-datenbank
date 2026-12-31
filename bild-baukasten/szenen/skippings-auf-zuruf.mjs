// Dieselben drei Kinder auf einer Linie: Links zeigt der Trainer „hoch“ und alle springen, rechts ruft er „Hajime!“ und alle sprinten auf die andere Seite
export default {
  feld: [9, 6],
  aufbau({ person, wie, trennung, sprechblase, pfeil }) {
    trennung(3.9);
    sprechblase(['pfeil-hoch'], { an: person(0.95, 0.95, { blick: 50, trainer: true }), groesse: 1.1 });
    const links = [2.35, 3.7, 5.05].map((y) => person(2.05, y, { blick: 0, springt: 0.25 }));
    sprechblase(['hajime'], { an: person(4.95, 0.95, { blick: 50, trainer: true }), groesse: 1.2 });
    const rechts = [2.35, 3.7, 5.05].map((y, i) => { const p = person([5.4, 5.8, 5.2][i], y, { blick: 0, rennt: true }); pfeil(p, [8.6, y]); return p; });
    rechts.forEach((p, i) => wie(p, links[i]));
  },
};
