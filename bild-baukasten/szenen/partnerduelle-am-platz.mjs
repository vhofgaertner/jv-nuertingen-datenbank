// Dasselbe Paar macht vier Duelle nacheinander, jedes in einem eigenen Feld: Push-Hands, Tauziehen über eine Mattenritze, Bärenringen, Sitzduell
export default {
  feld: [9, 6],
  matten: [0.8, 0],
  aufbau({ person, gurt, trennung }) {
    trennung(4.5, 3);
    const paare = [];
    // Push-Hands: Handfläche an Handfläche
    const y = 1.55, arm = 0.6, a = 1.7, b = a + 2 * arm + 0.11;
    paare.push(person(a, y, { waagerecht: true, haende: 'flach', blick: 0, arme: { links: [a + arm, y - 0.24], rechts: [a + arm, y + 0.24] } }));
    paare.push(person(b, y, { waagerecht: true, haende: 'flach', blick: 180, farbe: 'blau', arme: { links: [b - arm, y + 0.24], rechts: [b - arm, y - 0.24] } }));
    // Tauziehen
    const z = 1.45;
    gurt([5.95, z], [7.65, z]);
    paare.push(person(5.5, z, { blick: 0, arme: { links: [6.18, z], rechts: [5.96, z] } }));
    paare.push(person(8.1, z, { blick: 180, farbe: 'blau', arme: { rechts: [7.42, z], links: [7.64, z] } }));
    // Bärenringen: Schulter an Schulter
    paare.push(person(1.55, 4.2, { haltung: 'vierfuessler', blick: 12 }));
    paare.push(person(2.62, 4.86, { haltung: 'vierfuessler', blick: 192, farbe: 'blau' }));
    // Sitzduell: Fußsohlen aneinander
    paare.push(person(5.9, 4.5, { haltung: 'sitzend', blick: 0 }));
    paare.push(person(7.56, 4.5, { haltung: 'sitzend', blick: 180, farbe: 'blau' }));
    paare.forEach((p, i) => { p.haar = paare[i % 2].haar; }); // überall dieselben zwei
  },
};
