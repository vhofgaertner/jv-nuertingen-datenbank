// Der Lehrer (blau) steht mit dem Rücken zur Gruppe und liest, alle schleichen sich an
export default {
  feld: [9, 6],
  matten: [1, 0],
  aufbau({ teil, person, pfeil }) {
    for (const y of [0.6, 1.8, 3, 4.2, 5.4]) teil('huetchen', 1, y); // Startlinie
    const lx = 7.2, ly = 3;
    teil('zeitung', lx + 0.68, ly, { drehung: 90 });
    person(lx, ly, { blick: 0, farbe: 'blau', arme: { links: [[lx + 0.2, ly - 0.6], [lx + 0.58, ly - 0.47]], rechts: [[lx + 0.2, ly + 0.6], [lx + 0.58, ly + 0.47]] } }); // Ellbogen nach außen, sonst wirken die Arme wie Beine im Sitzen
    for (const [x, y, bis] of [[4.0, 0.95, 5.3], [2.2, 2.05, 3.9], [2.9, 4.0, 4.75], [4.7, 5.0, 5.7]]) pfeil(person(x, y, { blick: (Math.atan2(ly - y, lx - x) * 180) / Math.PI }), [bis, y + ((ly - y) * (bis - x)) / (lx - x)]);
  },
};
