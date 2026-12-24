import { level01 } from './level01.js';
import { level02 } from './level02.js';
import { level03 } from './level03.js';

export const LEVELS = [level01, level02, level03];

export function getLevelById(id) {
  return LEVELS.find((level) => level.id === id) ?? null;
}
