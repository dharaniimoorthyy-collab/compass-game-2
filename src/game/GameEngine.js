import { createAnimationLoop } from '../animations/animationLoop.js';
import { audioManager } from '../audio/audioManager.js';
import { SOUND_IDS } from '../audio/soundIds.js';
import { CANVAS_CONFIG } from './constants.js';
import { attachPlanisphereControls } from './controls.js';
import { createInitialState } from './state.js';
import { renderFrame } from './renderer.js';

// Decoupled 2D Canvas game engine with reusable update and render loop.
export class GameEngine {
  constructor(canvas, level = null, onLevelComplete = null, onLevelFail = null) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.logicalWidth = CANVAS_CONFIG.width;
    this.logicalHeight = CANVAS_CONFIG.height;
    this.state = createInitialState(level);
    this.onLevelComplete = onLevelComplete;
    this.onLevelFail = onLevelFail;
    this.completionNotified = false;
    this.failNotified = false;
    this.loop = createAnimationLoop((dt) => this.tick(dt));
    this.detachControls = null;
    this.configureCanvasResolution();
  }

  configureCanvasResolution() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = this.logicalWidth * dpr;
    this.canvas.height = this.logicalHeight * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  setLevel(level) {
    const wasRunning = this.state.status === 'running';
    this.state = createInitialState(level);
    this.completionNotified = false;
    this.failNotified = false;
    if (wasRunning) {
      this.state.status = 'running';
    }
  }

  start() {
    this.state.status = 'running';
    if (!this.detachControls) {
      this.detachControls = attachPlanisphereControls(this.canvas, this);
    }
    this.loop.start();
  }

  stop() {
    this.state.status = 'idle';
    if (this.detachControls) {
      this.detachControls();
      this.detachControls = null;
    }
    this.loop.stop();
  }

  pause() {
    this.state.paused = true;
  }

  resume() {
    this.state.paused = false;
  }

  togglePause() {
    this.state.paused = !this.state.paused;
  }

  update(dt) {
    if (this.state.paused) return;

    this.state.elapsed += dt;
    const lerp = Math.min(1, dt * 12);
    this.state.needleAngle += (this.state.targetNeedleAngle - this.state.needleAngle) * lerp;
    this.state.starWheelAngle += (this.state.targetStarWheelAngle - this.state.starWheelAngle) * lerp;

    if (this.state.dualWheel) {
      this.state.outerStarWheelAngle -= dt * 0.22;
    }

    if (this.state.tripleWheel) {
      this.state.thirdStarWheelAngle += dt * 0.28;
    }

    if (this.state.storm.enabled && !this.state.levelEnded) {
      this.state.storm.timer += dt;
      const { interval, duration, warningLead, routes } = this.state.storm;
      const cycleIndex = Math.floor(this.state.storm.timer / interval);
      const cycle = this.state.storm.timer % interval;
      const activeStart = interval - duration;
      const warningStart = Math.max(0, activeStart - warningLead);

      this.state.storm.blockedAngle = routes[cycleIndex % routes.length];
      const wasActive = this.state.storm.active;
      this.state.storm.active = cycle >= activeStart;
      this.state.storm.warning = cycle >= warningStart && cycle < activeStart;
      if (!wasActive && this.state.storm.active) {
        audioManager.play(SOUND_IDS.STORM_ACTIVE);
      }
    }

    if (!this.state.levelEnded) {
      this.state.timeRemaining = Math.max(0, this.state.timeRemaining - dt);
      if (this.state.timeRemaining > 0 && this.state.timeRemaining <= 15) {
        audioManager.play(SOUND_IDS.LOW_TIME);
      }
      if (this.state.timeRemaining === 0) {
        this.state.levelEnded = true;
        this.state.feedback = {
          type: 'incorrect',
          message: 'Time Expired — Chart Incomplete',
          timer: 4.0,
        };
        audioManager.play(SOUND_IDS.GAME_OVER);
      }
    }

    if (this.state.feedback.timer > 0) {
      this.state.feedback.timer = Math.max(0, this.state.feedback.timer - dt);
    }

    if (
      this.state.portal.open &&
      this.state.levelEnded &&
      !this.completionNotified &&
      this.onLevelComplete
    ) {
      this.completionNotified = true;
      audioManager.play(SOUND_IDS.LEVEL_COMPLETE);
      this.onLevelComplete({
        levelId: this.state.levelId,
        score: this.state.score,
        combo: this.state.combo,
        multiplier: this.state.multiplier,
        timeRemaining: Math.ceil(this.state.timeRemaining),
        starsAligned: this.state.revealedStarIds.length,
        totalStars: this.state.sequence.length,
      });
    }

    if (
      this.state.levelEnded &&
      !this.state.portal.open &&
      !this.failNotified &&
      this.onLevelFail
    ) {
      this.failNotified = true;
      this.onLevelFail({
        levelId: this.state.levelId,
        score: this.state.score,
        starsAligned: this.state.revealedStarIds.length,
        totalStars: this.state.sequence.length,
      });
    }
  }

  render() {
    renderFrame(this.ctx, this.logicalWidth, this.logicalHeight, this.state);
  }

  tick(dt) {
    this.update(dt);
    this.render();
  }
}
