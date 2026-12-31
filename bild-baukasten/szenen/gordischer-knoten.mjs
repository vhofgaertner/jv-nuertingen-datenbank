// Jede Hand hält die Hand eines anderen, die Arme kreuzen sich in der Mitte
export default {
  feld: [5.4, 3.6],
  aufbau({ person, rund }) {
    // [rechte Hand von, linke Hand von, Ort relativ zur Mitte]
    const X = 2.7, Y = 1.8;
    const griffe = [[0, 4, 0.33, -0.41], [2, 0, 0.18, 0.35], [1, 5, 0.51, 0.08], [3, 1, -0.28, 0.47], [4, 2, -0.54, 0], [5, 3, -0.28, -0.41]];
    for (let i = 0; i < 6; i++) {
      const [x, y] = rund(X, Y, 1.15, i * 60);
      const ziel = (hand) => { // beide Hände berühren sich, jede bleibt auf ihrer Seite
        const [, , gx, gy] = griffe.find((g) => g[hand] === i), dx = x - X - gx, dy = y - Y - gy, l = Math.hypot(dx, dy);
        return [X + gx + (0.06 * dx) / l, Y + gy + (0.06 * dy) / l];
      };
      person(x, y, { blick: i * 60 + 180, arme: { rechts: ziel(0), links: ziel(1) } });
    }
  },
};
