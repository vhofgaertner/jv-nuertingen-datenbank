// Zwei spielen Schere, Stein, Papier; hinter jedem jubeln die Fans, Striche vor dem Kopf: Sie feuern laut an
export default {
  feld: [9, 6],
  aufbau({ person, punkt, schlag, marke }) {
    const m = 3.1;
    person(3.75, m, { haltung: 'hand-vor', blick: 0 });
    person(5.25, m, { haltung: 'hand-vor', blick: 180, farbe: 'blau' });
    marke('schere', { x: 3.75, y: m - 1.27 });
    marke('stein', { x: 5.25, y: m - 1.27 });
    const fan = (x, y, blick, farbe) => {
      const p = person(x, y, { haltung: 'haende-hoch', blick, farbe });
      schlag(punkt(p, 16, 0), blick);
    };
    for (const [x, y] of [[2.35, -0.85], [2.35, 0.85], [0.95, -1.6], [0.9, 0], [0.95, 1.6]]) {
      const blick = (Math.atan2(-y, 3.75 - x) * 180) / Math.PI;
      fan(x, m + y, blick);
      fan(9 - x, m + y, 180 - blick, 'blau');
    }
  },
};
