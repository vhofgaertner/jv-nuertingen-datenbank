// Zwei Teams auf den Knien, der Luftballon soll ins gegnerische Tor
export default {
  feld: [9, 6],
  aufbau({ teil, person, ballweg }) {
    teil('tor', 0.35, 3); teil('tor', 8.65, 3, { drehung: 180 });
    const knien = (x, y, blick, farbe, arme) => { // Hände spielbereit vor dem Körper
      const w = (blick * Math.PI) / 180, hand = (quer) => [x + 0.4 * Math.cos(w) - quer * Math.sin(w), y + 0.4 * Math.sin(w) + quer * Math.cos(w)];
      return person(x, y, { haltung: 'kniend', blick, farbe, arme: { links: hand(-0.36), rechts: hand(0.36), ...arme } });
    };
    knien(4.7, 2.6, 15, undefined, { rechts: [5.4, 3.12] });
    teil('luftballon', 5.7, 3.15);
    ballweg([5.85, 3.15], [8.3, 3.05], { bogen: -0.12 });
    knien(2.6, 4.9, -20); knien(6.6, 1.1, 60);
    knien(7.3, 4.4, 200, 'blau'); knien(5.3, 5.0, -110, 'blau'); knien(2.3, 1.7, 15, 'blau');
  },
};
