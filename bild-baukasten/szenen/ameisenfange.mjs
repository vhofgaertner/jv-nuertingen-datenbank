// Ameisen (blau) krabbeln auf allen vieren und jagen die Läufer
export default {
  feld: [9, 6],
  aufbau({ person, marke, pfeil }) {
    const ameise1 = person(2.5, 2.35, { haltung: 'vierfuessler', blick: 0, farbe: 'blau' });
    marke('ameise', { an: ameise1, seite: -100 });
    const laeufer1 = person(5.5, 2.2, { blick: 5, rennt: true });
    pfeil(ameise1, laeufer1, { bogen: -0.1 });

    const ameise2 = person(7.0, 4.65, { haltung: 'vierfuessler', blick: 175, farbe: 'blau' });
    marke('ameise', { an: ameise2, seite: -80 });
    const laeufer2 = person(4.2, 4.95, { blick: 170, rennt: true });
    pfeil(ameise2, laeufer2, { bogen: -0.1 });

    person(7.8, 1.3, { blick: -25, rennt: true });
    person(1.2, 4.5, { blick: -75, rennt: true });
  },
};
