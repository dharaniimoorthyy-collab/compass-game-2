import { createAnimationLoop } from '../animations/animationLoop.js';
import { CANVAS_CONFIG } from './constants.js';
import { createInitialState } from './state.js';
import { renderFrame } from './renderer.js';

// Decoupled 2D Canvas game engine with reusable update and render loop.
export class GameEngine {
  constructor(canvas, level = null) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.logicalWidth = CANVAS_CONFIG.width;
    this.logicalHeight = CANVAS_CONFIG.height;
    this.state = createInitialState(level);
    this.loop = createAnimationLoop((dt) => this.tick(dt));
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
    if (wasRunning) {
      this.state.status = 'running';
    }
  }

  start() {
    this.state.status = 'running';
    this.loop.start();
  }

  stop() {
    this.state.status = 'idle';
    this.loop.stop();
  }

  update(dt) {
    this.state.elapsed += dt;
    this.state.starWheelAngle += dt * 0.14;
    this.state.compassAngle -= dt * 0.04;
    this.state.needleAngle = -0.45 + Math.sin(this.state.elapsed * 0.9) * 0.12;
  }

  render() {
    renderFrame(this.ctx, this.logicalWidth, this.logicalHeight, this.state);
  }

  tick(dt) {
    this.update(dt);
    this.render();
  }
}
