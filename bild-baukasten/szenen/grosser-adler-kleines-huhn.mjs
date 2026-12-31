// Links ruft der Trainer „Großer Adler“: Arme und Beine weit ausstrecken. Rechts „Kleines Huhn“: Hocke mit gekreuzten Armen (blass), dann nach hinten abkippen
export default {
  feld: [9, 6],
  aufbau({ person, sprechblase, trennung, schlag, pfeil }) {
    trennung(4.5);
    const ruft = (x, symbol) => sprechblase([symbol], { an: person(x, 4.9, { blick: -15, trainer: true }), groesse: 1.15 });
    person(1.25, 1.7, { haltung: 'arme-beine-weit', blick: -8 });
    person(3.1, 2.5, { haltung: 'arme-beine-weit', blick: 10 });
    ruft(0.9, 'adler');

    const y = 2.0, x = 5.85, hx = 8.25;
    const hocke = person(hx, y, { haltung: 'hocke', blick: 0, blass: 0.45, arme: { links: [[hx + 0.3, y - 0.42], [hx + 0.48, y + 0.15]], rechts: [[hx + 0.3, y + 0.42], [hx + 0.4, y - 0.15]] } });
    const haende = { links: [x + 0.36, y + 0.8], rechts: [x + 0.36, y - 0.8] }; // Fallschule: 45 Grad zum Körper
    const liegt = person(x, y, { haltung: 'rumpf-ruecken', blick: 180, arme: haende, beine: { links: [x + 1.4, y + 0.34], rechts: [x + 1.4, y - 0.34] } });
    liegt.haar = hocke.haar;
    schlag(haende.links, 45); schlag(haende.rechts, -45);
    pfeil([7.92, y], [7.3, y]);
    ruft(5.3, 'huhn');
  },
};
