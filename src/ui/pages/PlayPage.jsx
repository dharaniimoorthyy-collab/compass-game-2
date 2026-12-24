import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { GameCanvas } from '../components/GameCanvas.jsx';
import { getLevelById, LEVELS } from '../../data/levels/index.js';
import { GAME_TITLE } from '../../game/constants.js';

export function PlayPage() {
  const [searchParams] = useSearchParams();
  const requestedId = searchParams.get('level');
  const activeLevel = getLevelById(requestedId) ?? LEVELS[0] ?? null;

  return (
    <main className="page page--play celestial-backdrop">
      <header className="topbar">
        <Link to="/" className="btn btn--ghost">
          <ArrowLeft size={16} />
          <span>Back</span>
        </Link>
        <span className="topbar__title">{GAME_TITLE}</span>
        <span className="parchment-badge">
          <Compass size={13} />
          <span>{activeLevel ? activeLevel.name : 'Uncharted'}</span>
        </span>
      </header>
      <section className="canvas-wrapper">
        <GameCanvas level={activeLevel} />
      </section>
    </main>
  );
}
