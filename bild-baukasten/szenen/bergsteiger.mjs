// Zwei Trainer halten den Weichboden senkrecht, das Team klettert hinüber und landet auf dem zweiten Weichboden
export default {
  feld: [9, 6],
  aufbau({ teil, person, pfeil }) {
    const M = 4.55; // Mitte der senkrechten Matte
    teil('weichboden', M + 1.78, 3, { drehung: 90 });
    teil('weichboden-hochkant', M, 3);
    person(M, 0.76, { blick: 90, trainer: true, arme: { links: [M + 0.27, 1.33], rechts: [M - 0.27, 1.33] } });
    person(M, 5.24, { blick: -90, trainer: true, arme: { links: [M - 0.27, 4.67], rechts: [M + 0.27, 4.67] } });
    // Schwingt sich oben hinüber: ein Bein hängt noch auf dieser Seite herunter, das andere ist angewinkelt schon drüben
    person(M, 3.45, { haltung: 'rumpf', blick: -90, waagerecht: false, arme: { links: [M - 0.16, 2.72], rechts: [M + 0.16, 2.72] }, beine: { links: [M - 0.6, 4.38], rechts: [[M + 0.6, 3.6], [M + 0.92, 4.12]] } });
    // Will gerade hoch: eine Hand greift schon oben auf die Matte
    const naechster = person(M - 0.8, 1.95, { blick: 0, waagerecht: 'links', arme: { links: [M - 0.03, 1.78], rechts: [M - 0.42, 2.27] } });
    const hinten = person(1.6, 1.95, { blick: 0 });
    const hinten2 = person(1.5, 3.85, { blick: -5 });
    pfeil(hinten, naechster);
    pfeil(hinten2, [M - 0.8, 3.75]);
    person(M + 2.2, 2.3, { blick: 12 });
  },
};
