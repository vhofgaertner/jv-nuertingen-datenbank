// Fänger (blau) jagt; Gefangene sind „Klos“: Kniebeuge, eine Hand als Spülung nach vorn. Ein Kind drückt gerade die Spülung
export default {
  feld: [9, 6],
  aufbau({ person, rund, marke, pfeil, schlag }) {
    const klo = (x, y, blick) => {
      const am = (vor, rechts) => { const [a, b] = rund(x, y, vor, blick); return rund(a, b, rechts, blick + 90); };
      return person(x, y, { haltung: 'kniebeuge', blick, waagerecht: 'links', arme: { links: am(0.92, 0.01) } });
    };
    const klo1 = klo(4.9, 1.5, 180);
    marke('toilette', { an: klo1, seite: 0 });
    person(3.02, 1.21, { blick: 0, waagerecht: 'rechts', arme: { rechts: [3.84, 1.5] } });
    schlag([3.86, 1.57], 90);

    const faenger = person(1.4, 4.4, { blick: -4, farbe: 'blau', rennt: true });
    const laeufer = person(4.4, 4.35, { blick: 5, rennt: true });
    pfeil(faenger, laeufer, { bogen: -0.08 });

    const klo2 = klo(7.0, 4.1, 195);
    marke('toilette', { an: klo2, seite: 10 });
  },
};
