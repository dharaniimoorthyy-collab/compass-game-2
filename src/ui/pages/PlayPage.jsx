import { useCallback, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Compass, HelpCircle, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { audioManager } from '../../audio/audioManager.js';
import { GameCanvas } from '../components/GameCanvas.jsx';
import { Level1TutorialOverlay } from '../components/Level1TutorialOverlay.jsx';
import { LevelCompleteModal } from '../components/LevelCompleteModal.jsx';
import { PauseModal } from '../components/PauseModal.jsx';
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
  const [failedStats, setFailedStats] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(() => audioManager.getSettings().muted);
  const [runKey, setRunKey] = useState(0);
  const engineRef = useRef(null);

  const handleEngineReady = useCallback((engine) => {
    engineRef.current = engine;
  }, []);

  const handleTogglePause = () => {
    if (!engineRef.current || completionStats || failedStats) return;
    engineRef.current.togglePause();
    setIsPaused(engineRef.current.state.paused);
  };

  const handleLevelComplete = useCallback(
    (stats) => {
      if (activeLevel) {
        completeLevel(activeLevel.id);
      }
      setCompletionStats(stats);
    },
    [activeLevel]
  );

  const handleLevelFail = useCallback((stats) => {
    setFailedStats(stats);
  }, []);

  const handleReplay = () => {
    setCompletionStats(null);
    setFailedStats(null);
    setIsPaused(false);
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
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => setIsMuted(audioManager.toggleMute())}
            title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            <span>{isMuted ? 'Muted' : 'Sound'}</span>
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={handleReplay}
            title="Restart Level"
          >
            <RotateCcw size={16} />
            <span>Restart</span>
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={handleTogglePause}
            title={isPaused ? 'Resume Game' : 'Pause Game'}
          >
            {isPaused ? <Play size={16} /> : <Pause size={16} />}
            <span>{isPaused ? 'Resume' : 'Pause'}</span>
          </button>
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
          onLevelFail={handleLevelFail}
          onEngineReady={handleEngineReady}
        />
        {isLevel1 && showTutorial && !completionStats && !failedStats && (
          <Level1TutorialOverlay onClose={() => setShowTutorial(false)} />
        )}
        {isPaused && !completionStats && !failedStats && activeLevel && (
          <PauseModal
            levelName={activeLevel.name}
            onResume={handleTogglePause}
            onRestart={handleReplay}
          />
        )}
        {completionStats && activeLevel && (
          <LevelCompleteModal
            level={activeLevel}
            stats={completionStats}
            nextLevel={nextLevel}
            onReplay={handleReplay}
          />
        )}
        {failedStats && activeLevel && (
          <div className="tutorial-overlay" role="dialog" aria-label="Time Expired">
            <div className="tutorial-card celestial-panel" style={{ textAlign: 'center' }}>
              <h3 className="tutorial-card__title" style={{ color: '#ff8fa3', marginBottom: '0.5rem' }}>
                Time Expired
              </h3>
              <p className="panel__text" style={{ margin: '0.4rem 0 1.25rem' }}>
                The celestial chart closed before all stars were aligned.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <button type="button" className="btn btn--primary" onClick={handleReplay}>
                  Retry {activeLevel.name}
                </button>
                <Link to="/levels" className="btn btn--secondary">
                  Level Selection
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
