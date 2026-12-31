// Dieselben vier Kinder um eine Mattenfläche: Links ruft eines „rein“ und alle springen hinein, rechts „raus“ und alle springen hinaus. Symbole statt Wörter, damit das Bild in jeder Sprache passt
export default {
  feld: [12, 8],
  rot: [[1.5, 3, 3, 3], [7.5, 3, 3, 3]],
  aufbau({ person, wie, rund, trennung, sprechblase, pfeil }) {
    trennung(6);
    // springt: Höhe über der Matte für oben, rechts, unten, links. Links sind drei gerade in der Luft, rechts zwei
    const kinder = (x, r, bis, wort, hoch, springt) => {
      const y = 4.5, alle = [-90, 0, 90, 180].map((w, i) => { const p = person(...rund(x, y, r, w), { blick: w + 180, springt: springt[i] }); pfeil(p, rund(x, y, bis, w)); return p; });
      sprechblase([wort], { an: alle[0], versatz: hoch, blase: 1.35, groesse: 1.4 });
      return alle;
    };
    const links = kinder(3, 2.15, 0.75, 'flaeche-rein', -0.6, [0, 0.36, 0.24, 0.16]);
    kinder(9, 0.9, 2.3, 'flaeche-raus', -0.8, [0.32, 0, 0.16, 0]).forEach((p, i) => wie(p, links[i]));
  },
};
