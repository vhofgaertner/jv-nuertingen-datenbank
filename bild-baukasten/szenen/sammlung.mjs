// Gemeinsames Bild für alle Sammlungen: eine Mappe mit Karten auf Weiß, ohne Matte und Personen, damit man sie sofort erkennt
export default {
  zeichnung: `
    <rect width="1200" height="800" fill="#fff"/>
    <g stroke="#1f1d1c" stroke-width="14" stroke-linejoin="round" stroke-linecap="round">
    <path d="M340 640V230Q340 200 370 200H520L570 260H830Q860 260 860 290V640Z" fill="#c79d38"/>
    <g transform="rotate(-7 480 400)">
    <rect x="400" y="140" width="190" height="320" rx="26" fill="#9bb996"/>
    </g>
    <g transform="rotate(6 720 400)">
    <rect x="610" y="140" width="190" height="320" rx="26" fill="#7096b6"/>
    </g>
    <rect x="505" y="120" width="190" height="340" rx="26" fill="#fff"/>
    <g transform="translate(600 240) scale(0.95)" stroke-width="14.7">
    <circle cx="0" cy="-62" r="26" fill="#cf8d80"/>
    <path d="M-32 -26H32Q48 -26 48 -10V34H28V88H-28V34H-48V-10Q-48 -26 -32 -26Z" fill="#cf8d80"/>
    </g>
    <path d="M320 370H880Q905 370 900 395L865 640Q861 665 835 665H365Q339 665 335 640L300 395Q295 370 320 370Z" fill="#e2bb52"/>
    </g>`,
};
