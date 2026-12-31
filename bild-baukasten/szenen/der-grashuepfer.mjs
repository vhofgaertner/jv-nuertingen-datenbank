// Oben hüpft ein Kind aus der Hocke, unten drücken sich zwei mit den Handflächen, bis einer nach hinten umfällt. Blass = dasselbe Kind kurz vorher
export default {
  feld: [9, 6],
  aufbau({ person, marke, pfeil, schlag }) {
    const boden = 2.3, hoch = 1.2, weit = 2.8, sx = 0.85, los = sx + 1.05;
    // Start wie eine zusammengedrückte Feder: tief in der Hocke, vorgebeugt, Hände vorn auf der Matte
    const start = person(sx, boden, { haltung: 'absprung', waagerecht: true, blass: 0.55, arme: { links: [sx + 0.85, boden - 0.2], rechts: [sx + 0.85, boden + 0.2] } });
    const x = los + weit / 2, y = boden - hoch; // höchster Punkt: vorgebeugt, Arme nach vorn, Beine nach hinten gestreckt
    const fliegt = person(x, y, { haltung: 'verbeugt', waagerecht: true, springt: hoch, arme: { links: [x + 0.92, y - 0.4], rechts: [x + 0.92, y + 0.4] }, beine: { links: [x - 1.05, y - 0.36], rechts: [x - 1.05, y + 0.36] } });
    start.haar = fliegt.haar;
    start.gurt = fliegt.gurt;
    pfeil([los, boden - 0.1], [los + weit * 2, boden - 0.1], { huepfen: 2, hoehe: hoch });
    marke('grashuepfer', { x: 8.0, y: 1.25, fuellung: 1.2 });
    const unten = 4.65, hand = 0.2, arm = 0.6, wx = 2.55, bx = wx + 2 * arm + 0.11;
    person(wx, unten, { haltung: 'hocke', waagerecht: true, haende: 'flach', blick: 0, arme: { links: [wx + arm, unten - hand], rechts: [wx + arm, unten + hand] } });
    const kippt = person(bx, unten, { haltung: 'hocke', waagerecht: true, haende: 'flach', blick: 180, farbe: 'blau', blass: 0.45, arme: { links: [bx - arm, unten + hand], rechts: [bx - arm, unten - hand] } });
    const lx = 6.0; // Fallschule: Arme schlagen im 45-Grad-Winkel zum Körper ab
    const liegt = person(lx, unten, { haltung: 'rumpf-ruecken', blick: 0, farbe: 'blau', arme: { links: [lx - 0.36, unten - 0.8], rechts: [lx - 0.36, unten + 0.8] }, beine: { links: [lx - 1.45, unten - 0.36], rechts: [lx - 1.45, unten + 0.36] } });
    schlag([lx - 0.36, unten - 0.8], -135);
    schlag([lx - 0.36, unten + 0.8], 135);
    kippt.haar = liegt.haar;
    pfeil([4.24, unten], [4.72, unten]); // fester Ort: Die Spitze liegt zwischen den Füßen, so passt das Paar nah heran
  },
};
