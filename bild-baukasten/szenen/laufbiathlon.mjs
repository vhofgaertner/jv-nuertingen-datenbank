// Laufrunde bis zur Wurfstation, für jeden Fehlwurf eine kleine Strafrunde; die Strecke kreuzt nie die Wurfrichtung
export default {
  feld: [12, 8],
  matten: [1.2, 0],
  aufbau({ teil, person, punkt, weg, kreisbahn, ballweg }) {
    for (const y of [6.0, 7.55]) teil('huetchen', 2.7, y); // Start
    for (const x of [0.7, 1.4, 2.1]) person(x, 6.78, { blick: 0 });
    weg([[2.95, 6.78], [10.9, 6.78], [10.9, 5.0], [1.1, 5.0], [1.1, 2.7], [4.9, 2.7]], { eckig: 1 });
    const wirft = person(5.7, 2.7, { haltung: 'haende-vor', waagerecht: true, blick: 0 }), ball = punkt(wirft, 68, 0);
    teil('ball', ...ball); teil('ball', 5.45, 3.65); teil('ball', 5.95, 3.65); // drei Würfe
    ballweg(ball, [9.8, 2.7]);
    for (const y of [1.9, 2.7, 3.5]) teil('huetchen-umgedreht', 10.3, y);
    kreisbahn(5.8, 1.15, 0.78, 125, -190);
  },
};
