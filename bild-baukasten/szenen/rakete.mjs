// Alle stehen im Kreis und klatschen den Countdown
export default {
  feld: [6.6, 4.4],
  matten: [0.3, 0.7],
  aufbau({ person, rund, schlag, marke }) {
    for (let i = 0; i < 6; i++) {
      const w = i * 60;
      person(...rund(3.3, 2.2, 1.75, w), { haltung: 'klatscht', blick: w + 180 });
      schlag(rund(3.3, 2.2, 1.12, w), w + 180);
    }
    marke('rakete', { x: 3.3, y: 2.2 });
  },
};
