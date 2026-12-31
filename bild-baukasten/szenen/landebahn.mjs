// Gasse aus ausgestreckten Armen; sie senken sich erst, kurz bevor das Kind (blau) ankommt
export default {
  feld: [7.5, 5],
  aufbau({ person, pfeil }) {
    [2.6, 3.95, 5.3, 6.65].forEach((x, i) => {
      const arme = (links, rechts, y) => (i ? { links: [x + links, y], rechts: [x + rechts, y] } : {});
      person(x, 1.52, { blick: 90, waagerecht: true, arme: arme(0.11, -0.33, 2.47) });
      person(x, 3.48, { blick: -90, waagerecht: true, arme: arme(-0.11, 0.33, 2.53) });
    });
    const laeufer = person(1.25, 2.5, { blick: 0, farbe: 'blau', rennt: true });
    pfeil(laeufer, [3.35, 2.5]);
  },
};
