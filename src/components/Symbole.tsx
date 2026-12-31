/** Gezeichnete Symbole der Übersicht. Eine Karte = ein Eintrag, ein Kartenstapel = eine Sammlung.
 *  Die Farben kommen je Kategorie aus global.css (.ersatzbild und .stapel-klein). */
const FIGUR = 'M-32 -26H32Q48 -26 48 -10V34H28V88H-28V34H-48V-10Q-48 -26 -32 -26Z';
const Figur = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y}) scale(1.6)`} strokeWidth={7.5}>
    <circle cy="-62" r="26" />
    <path d={FIGUR} />
  </g>
);

/** Allgemeines Bild für Einträge ohne Titelbild, blass, damit echte Bilder mehr auffallen */
export const Karte = () => (
  <svg className="ersatzbild" viewBox="0 0 1200 800" aria-hidden="true">
    <g transform="rotate(-5 600 400)">
      <rect className="mittel" x="450" y="190" width="300" height="420" rx="36" />
      <Figur x={600} y={407} />
    </g>
  </svg>
);

/** Allgemeines Bild für Sammlungen ohne Titelbild */
export const Kartenstapel = () => (
  <svg className="ersatzbild" viewBox="0 0 1200 800" aria-hidden="true">
    <rect className="dunkel" x="490" y="150" width="300" height="420" rx="36" />
    <rect className="hell" x="450" y="190" width="300" height="420" rx="36" />
    <rect className="mittel" x="410" y="230" width="300" height="420" rx="36" />
    <Figur x={560} y={447} />
  </svg>
);

/** Kleines Zeichen „Sammlung“ hinter dem Titel: derselbe Stapel, weiter versetzt und ohne Figur, damit man ihn klein erkennt */
export const SammlungsZeichen = () => (
  <span className="sammlung" title="Sammlung">
    <svg className="stapel-klein" viewBox="0 0 20 20" aria-hidden="true">
      <rect className="dunkel" x="9.5" y="1" width="9.5" height="12" rx="2" />
      <rect x="5.2" y="4" width="9.5" height="12" rx="2" />
      <rect className="mittel" x="1" y="7" width="9.5" height="12" rx="2" />
    </svg>
    <span className="sr">Sammlung</span>
  </span>
);
