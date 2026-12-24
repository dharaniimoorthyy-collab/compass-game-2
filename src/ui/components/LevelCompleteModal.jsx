import { Link } from 'react-router-dom';
import { ArrowRight, Award, Home, RotateCcw, Star } from 'lucide-react';

export function LevelCompleteModal({ level, stats, nextLevel, onReplay }) {
  const starRating = stats.timeRemaining >= 35 ? 3 : stats.timeRemaining >= 15 ? 2 : 1;

  return (
    <div className="tutorial-overlay" role="dialog" aria-label="Level Complete">
      <div className="tutorial-card celestial-panel" style={{ textAlign: 'center' }}>
        <span className="parchment-badge" style={{ marginBottom: '0.75rem' }}>
          <Award size={13} />
          <span>LEVEL COMPLETED</span>
        </span>
        <h3 className="tutorial-card__title" style={{ marginBottom: '0.5rem' }}>
          {level.name}
        </h3>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.4rem', marginBottom: '0.75rem' }}>
          {[1, 2, 3].map((n) => (
            <Star
              key={n}
              size={22}
              fill={n <= starRating ? '#f2cf66' : 'transparent'}
              color={n <= starRating ? '#f2cf66' : '#97a9c7'}
            />
          ))}
        </div>

        <div className="controls-box" style={{ marginBottom: '1.25rem', textAlign: 'left' }}>
          <div className="controls-box__item">
            <strong>Score:</strong> <span>{stats.score}</span>
          </div>
          <div className="controls-box__item">
            <strong>Combo:</strong> <span>{stats.combo} (x{stats.multiplier})</span>
          </div>
          <div className="controls-box__item">
            <strong>Stars Aligned:</strong> <span>{stats.starsAligned} / {stats.totalStars}</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {nextLevel ? (
            <Link to={`/play?level=${nextLevel.id}`} className="btn btn--primary">
              <span>Continue: {nextLevel.name}</span>
              <ArrowRight size={16} />
            </Link>
          ) : (
            <Link to="/levels" className="btn btn--primary">
              <span>Continue to Charts</span>
              <ArrowRight size={16} />
            </Link>
          )}
          <button type="button" className="btn btn--secondary" onClick={onReplay}>
            <RotateCcw size={16} />
            <span>Replay Level</span>
          </button>
          <Link to="/" className="btn btn--ghost">
            <Home size={16} />
            <span>Main Menu</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
