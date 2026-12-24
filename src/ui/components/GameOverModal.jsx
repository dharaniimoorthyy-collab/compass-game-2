import { Link } from 'react-router-dom';
import { Home, RotateCcw } from 'lucide-react';

export function GameOverModal({ levelName, stats, onRetry }) {
  return (
    <div className="tutorial-overlay" role="dialog" aria-label="Game Over">
      <div className="tutorial-card celestial-panel" style={{ textAlign: 'center' }}>
        <h3 className="tutorial-card__title" style={{ color: '#ff8fa3', marginBottom: '0.4rem' }}>
          Game Over
        </h3>
        <p className="panel__text" style={{ margin: '0.35rem 0 1.15rem' }}>
          Time expired on <strong>{levelName}</strong>.
        </p>

        <div className="controls-box" style={{ marginBottom: '1.25rem', textAlign: 'left' }}>
          <div className="controls-box__item">
            <strong>Score:</strong> <span>{stats.score}</span>
          </div>
          <div className="controls-box__item">
            <strong>Completed Progress:</strong> <span>{stats.starsAligned} / {stats.totalStars} Stars</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <button type="button" className="btn btn--primary" onClick={onRetry}>
            <RotateCcw size={16} />
            <span>Retry</span>
          </button>
          <Link to="/" className="btn btn--secondary">
            <Home size={16} />
            <span>Main Menu</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
