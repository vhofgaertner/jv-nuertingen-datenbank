// Die Henne versperrt dem Habicht (blau) den Weg zum Küken am Ende der Schlange
export default {
  feld: [9, 6],
  aufbau({ person, punkt, marke, pfeil }) {
    let vorn;
    const schlange = [[5.0, 3.35, 0], [4.1, 3.3, 4], [3.22, 3.13, 14], [2.4, 2.83, 24]].map(([x, y, blick], i) => {
      const arme = i === 0 ? { links: [5.25, 2.55], rechts: [5.25, 4.15] } : { links: punkt(vorn, -16, -38), rechts: punkt(vorn, -16, 38) };
      return (vorn = person(x, y, { blick, waagerecht: true, arme }));
    });
    marke('huhn', { an: schlange[0], seite: -92 });
    marke('kueken', { an: schlange[3], seite: 195 });
    const habicht = person(6.9, 3.55, { blick: 170, farbe: 'blau', rennt: true });
    marke('adler', { an: habicht, seite: -70 });
    pfeil(habicht, [2.15, 3.6], { bogen: -0.55 });
  },
};
