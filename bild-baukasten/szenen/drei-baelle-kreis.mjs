// Drei Bälle, jeder auf seinem eigenen Weg in seiner Farbe: zwei quer durch den Kreis, einer zum Nachbarn
export default {
  feld: [6, 4],
  aufbau({ teil, person, punkt, rund, ballweg }) {
    const wuerfe = [[0, 3, 'rot', 0.12], [2, 6, 'gelb', -0.02], [5, 4, 'blau', -0.5]];
    const p = [0, 1, 2, 3, 4, 5, 6].map((i) => person(...rund(3, 2.05, 1.62, i * 51.43 - 90), { blick: i * 51.43 + 90, waagerecht: true, haltung: wuerfe.some(([von]) => von === i) ? 'haende-vor' : undefined }));
    for (const [von, nach, farbe, bogen] of wuerfe) {
      const start = punkt(p[von], 66, 0);
      teil('ball', ...start, { farbe });
      ballweg(start, nach === 4 ? punkt(p[4], 42, 0) : p[nach], { bogen, farbe });
    }
  },
};
