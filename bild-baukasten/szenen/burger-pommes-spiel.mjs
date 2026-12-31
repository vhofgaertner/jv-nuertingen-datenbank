// Alle führen dieselbe Bestellung aus: Bei „Burger“ liegen immer zwei Kinder aufeinander
export default {
  feld: [9, 6],
  aufbau({ person, sprechblase }) {
    const burger = (x, y, blick) => {
      const w = (blick * Math.PI) / 180;
      const p = (vor, seite) => [x + vor * Math.cos(w) - seite * Math.sin(w), y + vor * Math.sin(w) + seite * Math.cos(w)];
      person(x, y, { haltung: 'liegend', blick: blick + 24, arme: { links: p(0.06, -0.67), rechts: p(0.2, 0) } });
      person(x, y, { haltung: 'bauchlage-schmal', blick: blick - 24, farbe: 'blau' });
    };
    burger(2.3, 1.6, -14);
    burger(6.45, 1.55, 188);
    burger(6.3, 4.35, 16);
    const trainer = person(1.5, 4.6, { blick: -30, trainer: true });
    sprechblase(['burger'], { an: trainer, groesse: 1.2 });
  },
};
