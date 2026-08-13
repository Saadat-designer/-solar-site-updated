// src/utils/productIcons.js
// Raw SVG-string builders shared between the Products listing page and
// the ProductDetail page, so the same placeholder artwork is reused
// everywhere until real product photos are added.

export function deviceIcon(fill) {
  return `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="5" width="100" height="130" rx="10" fill="${fill}" stroke="rgba(255,255,255,0.15)"/>
    <rect x="25" y="20" width="70" height="35" rx="4" fill="rgba(255,255,255,0.15)"/>
    <circle cx="60" cy="90" r="10" fill="rgba(255,255,255,0.3)"/>
    <rect x="30" y="110" width="60" height="6" rx="3" fill="rgba(255,255,255,0.25)"/>
  </svg>`;
}

export function panelIcon(fill) {
  return `<svg viewBox="0 0 140 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="5" y="10" width="130" height="100" rx="8" fill="${fill}" stroke="rgba(255,255,255,0.15)"/>
    <line x1="5" y1="35" x2="135" y2="35" stroke="rgba(255,255,255,0.15)"/>
    <line x1="5" y1="60" x2="135" y2="60" stroke="rgba(255,255,255,0.15)"/>
    <line x1="5" y1="85" x2="135" y2="85" stroke="rgba(255,255,255,0.15)"/>
    <line x1="35" y1="10" x2="35" y2="110" stroke="rgba(255,255,255,0.1)"/>
    <line x1="70" y1="10" x2="70" y2="110" stroke="rgba(255,255,255,0.1)"/>
    <line x1="105" y1="10" x2="105" y2="110" stroke="rgba(255,255,255,0.1)"/>
  </svg>`;
}
