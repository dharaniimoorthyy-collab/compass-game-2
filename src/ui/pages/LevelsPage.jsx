import { Link } from 'react-router-dom';
import { ArrowLeft, Map, Play } from 'lucide-react';
import { LEVELS } from '../../data/levels/index.js';

export function LevelsPage() {
  return (
    <main className="page page--center celestial-backdrop">
      <section className="panel celestial-panel">
        <div className="panel__header">
          <Map size={22} />
          <h2>Level Selection</h2>
        </div>
        <p className="panel__text">
          Select a celestial sea chart to begin navigation. Additional charts will unlock in future phases.
        </p>
        <div className="menu-nav" style={{ marginBottom: '1.5rem' }}>
          {LEVELS.map((level) => (
            <Link key={level.id} to="/play" className="btn btn--primary menu-nav__btn menu-nav__btn--primary">
              <Play size={16} />
              <span>{level.name}</span>
            </Link>
          ))}
        </div>
        <Link to="/" className="btn btn--secondary">
          <ArrowLeft size={16} />
          <span>Back to Menu</span>
        </Link>
      </section>
    </main>
  );
}
