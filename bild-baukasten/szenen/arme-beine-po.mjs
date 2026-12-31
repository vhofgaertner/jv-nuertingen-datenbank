// Der Trainer sagt an: 3 Personen, 2 Hände, 4 Füße. Lösung: Zwei stehen und halten je ein Bein, das dritte Kind stützt sich auf die Hände.
// Farbig hinterlegt ist, was die Matte berührt: Füße gelb, Hände lila
export default {
  feld: [7.5, 5],
  aufbau({ person, kontakt, sprechblase }) {
    kontakt('gelb', [2.65, 1.12], [3.65, 1.12], [2.65, 2.78], [3.65, 2.78]);
    kontakt('lila', [5.06, 1.41], [5.06, 2.49]);
    // Zuerst die Haltenden: So liegen ihre Hände unter den Beinen
    person(3.15, 0.98, { blick: 90, arme: { links: [3.33, 1.53], rechts: [2.97, 1.53] }, beine: { links: [3.72, 1.18], rechts: [2.58, 1.18] } });
    person(3.15, 2.92, { blick: -90, arme: { links: [2.97, 2.37], rechts: [3.33, 2.37] }, beine: { links: [2.58, 2.72], rechts: [3.72, 2.72] } });
    person(4.4, 1.95, { haltung: 'rumpf', blick: 0, arme: { links: [5.06, 1.41], rechts: [5.06, 2.49] }, beine: { links: [2.75, 1.68], rechts: [2.75, 2.22] } });
    const trainer = person(0.95, 4.2, { blick: -40, trainer: true });
    sprechblase([['drei', 'person'], ['zwei', 'hand'], ['vier', 'fuss']], { an: trainer, groesse: 1.1, betont: { hand: 'lila', fuss: 'gelb' } });
  },
};
