// Zwei Tore; jeder berührt den Ball nur einmal, er wird sofort weitergespielt
export default {
  feld: [9, 6],
  aufbau({ teil, person, ballweg, schlag }) {
    teil('tor', 0.35, 3); teil('tor', 8.65, 3, { drehung: 180 });
    person(2.25, 4.7, { blick: -60, waagerecht: 'rechts', arme: { rechts: [2.72, 4.02] } }); // schlägt den Ball gerade weiter
    const b = person(4.0, 1.35, { blick: 60 });
    const c = person(6.0, 4.5, { blick: -20 });
    teil('ball', 2.82, 3.78);
    schlag([2.82, 3.78], -65);
    ballweg([3.1, 3.1], b, { bogen: -0.1 });
    ballweg(b, c, { bogen: -0.1 });
    ballweg(c, [8.28, 3.1], { bogen: -0.1 });
    person(4.1, 3.75, { blick: 185, farbe: 'blau' });
    person(5.8, 2.3, { blick: 170, farbe: 'blau' });
    person(7.4, 1.4, { blick: 130, farbe: 'blau' });
  },
};
