// Der Pizzabäcker (blau) kniet neben dem Partner und knetet seinen Rücken
export default {
  feld: [4.8, 3.2],
  aufbau({ person, punkt, marke }) {
    const teig = person(2.95, 1.08, { haltung: 'bauchlage', blick: 0 });
    person(2.93, 2.03, { haltung: 'kniend', blick: -90, farbe: 'blau', arme: { links: punkt(teig, -11, 3), rechts: punkt(teig, 10, 24) } });
    marke('pizza', { x: 1.5, y: 2.18 });
  },
};
