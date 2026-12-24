// Initial game state factory. Expand with gameplay fields in future phases.
export function createInitialState(level = null) {
  return {
    status: 'idle',
    levelId: level?.id ?? null,
    elapsed: 0,
  };
}
