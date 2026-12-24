import { Link } from 'react-router-dom';
import { Compass, Play, Settings } from 'lucide-react';
import { GAME_CODE, GAME_TITLE } from '../../game/constants.js';

export function HomePage() {
  return (
    <main className="page page--center">
      <div className="hero">
        <Compass className="hero__icon" size={56} strokeWidth={1.5} />
        <h1 className="hero__title">{GAME_TITLE}</h1>
        <p className="hero__subtitle">{GAME_CODE} &middot; 2D Browser Game Setup</p>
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
      </div>
    </main>
  );
}
