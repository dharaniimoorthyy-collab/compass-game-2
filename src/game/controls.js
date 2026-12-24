import { CANVAS_CONFIG } from './constants.js';
import { audioManager } from '../audio/audioManager.js';
import { SOUND_IDS } from '../audio/soundIds.js';

export function normalizeAngle(angle) {
  let a = angle;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

export function snapAngle(angle, step) {
  return Math.round(angle / step) * step;
}

export function checkAlignment(state) {
  if (state.paused || state.levelEnded || state.portal.open) return;

  const targetStarId = state.sequence[state.sequenceIndex];
  const targetStar = state.stars.find((s) => s.id === targetStarId);
  if (!targetStar) return;

  // Needle points along (needleAngle - Math.PI / 2) in canvas coordinates
  const needleBearing = normalizeAngle(state.targetNeedleAngle - Math.PI / 2);

  if (state.storm?.active) {
    const stormDiff = Math.abs(normalizeAngle(needleBearing - state.storm.blockedAngle));
    if (stormDiff <= 0.3) {
      state.combo = 0;
      state.multiplier = 1;
      state.feedback = {
        type: 'incorrect',
        message: 'Route Blocked by Declination Storm!',
        timer: 1.5,
      };
      audioManager.play(SOUND_IDS.ALIGN_INCORRECT);
      return;
    }
  }

  const diff = Math.abs(normalizeAngle(needleBearing - targetStar.angle));

  if (diff <= state.tolerance) {
    targetStar.revealed = true;
    state.revealedStarIds.push(targetStar.id);
    state.combo += 1;
    state.multiplier = 1 + Math.floor(state.combo / 2);
    state.score += 100 * state.multiplier;
    state.sequenceIndex += 1;

    const bonusSeconds = state.combo >= 2 ? 3 : 0;
    if (bonusSeconds > 0) {
      state.timeRemaining += bonusSeconds;
    }

    if (state.sequenceIndex >= state.sequence.length) {
      state.portal.open = true;
      state.levelEnded = true;
      state.feedback = {
        type: 'correct',
        message: 'Constellation Complete — Sky Portal Activated!',
        timer: 3.0,
      };
      audioManager.play(SOUND_IDS.PORTAL_OPEN);
    } else {
      const bonusText = bonusSeconds > 0 ? ` (+${bonusSeconds}s)` : '';
      state.feedback = {
        type: 'correct',
        message: `Aligned! x${state.multiplier} Multiplier${bonusText}`,
        timer: 1.6,
      };
      audioManager.play(SOUND_IDS.ALIGN_CORRECT);
      if (state.combo >= 2) {
        audioManager.play(SOUND_IDS.COMBO_UP);
      }
    }
  } else {
    state.combo = 0;
    state.multiplier = 1;
    state.feedback = {
      type: 'incorrect',
      message: 'Incorrect Bearing — Combo Reset!',
      timer: 1.4,
    };
    audioManager.play(SOUND_IDS.ALIGN_INCORRECT);
  }
}

export function attachPlanisphereControls(canvas, engine) {
  let isDragging = false;

  function getCanvasPoint(event) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = CANVAS_CONFIG.width / rect.width;
    const scaleY = CANVAS_CONFIG.height / rect.height;
    return {
      x: (event.clientX - rect.left) * scaleX,
      y: (event.clientY - rect.top) * scaleY,
    };
  }

  function updateAngleFromPointer(point, shouldSnap = false) {
    const cx = CANVAS_CONFIG.width / 2;
    const cy = CANVAS_CONFIG.height / 2;
    const rawAngle = Math.atan2(point.y - cy, point.x - cx) + Math.PI / 2;
    const finalAngle = shouldSnap
      ? snapAngle(rawAngle, engine.state.snapStep)
      : rawAngle;

    engine.state.targetNeedleAngle = finalAngle;
    engine.state.targetStarWheelAngle = finalAngle * 0.5;
    audioManager.play(SOUND_IDS.COMPASS_ROTATE);
  }

  function onPointerDown(event) {
    const point = getCanvasPoint(event);
    const cx = CANVAS_CONFIG.width / 2;
    const cy = CANVAS_CONFIG.height / 2;
    const dist = Math.hypot(point.x - cx, point.y - cy);

    // Clicking the center pivot locks/checks alignment
    if (dist <= 32) {
      checkAlignment(engine.state);
      return;
    }

    isDragging = true;
    updateAngleFromPointer(point, false);
  }

  function onPointerMove(event) {
    if (!isDragging) return;
    updateAngleFromPointer(getCanvasPoint(event), false);
  }

  function onPointerUp(event) {
    if (!isDragging) return;
    isDragging = false;
    updateAngleFromPointer(getCanvasPoint(event), true);
  }

  function onKeyDown(event) {
    const step = engine.state.snapStep;
    if (event.key === 'ArrowLeft' || event.key === 'a' || event.key === 'A') {
      event.preventDefault();
      engine.state.targetNeedleAngle = snapAngle(engine.state.targetNeedleAngle - step, step);
      engine.state.targetStarWheelAngle = engine.state.targetNeedleAngle * 0.5;
    } else if (event.key === 'ArrowRight' || event.key === 'd' || event.key === 'D') {
      event.preventDefault();
      engine.state.targetNeedleAngle = snapAngle(engine.state.targetNeedleAngle + step, step);
      engine.state.targetStarWheelAngle = engine.state.targetNeedleAngle * 0.5;
    } else if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      checkAlignment(engine.state);
    }
  }

  canvas.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('keydown', onKeyDown);

  return () => {
    canvas.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('keydown', onKeyDown);
  };
}
