// Auf der Insel drücken sich zwei kniend gegenseitig weg; das Krokodil (blau) kniet draußen und zieht jemanden an den Knöcheln herunter
export default {
  feld: [7.5, 5],
  aufbau({ teil, person, marke }) {
    teil('weichboden', 2.75, 2.5);
    const y = 1.95, hand = 0.24, arm = 0.6, ax = 1.85, bx = ax + 2 * arm + 0.11;
    person(ax, y, { haltung: 'kniend', waagerecht: true, haende: 'flach', blick: 0, arme: { links: [ax + arm, y - hand], rechts: [ax + arm, y + hand] } });
    person(bx, y, { haltung: 'kniend', waagerecht: true, haende: 'flach', blick: 180, arme: { links: [bx - arm, y + hand], rechts: [bx - arm, y - hand] } });
    const x = 3.35, u = 3.12;
    person(x, u, { haltung: 'rumpf', blick: 180, arme: { links: [x - 0.95, u + 0.42], rechts: [x - 0.95, u - 0.42] }, beine: { links: [x + 1.56, u + 0.14], rechts: [x + 1.56, u - 0.14] } });
    // Hände greifen von außen an die Knöchel, so bleiben die Füße sichtbar
    const krokodil = person(5.42, u, { haltung: 'kniend', blick: 180, farbe: 'blau', arme: { links: [x + 1.16, u + 0.37], rechts: [x + 1.16, u - 0.37] } });
    marke('krokodil', { an: krokodil, seite: -70 });
  },
};
