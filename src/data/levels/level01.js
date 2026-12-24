export const level01 = {
  id: 'level-01',
  number: 1,
  name: 'The Ancient Compass',
  difficulty: 'Initiate',
  illustration: 'compass',
  description:
    'Calibrate the silver needle beneath calm meridian stars and chart your first course.',
  puzzle: {
    timerSeconds: 90,
    tolerance: 0.26,
    stars: [
      { id: 's1', angle: -Math.PI / 2, distance: 160, symbol: '✦' },
      { id: 's2', angle: -Math.PI / 6, distance: 175, symbol: '✧' },
      { id: 's3', angle: Math.PI / 3, distance: 165, symbol: '✶' },
      { id: 's4', angle: (5 * Math.PI) / 6, distance: 170, symbol: '✦' },
    ],
    sequence: ['s1', 's2', 's3', 's4'],
  },
  entities: [],
};
