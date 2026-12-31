// Der Gejagte legt sich neben ein Paar. Drei sind zu viel: Auf der anderen Seite muss der Äußere los
export default {
  feld: [9, 6],
  aufbau({ person, pfeil, weg }) {
    const liegen = (x, y, blick = 0) => person(x, y, { haltung: 'bauchlage-schmal', blick });
    liegen(2.15, 1.35, 170); liegen(2.35, 2.53, 170);
    const aussen = liegen(6.4, 1.4); liegen(6.4, 2.6);
    const faenger = person(1.5, 4.75, { blick: 0, farbe: 'blau' });
    const gejagt = person(3.4, 4.75, { blick: 0 });
    pfeil(faenger, gejagt);
    weg([gejagt, [4.4, 4.8], [5.4, 4.35], [6.35, 3.42]]); // schräg nach oben auf den freien Platz neben dem Paar
    pfeil(aussen, [8.4, 0.6], { bogen: -0.12 });
  },
};
