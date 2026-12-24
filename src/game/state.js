import { CANVAS_CONFIG } from './constants.js';

const FALLBACK_STARS = [
  { id: 's1', angle: -Math.PI / 2, distance: 160, symbol: '✦' },
  { id: 's2', angle: -Math.PI / 6, distance: 175, symbol: '✧' },
  { id: 's3', angle: Math.PI / 3, distance: 165, symbol: '✶' },
  { id: 's4', angle: (5 * Math.PI) / 6, distance: 170, symbol: '✦' },
];

export function createInitialState(level = null) {
  const cx = CANVAS_CONFIG.width / 2;
  const cy = CANVAS_CONFIG.height / 2;
  const puzzle = level?.puzzle;
  const stars = (puzzle?.stars ?? FALLBACK_STARS).map((star) => ({
    ...star,
    revealed: false,
  }));
  const sequence = puzzle?.sequence ?? stars.map((s) => s.id);

  return {
    status: 'idle',
    paused: false,
    levelEnded: false,
    levelId: level?.id ?? 'level-01',
    levelName: level?.name ?? 'The Ancient Compass',
    elapsed: 0,
    timeRemaining: puzzle?.timerSeconds ?? 90,
    snapStep: Math.PI / 12,
    tolerance: puzzle?.tolerance ?? 0.24,
    compassAngle: 0,
    needleAngle: -Math.PI / 2,
    targetNeedleAngle: -Math.PI / 2,
    starWheelAngle: 0,
    targetStarWheelAngle: 0,
    dualWheel: Boolean(level?.dualWheel),
    tripleWheel: Boolean(level?.tripleWheel),
    outerStarWheelAngle: 0,
    thirdStarWheelAngle: 0,
    storm: {
      enabled: Boolean(level?.storms),
      active: false,
      warning: false,
      timer: 0,
      interval: level?.stormConfig?.interval ?? 12,
      duration: level?.stormConfig?.duration ?? 4.5,
      warningLead: 2.5,
      blockedAngle: level?.stormConfig?.blockedAngle ?? -Math.PI / 4,
      routes: level?.stormConfig?.routes ?? [-Math.PI / 4, Math.PI / 4],
    },
    sequence,
    sequenceIndex: 0,
    revealedStarIds: [],
    score: 0,
    combo: 0,
    multiplier: 1,
    feedback: {
      type: null,
      message: '',
      timer: 0,
    },
    stars,
    portal: {
      x: cx + 290,
      y: cy - 120,
      radius: 34,
      open: false,
    },
  };
}
