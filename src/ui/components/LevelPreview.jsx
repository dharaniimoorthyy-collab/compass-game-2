export function LevelPreview({ type }) {
  if (type === 'crossroads') {
    return (
      <svg className="level-card__svg" viewBox="0 0 220 120" aria-hidden="true">
        <defs>
          <radialGradient id="crossroadsGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(126, 249, 255, 0.35)" />
            <stop offset="100%" stopColor="rgba(9, 16, 36, 0)" />
          </radialGradient>
        </defs>
        <rect width="220" height="120" rx="10" fill="#091024" />
        <circle cx="110" cy="60" r="46" fill="url(#crossroadsGlow)" />
        <line x1="28" y1="98" x2="192" y2="22" stroke="#d4af37" strokeWidth="1.4" strokeDasharray="4 4" />
        <line x1="28" y1="22" x2="192" y2="98" stroke="#7ef9ff" strokeWidth="1.4" strokeDasharray="4 4" />
        <circle cx="110" cy="60" r="14" fill="none" stroke="#f2cf66" strokeWidth="1.5" />
        <circle cx="110" cy="60" r="4" fill="#7ef9ff" />
        <circle cx="56" cy="36" r="2.5" fill="#f2cf66" />
        <circle cx="164" cy="84" r="2.5" fill="#f2cf66" />
      </svg>
    );
  }

  if (type === 'storm') {
    return (
      <svg className="level-card__svg" viewBox="0 0 220 120" aria-hidden="true">
        <defs>
          <radialGradient id="stormPortal" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(92, 77, 255, 0.55)" />
            <stop offset="100%" stopColor="rgba(9, 16, 36, 0)" />
          </radialGradient>
        </defs>
        <rect width="220" height="120" rx="10" fill="#091024" />
        <circle cx="110" cy="60" r="48" fill="url(#stormPortal)" />
        <path
          d="M65 60 A45 45 0 0 1 155 60"
          fill="none"
          stroke="#7ef9ff"
          strokeWidth="1.6"
          strokeDasharray="6 3"
        />
        <path
          d="M145 60 A35 35 0 0 1 75 60"
          fill="none"
          stroke="#d4af37"
          strokeWidth="1.4"
        />
        <polyline
          points="106,24 98,52 114,52 104,92"
          fill="none"
          stroke="#f2cf66"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="48" cy="32" r="2" fill="#7ef9ff" />
        <circle cx="174" cy="36" r="2.5" fill="#dce6f5" />
      </svg>
    );
  }

  return (
    <svg className="level-card__svg" viewBox="0 0 220 120" aria-hidden="true">
      <defs>
        <radialGradient id="compassGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(242, 207, 102, 0.28)" />
          <stop offset="100%" stopColor="rgba(9, 16, 36, 0)" />
        </radialGradient>
      </defs>
      <rect width="220" height="120" rx="10" fill="#091024" />
      <circle cx="110" cy="60" r="46" fill="url(#compassGlow)" />
      <circle cx="110" cy="60" r="36" fill="none" stroke="#d4af37" strokeWidth="1.4" />
      <circle cx="110" cy="60" r="26" fill="none" stroke="rgba(126, 249, 255, 0.45)" strokeWidth="1" strokeDasharray="3 3" />
      <polygon points="110,24 116,60 110,54 104,60" fill="#7ef9ff" />
      <polygon points="110,96 116,60 110,66 104,60" fill="#dce6f5" />
      <circle cx="110" cy="60" r="4" fill="#f2cf66" />
    </svg>
  );
}
