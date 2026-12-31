// Der Hund (blau) führt seinen Partner, der die Augen zu hat, an der Leine
export default {
  feld: [6, 4],
  aufbau({ person, punkt, gurt, marke, pfeil }) {
    const hund = person(3.55, 2.0, { haltung: 'vierfuessler', blick: 0, farbe: 'blau' });
    gurt([1.95, 1.85], punkt(hund, -28, 0), { bogen: 0.1 });
    const blind = person(1.35, 2.0, { blick: 0, arme: { links: [1.95, 1.85] } });
    marke('blindenhund', { an: hund, seite: 90, fuellung: 1.12 });
    marke('blind', { an: blind, seite: -90, grund: 'gelb', fuellung: 1.08 });
    pfeil(hund, [5.2, 0.5], { bogen: 0.4 });
  },
};
