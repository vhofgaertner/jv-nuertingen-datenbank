// Zwei Teams, Kastenteile als Tore mitten im Feld, Wurf durch das Kastenteil
export default {
  feld: [12, 8],
  matten: [0, 0.25],
  rot: [[1.5, 1.75, 3, 4.5], [7.5, 1.75, 3, 4.5]],
  aufbau({ teil, person, ballweg }) {
    for (const x of [1.5, 4.5, 7.5, 10.5]) for (const y of [1.75, 6.25]) teil('huetchen', x, y);
    teil('kastenteil', 3, 4);
    teil('kastenteil', 9, 4);

    person(9.55, 1.04, { blick: 172 });
    person(5.95, 3.35, { blick: 8 });
    teil('ball', 6.58, 3.56);
    ballweg([6.9, 3.65], [10.0, 4.02], { bogen: 0.04 });
    person(5.6, 7.05, { blick: -125 });
    person(3.8, 4.0, { blick: 0 });

    person(8.15, 4.95, { blick: 200, farbe: 'blau' });
    person(5.98, 5.05, { blick: -80, farbe: 'blau' });
    person(5.1, 1.0, { blick: 15, farbe: 'blau' });
    person(3.5, 7.0, { blick: 5, farbe: 'blau' });
  },
};
