import { createAnimationLoop } from '../animations/animationLoop.js';
import { createInitialState } from './state.js';
import { renderPlaceholder } from './renderer.js';

// Decoupled game engine shell ready for future gameplay phases.
export class GameEngine {
  constructor(canvas, level = null) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.state = createInitialState(level);
    this.loop = createAnimationLoop((dt) => this.tick(dt));
  }

  start() {
    this.state.status = 'running';
    this.loop.start();
  }

  stop() {
    this.state.status = 'idle';
    this.loop.stop();
  }

  tick(dt) {
    this.state.elapsed += dt;
    renderPlaceholder(this.ctx, this.canvas.width, this.canvas.height);
  }
}
