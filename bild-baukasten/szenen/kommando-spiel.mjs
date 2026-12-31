// Links sagt der Trainer „Kommando“ (Megafon) und die Übung: Alle legen sich auf den Bauch. Rechts fehlt das „Kommando“: Alle laufen weiter, nur einer fällt darauf herein
export default {
  feld: [12, 8],
  aufbau({ person, sprechblase, trennung }) {
    trennung(6);
    const ruft = (x, symbole) => sprechblase(symbole, { an: person(x, 1.45, { blick: 25, trainer: true }), groesse: 1.25 });
    ruft(0.85, ['megafon', 'bauchlage']);
    const links = [[3.9, 3.3, 184], [2.3, 5.0, 176], [3.7, 6.75, 182]].map(([x, y, blick]) => person(x, y, { haltung: 'bauchlage', blick }));

    ruft(7.1, ['bauchlage']);
    const rechts = [
      person(10.6, 3.3, { blick: 170, rennt: true }),
      person(8.3, 4.9, { haltung: 'bauchlage', blick: 178 }),
      person(9.2, 6.75, { blick: -8, rennt: true }),
    ];
    rechts.forEach((p, i) => { p.haar = links[i].haar; p.gurt &&= links[i].gurt; });
  },
};
