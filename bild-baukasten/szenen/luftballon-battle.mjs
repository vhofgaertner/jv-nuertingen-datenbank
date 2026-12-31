// Zwei Teams halten möglichst viele Luftballons in der Luft, jeder stößt gerade einen mit der Hand an
export default {
  feld: [9, 6],
  aufbau({ teil, person, rund, schlag, marke }) {
    marke('uhr', { x: 4.5, y: 3.0 });
    // Person und ihr Ballon: Die Hand trifft ihn am Rand, die Striche zeigen weg von der Hand
    const stoesst = (x, y, blick, hand, ballon, farbe) => {
      const quer = blick + (hand === 'links' ? -90 : 90), [sx, sy] = rund(x, y, 0.31, quer), w = blick + (hand === 'links' ? -12 : 12);
      const p = person(x, y, { blick, farbe, waagerecht: hand, arme: { [hand]: rund(sx, sy, 0.68, w) } });
      const [bx, by] = rund(sx, sy, 0.98, w);
      teil('luftballon', bx, by, { farbe: ballon, groesse: 1.25 });
      schlag(rund(bx, by, 0.2, w), w);
      return p;
    };
    stoesst(1.5, 1.9, -20, 'rechts', 'gelb');
    stoesst(2.9, 4.4, 165, 'links', 'lila');
    stoesst(7.4, 1.8, 200, 'links', 'orange', 'blau');
    stoesst(6.2, 4.4, 10, 'rechts', 'rot', 'blau');
    for (const [x, y, farbe] of [[0.7, 3.4, 'rot'], [3.6, 0.8, 'lila'], [3.1, 3.05, 'orange'], [4.2, 5.2, 'gelb'], [5.1, 1.0, 'rot'], [8.35, 0.85, 'gelb'], [6.3, 3.15, 'lila'], [8.2, 3.1, 'orange']]) teil('luftballon', x, y, { farbe, groesse: 1.25 });
  },
};
