// Der Roboter (blau) hat die Augen zu, der Steuerer dahinter hat sie offen. Antippen an der rechten Schulter heißt: nach rechts drehen
export default {
  feld: [6, 4],
  aufbau({ person, punkt, marke, pfeil }) {
    const roboter = person(2.95, 2.0, { blick: 0, farbe: 'blau' });
    const steuerer = person(2.07, 2.0, { blick: 0, waagerecht: true, arme: { rechts: punkt(roboter, -10, 34) } });
    marke('roboter', { an: roboter, seite: -48 });
    marke('auge-zu', { an: roboter, seite: 85 });
    marke('auge-offen', { an: steuerer, seite: 180 });
    pfeil(roboter, [5.4, 3.3], { bogen: -0.4 });
  },
};
