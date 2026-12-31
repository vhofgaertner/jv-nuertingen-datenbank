// Zwei Teams kämpfen am Boden: Weiß zieht den König der Blauen über die Mitte auf die eigene Seite, die anderen kämpfen zu zweit
export default {
  feld: [9, 6],
  aufbau({ teil, person, halten, umklammern, marke, pfeil }) {
    for (const y of [0.5, 3, 5.5]) teil('huetchen', 4.5, y); // Mittellinie
    const koenig = person(5.0, 1.85, { haltung: 'liegend', blick: 180, farbe: 'blau' });
    const zieht = person(3.65, 1.85, { haltung: 'kniend', blick: 0 });
    halten(zieht, 'links', koenig, 'arm', 'rechts');
    halten(zieht, 'rechts', koenig, 'arm', 'links');
    marke('krone', { an: koenig, seite: -45 });
    pfeil([2.7, 1.85], [1.0, 1.85]);

    // Beide knien und greifen sich
    person(1.75, 4.4, { haltung: 'kniend', blick: 0, arme: { links: [2.55, 4.02], rechts: [2.5, 4.6] } });
    person(3.0, 4.4, { haltung: 'kniend', blick: 180, farbe: 'blau', arme: { links: [2.2, 4.78], rechts: [2.25, 4.2] } });

    // Haltegriff (Mune-gatame) wie bei der Reise zum Kodokan
    const ort = (a, b) => [7.1 + a, 4.6 + b];
    const weiss = person(...ort(0.1, -0.2), { haltung: 'rumpf-ruecken', verdeckt: true, blick: 0, arme: { links: ort(-0.02, -1.33), rechts: ort(0.95, 0.35) }, beine: { links: ort(-1.4, -0.5), rechts: ort(-1.4, 0.15) } });
    const blau = person(...ort(0.03, 0.1), { haltung: 'verbeugt', blick: -90, farbe: 'blau', arme: { links: [ort(-0.33, -0.6), ort(0.34, -0.86)], rechts: [ort(0.41, -0.6), ort(-0.24, -0.89)] }, beine: { links: [ort(-0.42, 0.6), ort(-0.32, 1.05)], rechts: [ort(0.48, 0.6), ort(0.38, 1.05)] } });
    umklammern(blau, 'links', weiss, 'links');
  },
};
