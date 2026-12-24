export const level03 = {
  id: 'level-03',
  number: 3,
  name: 'The Storm of Declination',
  difficulty: 'Astronomer',
  illustration: 'storm',
  chartTheme: 'storm',
  dualWheel: true,
  tripleWheel: true,
  storms: true,
  stormConfig: {
    interval: 9,
    duration: 4,
    blockedAngle: -Math.PI / 2,
    routes: [-Math.PI / 2, -Math.PI / 12, Math.PI / 3, (2 * Math.PI) / 3],
  },
  description:
    'Brave magnetic squalls and unstable sky portals to master the final planisphere.',
  puzzle: {
    timerSeconds: 60,
    tolerance: 0.18,
    stars: [
      { id: 's1', angle: -Math.PI / 2, distance: 175, symbol: '✦' },
      { id: 's2', angle: -Math.PI / 12, distance: 160, symbol: '✧' },
      { id: 's3', angle: Math.PI / 3, distance: 190, symbol: '✶' },
      { id: 's4', angle: (2 * Math.PI) / 3, distance: 165, symbol: '✦' },
      { id: 's5', angle: Math.PI, distance: 185, symbol: '✧' },
      { id: 's6', angle: (-2 * Math.PI) / 3, distance: 155, symbol: '✷' },
      { id: 's7', angle: -Math.PI / 4, distance: 195, symbol: '✶' },
    ],
    sequence: ['s1', 's4', 's2', 's5', 's3', 's6', 's7'],
  },
  entities: [],
};
