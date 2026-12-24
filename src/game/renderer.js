import { CANVAS_CONFIG } from './constants.js';

// Canvas renderer placeholder. Gameplay drawing will be added in future phases.
export function renderPlaceholder(ctx, width, height) {
  ctx.fillStyle = CANVAS_CONFIG.backgroundColor;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = 'rgba(212, 175, 55, 0.25)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(width / 2, height / 2, Math.min(width, height) * 0.34, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = 'rgba(240, 232, 208, 0.85)';
  ctx.font = '600 18px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('COMPASS PLANISPHERE (G1016)', width / 2, height / 2 - 12);

  ctx.fillStyle = 'rgba(180, 195, 220, 0.7)';
  ctx.font = '14px system-ui, -apple-system, sans-serif';
  ctx.fillText('Canvas ready — gameplay will be implemented in future phases.', width / 2, height / 2 + 16);
}
