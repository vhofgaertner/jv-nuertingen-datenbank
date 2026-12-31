// Der Trainer ruft eine Zahl in einer fremden Sprache; jede Dreiergruppe nennt eine Sehenswürdigkeit aus dem Land
export default {
  feld: [9, 6],
  aufbau({ person, rund, sprechblase }) {
    const gruppe = (x, y, start) => [0, 120, 240].map((w) => person(...rund(x, y, 0.68, w + start), { blick: w + start + 180 }));
    const [a] = gruppe(1.8, 1.7, -30);
    const [b] = gruppe(7.75, 1.6, 210);
    const [c] = gruppe(5.9, 4.75, -30);
    sprechblase(['big-ben'], { an: a, groesse: 1.25 });
    sprechblase(['tower-bridge'], { an: b, seite: 'links', groesse: 1.25 });
    sprechblase(['stonehenge'], { an: c, groesse: 1.5 });
    const trainer = person(0.95, 4.65, { blick: -40, trainer: true });
    sprechblase(['flagge-grossbritannien', 'drei'], { an: trainer, groesse: 1.2 });
  },
};
