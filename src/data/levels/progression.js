import { LEVELS } from './index.js';

const STORAGE_KEY = 'compass_planisphere_save_v1';

function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      completedLevels: Array.isArray(parsed.completedLevels) ? parsed.completedLevels : [],
      bestScores: parsed.bestScores && typeof parsed.bestScores === 'object' ? parsed.bestScores : {},
      starRatings: parsed.starRatings && typeof parsed.starRatings === 'object' ? parsed.starRatings : {},
    };
  } catch {
    return { completedLevels: [], bestScores: {}, starRatings: {} };
  }
}

function writeSave(save) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
  } catch {
    // Ignore storage errors in restricted environments.
  }
}

export function getCompletedLevelIds() {
  return loadSave().completedLevels;
}

export function isLevelUnlocked(levelId) {
  const index = LEVELS.findIndex((level) => level.id === levelId);
  if (index <= 0) return index === 0;
  const previousLevel = LEVELS[index - 1];
  return getCompletedLevelIds().includes(previousLevel.id);
}

export function completeLevel(levelId, score = 0, stars = 1) {
  const save = loadSave();
  if (!save.completedLevels.includes(levelId)) {
    save.completedLevels.push(levelId);
  }
  save.bestScores[levelId] = Math.max(save.bestScores[levelId] ?? 0, score);
  save.starRatings[levelId] = Math.max(save.starRatings[levelId] ?? 0, stars);
  writeSave(save);
  return save;
}

export function getTotalProgress() {
  const save = loadSave();
  const totalScore = Object.values(save.bestScores).reduce((sum, val) => sum + val, 0);
  const totalStars = Object.values(save.starRatings).reduce((sum, val) => sum + val, 0);
  return {
    totalScore,
    totalStars,
    maxStars: LEVELS.length * 3,
    allCompleted: LEVELS.every((l) => save.completedLevels.includes(l.id)),
  };
}

export function resetProgress() {
  writeSave({ completedLevels: [], bestScores: {}, starRatings: {} });
}
