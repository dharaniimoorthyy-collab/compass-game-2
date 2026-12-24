import { Link } from 'react-router-dom';
import { ArrowRight, Award, Map, RotateCcw } from 'lucide-react';

export function LevelCompleteModal({ level, stats, nextLevel, onReplay }) {
  return (
    <div className="tutorial-overlay" role="dialog" aria-label="Level Complete">
      <div className="tutorial-card celestial-panel" style={{ textAlign: 'center' }}>
        <span className="parchment-badge" style={{ marginBottom: '0.75rem' }}>
          <Award size={13} />
          <span>CONSTELLATION COMPLETE</span>
        </span>
        <h3 className="tutorial-card__title" style={{ marginBottom: '0.4rem' }}>
          {level.name}
        </h3>
        <p className="panel__text" style={{ margin: '0.4rem 0 1.15rem' }}>
          Sky portal unlocked! Next celestial chart is now available.
        </p>

        <div className="controls-box" style={{ marginBottom: '1.25rem', textAlign: 'left' }}>
          <div className="controls-box__item">
            <strong>Final Score:</strong> <span>{stats.score}</span>
          </div>
          <div className="controls-box__item">
            <strong>Time Remaining:</strong> <span>{stats.timeRemaining}s</span>
          </div>
          <div className="controls-box__item">
            <strong>Stars Aligned:</strong> <span>{stats.starsAligned}</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {nextLevel && (
            <Link to={`/play?level=${nextLevel.id}`} className="btn btn--primary">
              <span>Next: {nextLevel.name}</span>
              <ArrowRight size={16} />
            </Link>
          )}
          <button type="button" className="btn btn--secondary" onClick={onReplay}>
            <RotateCcw size={16} />
            <span>Replay Level</span>
          </button>
          <Link to="/levels" className="btn btn--ghost">
            <Map size={16} />
            <span>Level Selection</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
