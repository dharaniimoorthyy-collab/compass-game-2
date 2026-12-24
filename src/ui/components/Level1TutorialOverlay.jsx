import { Compass, X } from 'lucide-react';

export function Level1TutorialOverlay({ onClose }) {
  return (
    <div className="tutorial-overlay" role="dialog" aria-label="Level 1 Quick Tutorial">
      <div className="tutorial-card celestial-panel">
        <div className="tutorial-card__header">
          <span className="parchment-badge">
            <Compass size={13} />
            <span>LEVEL 1 GUIDE</span>
          </span>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={onClose}
            aria-label="Close tutorial"
          >
            <X size={16} />
          </button>
        </div>
        <h3 className="tutorial-card__title">Welcome, Navigator</h3>
        <ul className="panel__list" style={{ marginBottom: '1.25rem' }}>
          <li>Rotate the compass with <strong>A / D</strong>, <strong>Arrow Keys</strong>, or <strong>Mouse Drag</strong>.</li>
          <li>Align the silver needle with glowing cyan stars to reveal the constellation.</li>
          <li>Chain alignments to build combos before the countdown timer expires.</li>
        </ul>
        <button type="button" className="btn btn--primary" onClick={onClose} style={{ width: '100%' }}>
          Got It — Start Charting
        </button>
      </div>
    </div>
  );
}
