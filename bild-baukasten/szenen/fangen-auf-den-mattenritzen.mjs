// Alle rennen nur auf den Ritzen; der Fänger (blau) streckt die Arme aus
export default {
  feld: [7.5, 5],
  matten: [0, 1],
  fugen: 'breit',
  aufbau({ person, weg }) {
    const faenger = person(1.5, 2.5, { haltung: 'arme-seitlich', blick: 0, farbe: 'blau', rennt: true });
    const laeufer = person(6, 1.4, { blick: 90, rennt: true });
    weg([faenger, [3, 2.5], [3, 1], [5.2, 1]], { eckig: true });
    weg([laeufer, [6, 4.3]]);
    const zweiter = person(4.7, 4, { blick: 180, rennt: true });
    weg([zweiter, [3, 4], [3, 4.85]], { eckig: true });
  },
};
