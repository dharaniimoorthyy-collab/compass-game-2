import { useEffect, useRef } from 'react';
import { CANVAS_CONFIG } from '../../game/constants.js';
import { GameEngine } from '../../game/GameEngine.js';

export function GameCanvas({ level, onLevelComplete, onLevelFail, onEngineReady }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const engine = new GameEngine(canvas, level, onLevelComplete, onLevelFail);
    engine.start();
    if (onEngineReady) {
      onEngineReady(engine);
    }

    return () => {
      if (onEngineReady) {
        onEngineReady(null);
      }
      engine.stop();
    };
  }, [level, onLevelComplete, onLevelFail, onEngineReady]);

  return (
    <canvas
      ref={canvasRef}
      width={CANVAS_CONFIG.width}
      height={CANVAS_CONFIG.height}
      className="game-canvas"
      aria-label="Compass Planisphere game canvas"
    />
  );
}
