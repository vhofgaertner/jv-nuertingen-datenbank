// Kreis in Sumo-Stellung, alle klatschen zur Musik auf die Oberschenkel
export default {
  feld: [7.2, 4.8],
  matten: [0.6, 1.1],
  aufbau({ person, punkt, rund, schlag, marke }) {
    const kinder = [0, 1, 2, 3, 4].map((i) => person(...rund(3.6, 2.6, 2.02, i * 72 - 90), { haltung: 'sumo', blick: i * 72 + 90 }));
    kinder.forEach((p, i) => { for (const q of [-1, 1]) schlag(punkt(p, 30, q * 50), i * 72 + 90 - q * 35, { klein: true }); });
    [kinder[4].aussehen, kinder[3].aussehen] = [kinder[3].aussehen, kinder[4].aussehen]; // nicht zweimal dieselbe Farbe nebeneinander
    marke('note', { x: 3.6, y: 2.6 });
  },
};
