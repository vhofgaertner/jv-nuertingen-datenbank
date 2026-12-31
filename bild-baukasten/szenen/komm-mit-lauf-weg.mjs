// Der Läufer (blau) tippt eine Gruppe an und ruft „Komm mit!“ (Symbol: hinterherlaufen); die ganze Gruppe rennt eine Runde um alle herum
export default {
  feld: [10.8, 7.2],
  aufbau({ person, punkt, weg, sprechblase }) {
    const gruppe = (x, y, blick) => [-0.63, 0.63].map((d) => person(x, y + d, { haltung: 'sitzend', blick }));
    gruppe(3.1, 1.9, 0); gruppe(8.1, 1.9, 180); gruppe(8.1, 5.3, 180);
    const tippt = gruppe(3.1, 5.3, 0);
    const laeufer = person(2.27, 3.86, { blick: 50, farbe: 'blau', arme: { rechts: punkt(tippt[0], -12, -34) } });
    sprechblase(['komm-mit'], { an: laeufer, blase: 1.1, groesse: 1.45 });
    weg([[0.95, 5.5], [0.95, 0.35], [9.9, 0.35], [9.9, 6.85], [3.1, 6.85]], { eckig: 1.3 });
  },
};
