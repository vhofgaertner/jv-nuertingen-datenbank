// Zauberer (blau) verzaubert durch Abschlagen; Verzauberte heben eine Hand; der Goldene Hirsch befreit sie
export default {
  feld: [9, 6],
  aufbau({ person, marke, symbol, pfeil }) {
    const zauberer = person(2.0, 4.7, { blick: -5, farbe: 'blau', rennt: true });
    marke('zauberhut', { an: zauberer, seite: -125 });
    const laeufer = person(4.7, 4.3, { blick: 8, rennt: true });
    pfeil(zauberer, laeufer, { bogen: -0.1 });

    const verzaubert1 = person(7.2, 4.6, { haltung: 'hand-hoch', blick: 90 });
    symbol('stern', { an: verzaubert1, seite: 15 });
    const verzaubert2 = person(2.2, 1.7, { haltung: 'hand-hoch', blick: 65 });
    symbol('stern', { an: verzaubert2, seite: -35 });

    const hirsch = person(7.1, 1.6, { blick: 180 });
    marke('hirsch', { an: hirsch, seite: 0 });
    pfeil(hirsch, verzaubert2, { bogen: -0.12 });
  },
};
