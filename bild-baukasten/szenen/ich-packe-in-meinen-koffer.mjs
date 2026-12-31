// Reihum: Einer (blau) macht eine Übung vor und „packt“ sie dazu (Koffer und Plus), dann ist der Nächste dran
export default {
  feld: [7.5, 5],
  aufbau({ person, rund, sprechblase }) {
    const ort = (w) => rund(4.35, 2.5, 1.95, w);
    const dran = person(...ort(180), { haltung: 'liegestuetz', blick: 0, farbe: 'blau' });
    for (const w of [122, 74, 26, -26, -74, -122]) person(...ort(w), { blick: w + 180 });
    sprechblase(['koffer', 'plus'], { an: dran, groesse: 1.1 });
  },
};
