import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { GameCanvas } from '../components/GameCanvas.jsx';
import { LEVELS } from '../../data/levels/index.js';

export function PlayPage() {
  const initialLevel = LEVELS[0] ?? null;

  return (
    <main className="page page--play">
      <header className="topbar">
        <Link to="/" className="btn btn--ghost">
          <ArrowLeft size={16} />
          <span>Back</span>
        </Link>
        <span className="topbar__label">
          Level: {initialLevel ? initialLevel.name : 'None'}
        </span>
      </header>
      <section className="canvas-wrapper">
        <GameCanvas level={initialLevel} />
      </section>
    </main>
  );
}
