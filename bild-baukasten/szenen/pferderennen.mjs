// Der Trainer erzählt vom Pferderennen und sagt „Pferde“: Alle trommeln mit den Händen auf die Matte
export default {
  feld: [9, 6],
  aufbau({ person, rund, schlag, sprechblase }) {
    for (const w of [-38, 0, 38]) {
      const [links, rechts] = [7, -7].map((d) => rund(3.6, 3, 2.6, w + d * 1.2));
      person(...rund(3.6, 3, 3.3, w), { haltung: 'kniend', blick: w + 180, arme: { links, rechts } });
      schlag(links, w + 180 - 20); schlag(rechts, w + 180 + 20);
    }
    sprechblase(['pferd'], { an: person(1.35, 3.2, { blick: 0, trainer: true }), groesse: 1.35 });
  },
};
