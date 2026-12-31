// Dieselben fünf Kinder: Links rollt die ganze Reihe und transportiert das Kind, das quer obendrauf liegt (Förderband). Rechts rollt nur ein Kind über die liegende Reihe (Rollraupe). Die Pfeile zeigen, wer sich dreht
export default {
  feld: [9, 6],
  aufbau({ person, wie, trennung, kreisbahn }) {
    trennung(4.5);
    const reihe = (x) => [0, 1, 2, 3].map((i) => person(x, 1.65 + i * 0.9, { haltung: 'bauchlage-schmal', blick: 0 }));
    const dreht = (x, y) => kreisbahn(x, y, 0.34, -80, 80);
    const links = reihe(2.0);
    for (const p of links) dreht(3.3, p.y / 100);
    links.push(person(1.75, 3.2, { haltung: 'bauchlage', blick: 90 }));

    const rechts = reihe(6.4);
    const [x, y] = [6.35, 2.1];
    rechts.push(person(x, y, { haltung: 'liegend', blick: 0, arme: { links: [x + 0.92, y - 0.2], rechts: [x + 0.92, y + 0.2] } }));
    dreht(7.8, y);
    rechts.forEach((p, i) => wie(p, links[i]));
  },
};
