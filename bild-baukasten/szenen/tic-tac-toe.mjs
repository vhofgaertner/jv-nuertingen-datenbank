// Drei gewinnt als Staffel: Die Teams legen abwechselnd ihre Steine; Weiß legt gerade den dritten in eine Reihe. Jedes Feld ist eine Matte
export default {
  feld: [9, 6],
  matten: [0.75, 0.75],
  rot: [[3.75, 0.75, 4.5, 4.5]],
  aufbau({ teil, person, linie, pfeil }) {
    for (const y of [0.75, 5.25]) teil('huetchen', 2.25, y);
    for (const v of [1.5, 3]) { linie([3.75 + v, 0.75], [3.75 + v, 5.25]); linie([3.75, 0.75 + v], [8.25, 0.75 + v]); }
    const stein = (x, y, farbe) => teil('spielstein', x, y, { farbe, groesse: 1.3 });
    stein(7.5, 1.5, 'weiss'); stein(6, 3, 'weiss');
    stein(4.5, 1.5, 'blau'); stein(7.5, 4.5, 'blau');
    const blau = [0.6, 1.4].map((x) => person(x, 1.5, { blick: 0, farbe: 'blau' }));
    for (const x of [0.6, 1.4]) person(x, 4.5, { blick: 0 });
    const getragen = stein(3.52, 4.5, 'weiss'); // liegt unter den Händen
    person(2.85, 4.5, { blick: 0, rennt: true, arme: { links: [3.38, 4.2], rechts: [3.38, 4.8] } });
    pfeil(getragen, [4.85, 4.5]);
    const zurueck = person(3.2, 1.5, { blick: 180, farbe: 'blau', rennt: true });
    pfeil(zurueck, [1.95, 1.5]);
    [blau[0].aussehen.haar, blau[1].aussehen.haar, zurueck.aussehen.haar] = ['#5b4030', '#d3b475', '#3a312d'];
  },
};
