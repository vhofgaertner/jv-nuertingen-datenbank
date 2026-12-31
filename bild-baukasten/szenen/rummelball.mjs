// Krabbelnd wird der Medizinball auf die umgedrehte Matte des Gegners gebracht, ein Gegner greift an
export default {
  feld: [9, 6],
  matten: [0, 0.75],
  aufbau({ teil, person, punkt, pfeil }) {
    teil('matte-umgedreht', 0.75, 3); teil('matte-umgedreht', 8.25, 3);
    teil('medizinball', 4.5, 3.2);
    const mitBall = person(3.5, 3, { haltung: 'vierfuessler', blick: 0, arme: { rechts: [4.4, 3.27] } });
    pfeil([4.95, 3.2], [7.3, 3.2]);
    person(4.36, 1.88, { haltung: 'vierfuessler', blick: 120, farbe: 'blau', arme: { rechts: punkt(mitBall, 12, -29) } });
    person(2.2, 1.1, { haltung: 'vierfuessler', blick: 15 });
    person(2.6, 5.0, { haltung: 'vierfuessler', blick: -10 });
    person(7.1, 1.2, { haltung: 'vierfuessler', blick: 165, farbe: 'blau' });
    person(6.3, 4.9, { haltung: 'vierfuessler', blick: 195, farbe: 'blau' });
  },
};
