// Jeder hat eine „Schlange“ hinten im Gürtel; alle versuchen, die der anderen herauszuziehen
export default {
  feld: [6.6, 4.4],
  aufbau({ teil, person, rund, pfeil }) {
    const kind = (x, y, blick, schlangen, wahl) => {
      for (const [farbe, winkel] of schlangen) teil('schlange', ...rund(x, y, -0.16, blick), { drehung: blick + winkel, farbe });
      return person(x, y, { blick, ...wahl });
    };
    // oben nach links: Die Hand ist kurz vor der Schlange
    const o = 1.15;
    kind(2.45, o, 180, [['orange', 0]]);
    kind(4.6, o, 180, [['rot', 0]], { arme: { rechts: [3.68, o - 0.02] } });
    pfeil([1.95, o], [0.6, o]);
    // unten nach rechts: Die Schlange ist schon gepackt
    const u = 3.2;
    kind(4.0, u, 0, [['rot', 0]]);
    kind(2.3, u, 0, [['gelb', -22], ['lila', 22]], { arme: { links: [3.2, u - 0.05] } });
    pfeil([4.5, u], [6.0, u]);
  },
};
