import { Link } from 'react-router-dom';
import { Home, Play, RotateCcw, Volume2 } from 'lucide-react';

export function PauseModal({ levelName, onResume, onRestart }) {
  return (
    <div className="tutorial-overlay" role="dialog" aria-label="Game Paused">
      <div className="tutorial-card celestial-panel" style={{ textAlign: 'center' }}>
        <span className="parchment-badge" style={{ marginBottom: '0.75rem' }}>
          PAUSED
        </span>
        <h3 className="tutorial-card__title" style={{ marginBottom: '0.35rem' }}>
          {levelName}
        </h3>
        <p className="panel__text" style={{ margin: '0.35rem 0 1.25rem' }}>
          Navigation and countdown timer are paused.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <button type="button" className="btn btn--primary" onClick={onResume}>
            <Play size={16} />
            <span>Resume</span>
          </button>
          <button type="button" className="btn btn--secondary" onClick={onRestart}>
            <RotateCcw size={16} />
            <span>Restart Level</span>
          </button>
          <Link to="/settings" className="btn btn--secondary">
            <Volume2 size={16} />
            <span>Sound Settings</span>
          </Link>
          <Link to="/" className="btn btn--ghost">
            <Home size={16} />
            <span>Main Menu</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
