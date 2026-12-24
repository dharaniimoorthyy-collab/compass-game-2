export function HowToPlayIllustration({ topic }) {
  switch (topic) {
    case 'alignment':
      return (
        <svg className="guide-svg" viewBox="0 0 240 120" aria-hidden="true">
          <rect width="240" height="120" rx="10" fill="#091024" />
          <circle cx="120" cy="60" r="42" fill="none" stroke="#d4af37" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="120" cy="18" r="5" fill="#7ef9ff" />
          <circle cx="162" cy="60" r="5" fill="#f2cf66" />
          <circle cx="120" cy="102" r="5" fill="#7ef9ff" />
          <line x1="120" y1="60" x2="120" y2="18" stroke="#7ef9ff" strokeWidth="2" />
          <circle cx="120" cy="60" r="4" fill="#f2cf66" />
        </svg>
      );
    case 'constellation':
      return (
        <svg className="guide-svg" viewBox="0 0 240 120" aria-hidden="true">
          <rect width="240" height="120" rx="10" fill="#091024" />
          <polyline
            points="45,82 88,42 135,54 185,28"
            fill="none"
            stroke="#7ef9ff"
            strokeWidth="1.8"
          />
          <circle cx="45" cy="82" r="4.5" fill="#f2cf66" />
          <circle cx="88" cy="42" r="4.5" fill="#7ef9ff" />
          <circle cx="135" cy="54" r="4.5" fill="#f2cf66" />
          <circle cx="185" cy="28" r="5.5" fill="#7ef9ff" />
        </svg>
      );
    case 'portal':
      return (
        <svg className="guide-svg" viewBox="0 0 240 120" aria-hidden="true">
          <rect width="240" height="120" rx="10" fill="#091024" />
          <circle cx="120" cy="60" r="36" fill="rgba(92, 77, 255, 0.25)" stroke="#5c4dff" strokeWidth="2" />
          <circle cx="120" cy="60" r="22" fill="none" stroke="#7ef9ff" strokeWidth="1.5" strokeDasharray="5 3" />
          <circle cx="120" cy="60" r="8" fill="#7ef9ff" />
        </svg>
      );
    case 'combo':
      return (
        <svg className="guide-svg" viewBox="0 0 240 120" aria-hidden="true">
          <rect width="240" height="120" rx="10" fill="#091024" />
          <text x="120" y="56" textAnchor="middle" fill="#f2cf66" fontSize="24" fontWeight="700">
            x3 COMBO
          </text>
          <text x="120" y="82" textAnchor="middle" fill="#7ef9ff" fontSize="12">
            Chain aligned stars without missing
          </text>
        </svg>
      );
    case 'timer':
      return (
        <svg className="guide-svg" viewBox="0 0 240 120" aria-hidden="true">
          <rect width="240" height="120" rx="10" fill="#091024" />
          <circle cx="120" cy="60" r="32" fill="none" stroke="#d4af37" strokeWidth="2" />
          <line x1="120" y1="60" x2="120" y2="38" stroke="#7ef9ff" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="120" y1="60" x2="136" y2="66" stroke="#f2cf66" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'storm':
      return (
        <svg className="guide-svg" viewBox="0 0 240 120" aria-hidden="true">
          <rect width="240" height="120" rx="10" fill="#091024" />
          <path d="M55 60 A65 36 0 0 1 185 60" fill="none" stroke="#5c4dff" strokeWidth="2" strokeDasharray="6 4" />
          <polyline points="122,26 112,56 128,56 116,92" fill="none" stroke="#f2cf66" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg className="guide-svg" viewBox="0 0 240 120" aria-hidden="true">
          <rect width="240" height="120" rx="10" fill="#091024" />
          <circle cx="120" cy="60" r="38" fill="none" stroke="#d4af37" strokeWidth="1.5" />
          <polygon points="120,26 126,60 120,54 114,60" fill="#7ef9ff" />
          <polygon points="120,94 126,60 120,66 114,60" fill="#dce6f5" />
          <circle cx="120" cy="60" r="4" fill="#f2cf66" />
        </svg>
      );
  }
}
