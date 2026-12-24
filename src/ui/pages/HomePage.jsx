import { Link } from 'react-router-dom';
import { Compass, Play, Settings, Sparkles } from 'lucide-react';
import { GAME_CODE, GAME_TITLE } from '../../game/constants.js';

export function HomePage() {
  return (
    <main className="page page--center celestial-backdrop">
      <section className="hero celestial-panel">
        <div className="hero__compass-ring" aria-hidden="true">
          <Compass className="hero__icon" size={50} strokeWidth={1.5} />
        </div>
        <div>
          <span className="parchment-badge">
            <Sparkles size={13} />
            <span>CHART {GAME_CODE}</span>
          </span>
        </div>
        <h1 className="hero__title">{GAME_TITLE}</h1>
        <p className="hero__subtitle">
          Celestial navigation across uncharted sea charts, silver needles, and sky portals.
        </p>
        <div className="hero__actions">
          <Link to="/play" className="btn btn--primary">
            <Play size={18} />
            <span>Open Canvas</span>
          </Link>
          <Link to="/settings" className="btn btn--secondary">
            <Settings size={18} />
            <span>Settings</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
