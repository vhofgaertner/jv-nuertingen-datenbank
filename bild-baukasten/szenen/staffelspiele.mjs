// Dasselbe Team in zwei Staffeln: oben Slalom, unten den Ball auf allen vieren mit dem Kopf vor sich herschieben. Am letzten Hütchen wird umgedreht
export default {
  feld: [9, 6],
  matten: [0.85, 0],
  aufbau({ teil, person, rund, trennung, weg }) {
    trennung(null, 3);
    const wende = (y) => [-90, -45, 0, 45, 90].map((w) => rund(7.85, y, 0.68, w)); // um das letzte Hütchen herum
    const team = (y, unterwegs) => {
      teil('huetchen', 2.35, y);
      return [person(0.65, y, { blick: 0 }), person(1.5, y, { blick: 0 }), unterwegs(y)];
    };
    const oben = team(1.4, (y) => {
      const p = person(3.9, y, { blick: 0, rennt: true });
      for (const x of [4.95, 6.2, 7.85]) teil('huetchen', x, y);
      weg([p, [4.95, y - 0.72], [6.2, y + 0.72], [7.3, y - 0.4], ...wende(y), [7.1, y + 0.72]]);
      return p;
    });
    const unten = team(4.6, (y) => {
      const p = person(4.6, y, { haltung: 'vierfuessler', blick: 0 });
      teil('ball', 5.5, y);
      teil('huetchen', 7.85, y);
      weg([[5.85, y - 0.1], [6.9, y - 0.5], ...wende(y), [6.9, y + 0.72]]);
      return p;
    });
    unten.forEach((p, i) => { p.haar = oben[i].haar; });
  },
};
