// Der Kreis hält sich fest, das Kind in der Mitte (blau) will hinaus
export default {
  feld: [6, 4],
  aufbau({ person, rund, kette, pfeil }) {
    const kreis = [0, 1, 2, 3, 4, 5, 6].map((i) => person(...rund(3, 2.05, 1.5, i * 51.43 - 90), { blick: i * 51.43 + 90 }));
    kette(kreis, { ring: true });
    const mitte = person(2.95, 2.05, { blick: -13, farbe: 'blau', rennt: true });
    pfeil(mitte, rund(3, 2.05, 1.16, -13));
  },
};
