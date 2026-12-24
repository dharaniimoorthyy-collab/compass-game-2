import { CANVAS_CONFIG } from './constants.js';

const DEFAULT_STARS = [
  { id: 'star-1', angle: -Math.PI / 2, distance: 165, symbol: '✦', revealed: false },
  { id: 'star-2', angle: -Math.PI / 6, distance: 175, symbol: '✧', revealed: false },
  { id: 'star-3', angle: Math.PI / 4, distance: 160, symbol: '✶', revealed: false },
  { id: 'star-4', angle: (3 * Math.PI) / 4, distance: 180, symbol: '✦', revealed: false },
  { id: 'star-5', angle: (-5 * Math.PI) / 6, distance: 155, symbol: '✧', revealed: false },
];

export function createInitialState(level = null) {
  const cx = CANVAS_CONFIG.width / 2;
  const cy = CANVAS_CONFIG.height / 2;

  return {
    status: 'idle',
    levelId: level?.id ?? 'level-01',
    levelName: level?.name ?? 'The Ancient Compass',
    elapsed: 0,
    snapStep: Math.PI / 12, // 15-degree snapping
    compassAngle: 0,
    needleAngle: -Math.PI / 2,
    targetNeedleAngle: -Math.PI / 2,
    starWheelAngle: 0,
    targetStarWheelAngle: 0,
    activeStarIndex: 0,
    score: 0,
    combo: 0,
    feedback: {
      type: null, // 'correct' | 'incorrect' | null
      message: '',
      timer: 0,
    },
    stars: DEFAULT_STARS.map((star) => ({ ...star })),
    portal: {
      x: cx + 290,
      y: cy - 120,
      radius: 34,
      open: false,
    },
  };
}
