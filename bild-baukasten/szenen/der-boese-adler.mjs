// Die Adlerkinder hocken im Kreis, die Handflächen zur Mitte. Der böse Adler (blau) stößt eines aus dem Nest: blass = kurz vorher, gleich dahinter landet es mit der Fallschule
export default {
  feld: [9, 6],
  aufbau({ person, wie, rund, marke, schlag }) {
    const mx = 3.4, y = 3, r = 2.5, hand = 0.2, arm = 0.6;
    for (const w of [60, 120, 180, 240, 300]) {
      const ort = rund(mx, y, r, w), vorn = (rechts) => rund(...rund(...ort, 0.74, w + 180), rechts, w + 270);
      person(...ort, { haltung: 'hocke', waagerecht: true, blick: w + 180, arme: { links: vorn(-hand), rechts: vorn(hand) } });
    }
    const nest = mx + r, ax = nest - 2 * arm - 0.11;
    person(ax, y, { waagerecht: true, haende: 'flach', blick: 0, farbe: 'blau', arme: { links: [ax + arm, y - hand], rechts: [ax + arm, y + hand] } });
    const vorher = person(nest, y, { haltung: 'hocke', waagerecht: true, haende: 'flach', blick: 180, blass: 0.45, arme: { links: [nest - arm, y + hand], rechts: [nest - arm, y - hand] } });
    const lx = nest + 1.7; // Fallschule: Arme 45 Grad zum Körper
    const liegt = person(lx, y, { haltung: 'rumpf-ruecken', blick: 0, arme: { links: [lx - 0.36, y - 0.8], rechts: [lx - 0.36, y + 0.8] }, beine: { links: [lx - 1.42, y - 0.4], rechts: [lx - 1.42, y + 0.4] } });
    schlag([lx - 0.36, y - 0.8], -135); schlag([lx - 0.36, y + 0.8], 135);
    wie(vorher, liegt);
    marke('adler', { x: mx, y });
  },
};
