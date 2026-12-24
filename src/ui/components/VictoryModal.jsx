import { Link } from 'react-router-dom';
import { Award, Home, RotateCcw, Sparkles, Star } from 'lucide-react';

export function VictoryModal({ totalScore, totalStars, maxStars, onPlayAgain }) {
  return (
    <div className="tutorial-overlay" role="dialog" aria-label="Final Victory">
      <div className="tutorial-card celestial-panel" style={{ textAlign: 'center', maxWidth: '460px' }}>
        <span className="parchment-badge" style={{ marginBottom: '0.75rem' }}>
          <Sparkles size={13} />
          <span>ALL CHARTS MASTERED</span>
        </span>
        <h2 className="tutorial-card__title" style={{ fontSize: '1.6rem', marginBottom: '0.4rem' }}>
          THE SKY IS YOURS
        </h2>
        <p className="panel__text" style={{ margin: '0.35rem 0 1.15rem' }}>
          You have calibrated every planisphere and unlocked the final celestial portal.
        </p>

        <div className="controls-box" style={{ marginBottom: '1.15rem', textAlign: 'left' }}>
          <div className="controls-box__item">
            <Award size={16} color="#f2cf66" />
            <span><strong>Total Score:</strong> {totalScore}</span>
          </div>
          <div className="controls-box__item">
            <Star size={16} fill="#f2cf66" color="#f2cf66" />
            <span><strong>Total Stars:</strong> {totalStars} / {maxStars}</span>
          </div>
          <div className="controls-box__item">
            <Sparkles size={16} color="#7ef9ff" />
            <span><strong>Achievements:</strong> Ancient Compass, Crossroads, Storm Master</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <button type="button" className="btn btn--primary" onClick={onPlayAgain}>
            <RotateCcw size={16} />
            <span>Play Again</span>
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
