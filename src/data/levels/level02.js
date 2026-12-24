export const level02 = {
  id: 'level-02',
  number: 2,
  name: 'The Celestial Crossroads',
  difficulty: 'Navigator',
  illustration: 'crossroads',
  chartTheme: 'ocean',
  dualWheel: true,
  storms: true,
  stormConfig: {
    interval: 12,
    duration: 4.5,
    blockedAngle: -Math.PI / 4,
  },
  description:
    'Intersect twin starlanes where shifting constellations test your bearing and timing.',
  puzzle: {
    timerSeconds: 75,
    tolerance: 0.22,
    stars: [
      { id: 's1', angle: (-3 * Math.PI) / 4, distance: 165, symbol: '✦' },
      { id: 's2', angle: -Math.PI / 4, distance: 185, symbol: '✧' },
      { id: 's3', angle: Math.PI / 4, distance: 165, symbol: '✶' },
      { id: 's4', angle: (3 * Math.PI) / 4, distance: 185, symbol: '✦' },
      { id: 's5', angle: 0, distance: 150, symbol: '✷' },
    ],
    sequence: ['s1', 's3', 's2', 's4', 's5'],
  },
  entities: [],
};
