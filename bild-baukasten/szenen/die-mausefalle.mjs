// Die Falle (blau) steht auf allen vieren, die Maus krabbelt unter ihr hindurch
export default {
  feld: [6, 4],
  aufbau({ person, marke, pfeil }) {
    const maus = person(2.75, 2.45, { haltung: 'bauchlage', blick: 0 });
    const falle = person(2.35, 2.23, { haltung: 'vierfuessler', blick: -90, farbe: 'blau' });
    marke('maus', { an: maus, seite: -48 });
    marke('mausefalle', { an: falle, seite: -122 });
    pfeil([3.85, 2.5], [5.4, 3.2], { bogen: -0.15 });
  },
};
