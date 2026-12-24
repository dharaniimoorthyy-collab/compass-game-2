import { CANVAS_CONFIG } from './constants.js';

const DEFAULT_STARS = [
  { id: 'star-1', angle: -2.2, distance: 155, symbol: '✦', revealed: true },
  { id: 'star-2', angle: -1.1, distance: 175, symbol: '✧', revealed: true },
  { id: 'star-3', angle: 0.15, distance: 160, symbol: '✶', revealed: true },
  { id: 'star-4', angle: 1.35, distance: 185, symbol: '✦', revealed: false },
  { id: 'star-5', angle: 2.45, distance: 150, symbol: '✧', revealed: false },
];

export function createInitialState(level = null) {
  const cx = CANVAS_CONFIG.width / 2;
  const cy = CANVAS_CONFIG.height / 2;

  return {
    status: 'idle',
    levelId: level?.id ?? 'level-01',
    levelName: level?.name ?? 'The Ancient Compass',
    elapsed: 0,
    compassAngle: 0,
    needleAngle: -0.45,
    starWheelAngle: 0,
    stars: DEFAULT_STARS.map((star) => ({ ...star })),
    portal: {
      x: cx + 290,
      y: cy - 120,
      radius: 34,
      open: false,
    },
  };
}
