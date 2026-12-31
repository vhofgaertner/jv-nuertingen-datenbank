// Weiß spielt sich den Ball zu und zählt laut mit, Blau will ihn abfangen. Ziel sind zehn Pässe
export default {
  feld: [9, 6],
  aufbau({ teil, person, punkt, marke, ballweg, sprechblase }) {
    const a = person(1.5, 4.8, { haltung: 'haende-vor', waagerecht: true, blick: -80 });
    const ball = punkt(a, 68, 0);
    teil('ball', ...ball);
    const b = person(1.9, 1.3, { haltung: 'haende-vor', waagerecht: true, blick: 95 });
    const c = person(6.5, 4.6, { blick: 205 });
    ballweg(ball, b);
    ballweg([2.75, 1.95], c);
    sprechblase(['eins'], { an: b });
    sprechblase(['zwei'], { an: c });
    person(2.9, 4.1, { blick: 165, farbe: 'blau' });
    person(5.0, 2.0, { haltung: 'haende-vor', waagerecht: true, blick: 125, farbe: 'blau' });
    person(5.0, 5.0, { blick: -15, farbe: 'blau' });
    marke('strichliste', { x: 7.55, y: 1.5, groesse: 1.45, fuellung: 1.2 });
  },
};
