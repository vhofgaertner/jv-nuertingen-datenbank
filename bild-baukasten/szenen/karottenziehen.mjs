// Die Karotten liegen eingehakt im Kreis; ein Kind (blau) steht zwischen den Beinen einer Karotte und zieht an den Unterschenkeln, nicht an den Füßen
export default {
  feld: [9, 6],
  aufbau({ person, rund, einhaken, marke, pfeil }) {
    const winkel = [108, 36, -36, -108];
    const am = (i, vor, rechts) => { // Ort am Körper der Person i, in m nach vorn und nach rechts
      const w = ((winkel[i] + 180) * Math.PI) / 180, [x, y] = rund(5.92, 3, 1.34, winkel[i]);
      return [x + vor * Math.cos(w) - rechts * Math.sin(w), y + vor * Math.sin(w) + rechts * Math.cos(w)];
    };
    const karotte = person(4.15, 3, { haltung: 'rumpf', blick: 0, arme: { links: [5.2, 2.38], rechts: [5.2, 3.62] }, beine: { links: [2.74, 2.14], rechts: [2.74, 3.86] } });
    // Die beiden Nachbarn halten die gezogene Karotte mit dem freien Arm am Handgelenk fest
    const links = (i) => (i === 0 ? [4.97, 3.56] : [am(i, 0.18, -0.76), am(i, 0.64, -0.62)]);
    const rechts = (i) => (i === 3 ? [4.97, 2.44] : [am(i, 0.16, 0.7), am(i + 1, 0.42, -0.46)]);
    const kreis = winkel.map((w, i) => person(...rund(5.92, 3, 1.34, w), { haltung: 'liegend', blick: w + 180, arme: { links: links(i), rechts: rechts(i) } }));
    for (const i of [0, 1, 2]) einhaken(kreis[i], 'rechts', kreis[i + 1], 'links');
    const zieher = person(2.55, 3, { blick: 0, farbe: 'blau', arme: { links: [3.2, 2.48], rechts: [3.2, 3.52] } });
    pfeil(zieher, [0.6, 3]);
    marke('karotte', { an: karotte, seite: -95 });
  },
};
