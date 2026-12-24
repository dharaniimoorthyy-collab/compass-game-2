import { useCallback, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Compass, HelpCircle } from 'lucide-react';
import { GameCanvas } from '../components/GameCanvas.jsx';
import { Level1TutorialOverlay } from '../components/Level1TutorialOverlay.jsx';
import { LevelCompleteModal } from '../components/LevelCompleteModal.jsx';
import { getLevelById, LEVELS } from '../../data/levels/index.js';
import { completeLevel } from '../../data/levels/progression.js';
import { GAME_TITLE } from '../../game/constants.js';

export function PlayPage() {
  const [searchParams] = useSearchParams();
  const requestedId = searchParams.get('level');
  const activeLevel = getLevelById(requestedId) ?? LEVELS[0] ?? null;
  const activeIndex = LEVELS.findIndex((l) => l.id === activeLevel?.id);
  const nextLevel = activeIndex >= 0 && activeIndex < LEVELS.length - 1 ? LEVELS[activeIndex + 1] : null;

  const isLevel1 = activeLevel?.id === 'level-01';
  const [showTutorial, setShowTutorial] = useState(isLevel1);
  const [completionStats, setCompletionStats] = useState(null);
  const [runKey, setRunKey] = useState(0);

  const handleLevelComplete = useCallback(
    (stats) => {
      if (activeLevel) {
        completeLevel(activeLevel.id);
      }
      setCompletionStats(stats);
    },
    [activeLevel]
  );

  const handleReplay = () => {
    setCompletionStats(null);
    setRunKey((k) => k + 1);
  };

  return (
    <main className="page page--play celestial-backdrop">
      <header className="topbar">
        <Link to="/" className="btn btn--ghost">
          <ArrowLeft size={16} />
          <span>Back</span>
        </Link>
        <span className="topbar__title">{GAME_TITLE}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {isLevel1 && (
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => setShowTutorial((prev) => !prev)}
              title="Toggle Level 1 Tutorial"
            >
              <HelpCircle size={16} />
              <span>Tutorial</span>
            </button>
          )}
          <span className="parchment-badge">
            <Compass size={13} />
            <span>{activeLevel ? activeLevel.name : 'Uncharted'}</span>
          </span>
        </div>
      </header>
      <section className="canvas-wrapper">
        <GameCanvas
          key={`${activeLevel?.id ?? 'default'}-${runKey}`}
          level={activeLevel}
          onLevelComplete={handleLevelComplete}
        />
        {isLevel1 && showTutorial && !completionStats && (
          <Level1TutorialOverlay onClose={() => setShowTutorial(false)} />
        )}
        {completionStats && activeLevel && (
          <LevelCompleteModal
            level={activeLevel}
            stats={completionStats}
            nextLevel={nextLevel}
            onReplay={handleReplay}
          />
        )}
      </section>
    </main>
  );
}
