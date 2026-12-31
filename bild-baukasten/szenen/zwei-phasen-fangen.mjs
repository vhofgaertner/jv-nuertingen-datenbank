// Zwischen Innen- und Außenbereich (rot) wechselt man nur mit einer Rolle. Der Fänger (blau) jagt oben ein Kind, das gerade hinausrollt
export default {
  feld: [9, 6],
  matten: [0.75, 0.75],
  rot: [[0, 0, 9, 0.75], [0, 5.25, 9, 0.75], [0, 0.75, 2.25, 4.5], [6.75, 0.75, 2.25, 4.5]],
  aufbau({ person, pfeil, kreisbahn }) {
    const rollt = (x, y) => { // auf der Grenze, der Bogen zeigt die Drehung
      person(x, y, { haltung: 'paeckchen', blick: 0 });
      kreisbahn(x, y + 0.1, 0.95, 205, 335);
    };
    rollt(6.75, 2.1);
    pfeil([7.7, 2.1], [8.7, 2.1]);
    pfeil(person(3.7, 2.1, { blick: 0, farbe: 'blau', rennt: true }), [5.6, 2.1]);
    rollt(2.25, 4.3);
    pfeil([3.2, 4.3], [4.5, 4.3]);
    person(5.9, 4.2, { blick: 160, rennt: true });
    person(1.1, 1.5, { blick: 100, rennt: true });
    person(7.9, 4.6, { blick: -80, rennt: true });
  },
};
