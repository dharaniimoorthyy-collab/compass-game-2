import { LEVELS } from './index.js';

const STORAGE_KEY = 'compass_planisphere_completed_levels';

export function getCompletedLevelIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function isLevelUnlocked(levelId) {
  const index = LEVELS.findIndex((level) => level.id === levelId);
  if (index <= 0) return index === 0;
  const previousLevel = LEVELS[index - 1];
  return getCompletedLevelIds().includes(previousLevel.id);
}

export function completeLevel(levelId) {
  const completed = new Set(getCompletedLevelIds());
  completed.add(levelId);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...completed]));
  } catch {
    // Ignore storage errors in restricted environments.
  }
  return [...completed];
}
