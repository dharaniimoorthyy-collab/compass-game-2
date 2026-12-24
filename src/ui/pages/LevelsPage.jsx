import { Link } from 'react-router-dom';
import { ArrowLeft, Lock, Map, Play, Unlock } from 'lucide-react';
import { LEVELS } from '../../data/levels/index.js';
import { isLevelUnlocked } from '../../data/levels/progression.js';
import { LevelPreview } from '../components/LevelPreview.jsx';

export function LevelsPage() {
  return (
    <main className="page page--play celestial-backdrop">
      <header className="topbar">
        <Link to="/" className="btn btn--ghost">
          <ArrowLeft size={16} />
          <span>Back to Menu</span>
        </Link>
        <span className="topbar__title">
          <Map size={16} style={{ verticalAlign: 'text-bottom', marginRight: '0.4rem' }} />
          LEVEL SELECTION
        </span>
        <span className="parchment-badge">3 CHARTS</span>
      </header>

      <section className="levels-grid" aria-label="Available Levels">
        {LEVELS.map((level) => {
          const unlocked = isLevelUnlocked(level.id);

          return (
            <article
              key={level.id}
              className={`level-card celestial-panel ${unlocked ? '' : 'level-card--locked'}`}
            >
              <div className="level-card__preview">
                <LevelPreview type={level.illustration} />
              </div>

              <div className="level-card__meta">
                <span className="parchment-badge">
                  Level {level.number} &middot; {level.difficulty}
                </span>
                <span className={`status-pill ${unlocked ? 'status-pill--unlocked' : 'status-pill--locked'}`}>
                  {unlocked ? <Unlock size={13} /> : <Lock size={13} />}
                  <span>{unlocked ? 'Unlocked' : 'Locked'}</span>
                </span>
              </div>

              <h3 className="level-card__title">{level.name}</h3>
              <p className="level-card__desc">{level.description}</p>

              <div className="level-card__action">
                {unlocked ? (
                  <Link
                    to={`/play?level=${level.id}`}
                    className="btn btn--primary"
                    style={{ width: '100%' }}
                  >
                    <Play size={16} />
                    <span>Chart Course</span>
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="btn btn--secondary"
                    disabled
                    style={{ width: '100%', opacity: 0.55, cursor: 'not-allowed' }}
                  >
                    <Lock size={16} />
                    <span>Complete Level {level.number - 1}</span>
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
