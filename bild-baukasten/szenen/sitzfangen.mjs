// Wer rechtzeitig sitzt, ist sicher: Der Fänger (blau) steht davor, muss umkehren und jagt ein anderes Kind
export default {
  feld: [9, 6],
  aufbau({ person, weg }) {
    person(2.0, 3, { haltung: 'sitzend', blick: 180 });
    person(3.5, 3, { blick: 180, farbe: 'blau', rennt: true });
    weg([[3.15, 3.75], [3.15, 4.2], [3.45, 4.6], [4.1, 4.75], [5.95, 4.75]]);
    person(7.1, 4.75, { blick: 0, rennt: true });
    person(3.0, 0.95, { blick: 5, rennt: true });
    person(6.6, 1.7, { blick: 160, rennt: true });
  },
};
