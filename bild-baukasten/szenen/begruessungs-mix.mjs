// Vier Paare begrüßen sich verschieden: Hand geben, verbeugen, eingehakt drehen, Hey und Hi sagen
export default {
  feld: [9, 6],
  aufbau({ person, kette, kreisbahn, sprechblase }) {
    person(1.4, 1.6, { blick: 0, arme: { rechts: [2.05, 1.6] } });
    person(2.7, 1.6, { blick: 180, arme: { rechts: [2.05, 1.6] } });
    person(5.85, 1.6, { haltung: 'verbeugt', blick: 0 });
    person(7.55, 1.6, { haltung: 'verbeugt', blick: 180 });
    const paar = [person(2.3, 3.92, { blick: 0 }), person(2.3, 4.97, { blick: 180 })];
    kette(paar, { eingehakt: true });
    kreisbahn(2.3, 4.445, 1.25, -45, 45);
    kreisbahn(2.3, 4.445, 1.25, 135, 225);
    const a = person(5.3, 4.5, { blick: 0 }), b = person(8.05, 4.5, { blick: 180 });
    sprechblase(['hey'], { an: a, versatz: -0.52 });
    sprechblase(['hi'], { an: b, seite: 'links', versatz: 0.52 });
  },
};
