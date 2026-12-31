// Eingehakt im Kreis; zwei fegen gerade ihrem Nachbarn den Fuß weg. Wer fällt, macht außen Liegestütze
export default {
  feld: [6, 4],
  aufbau({ person, rund, schlag, einhaken }) {
    const winkel = (i) => i * 51.43 - 90;
    const am = (i, vor, rechts) => { // Ort am Körper der Person i, in m nach vorn und nach rechts
      const w = ((winkel(i) + 180) * Math.PI) / 180, [x, y] = rund(4.0, 2.0, 1.46, winkel(i));
      return [x + vor * Math.cos(w) - rechts * Math.sin(w), y + vor * Math.sin(w) + rechts * Math.cos(w)];
    };
    // Untergehakt: Der rechte Arm geht unter dem linken Arm des Nachbarn durch, die Hand schaut vor dessen Brust heraus
    const arme = (i) => ({ rechts: [am(i, 0.16, 0.6), am(i - 1, 0.36, -0.34)], links: [am(i, 0.2, -0.68), am(i, 0.66, -0.4)] });
    // Der getroffene Fuß steht vorn, der fegende trifft ihn von der Seite
    const beine = { 0: { links: am(0, 1.06, -0.04) }, 5: { rechts: am(5, 1.06, 0.04) }, 1: { rechts: am(0, 0.96, -0.2) }, 4: { links: am(5, 0.96, 0.2) } };
    const alle = [0, 1, 2, 3, 4, 5, 6].map((i) => person(...am(i, 0, 0), { blick: winkel(i) + 180, waagerecht: true, arme: arme(i), beine: beine[i] }));
    alle.forEach((p, i) => einhaken(p, 'rechts', alle[(i + 6) % 7], 'links'));
    schlag(am(0, 1.0, -0.13), 90); schlag(am(5, 1.0, 0.13), winkel(5) + 180);
    person(1.0, 2.15, { haltung: 'liegestuetz', blick: -90 });
  },
};
