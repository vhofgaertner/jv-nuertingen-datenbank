// Links ruft der Trainer „Kopf“: Beide fassen sich an den Kopf. Rechts ruft er „Ball“: Beide greifen danach, einer ist schneller
export default {
  feld: [9, 6],
  aufbau({ teil, person, sprechblase, trennung }) {
    trennung(4.5);
    const ruft = (x, symbol) => sprechblase([symbol], { an: person(x, 1.4, { blick: 30, trainer: true }), groesse: 1.2 });
    ruft(0.95, 'kopf');
    const links = [person(0.95, 4.2, { haltung: 'haende-am-kopf', blick: 0 }), person(3.25, 4.2, { haltung: 'haende-am-kopf', blick: 180 })];
    teil('ball', 2.1, 4.2);

    ruft(5.6, 'ball');
    teil('ball', 6.65, 4.2);
    const rechts = [
      person(5.5, 4.2, { haltung: 'verbeugt', blick: 0, arme: { rechts: [6.55, 4.27], links: [6.12, 3.5] } }),
      person(8.05, 4.2, { haltung: 'verbeugt', blick: 180, arme: { rechts: [7.0, 4.02], links: [7.43, 4.9] } }),
    ];
    rechts.forEach((p, i) => { p.haar = links[i].haar; });
  },
};
