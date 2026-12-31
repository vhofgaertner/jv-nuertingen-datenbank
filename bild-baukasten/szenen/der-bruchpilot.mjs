// Alle fliegen mit ausgebreiteten Armen, auf Zuruf landen sie, z. B. auf dem Bauch
export default {
  feld: [9, 6],
  aufbau({ person, marke, weg }) {
    const a = person(2.2, 1.6, { haltung: 'arme-seitlich', blick: -10 });
    marke('flugzeug', { an: a, seite: 180 });
    weg([a, [3.6, 1.6], [5.2, 0.8], [7.9, 0.95]]);
    const b = person(3.9, 4.7, { haltung: 'arme-seitlich', blick: 170 });
    weg([b, [2.8, 4.9], [1.8, 5.2], [0.7, 4.7]]);
    const c = person(7.3, 3.6, { haltung: 'bauchlage-arme-seitlich', blick: 20 });
    weg([[3.5, 2.5], [3.85, 2.3], [4.2, 2.75], [4.6, 2.45], [4.95, 2.9], [5.35, 2.8], [6.2, 3.2], c]); // trudelt zur Landung
  },
};
