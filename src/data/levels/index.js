import { level01 } from './level01.js';

export const LEVELS = [level01];

export function getLevelById(id) {
  return LEVELS.find((level) => level.id === id) ?? null;
}
