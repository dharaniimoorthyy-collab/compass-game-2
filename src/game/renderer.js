import { THEME_COLORS } from './constants.js';

function drawSeaChartBackground(ctx, width, height) {
  const grad = ctx.createRadialGradient(width / 2, height / 2, 40, width / 2, height / 2, width * 0.65);
  grad.addColorStop(0, THEME_COLORS.navyMid);
  grad.addColorStop(1, THEME_COLORS.navyDeep);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Antique parchment sea chart grid lines
  ctx.save();
  ctx.strokeStyle = THEME_COLORS.parchmentLine;
  ctx.lineWidth = 1;
  const step = 48;
  for (let x = step; x < width; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = step; y < height; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
  ctx.restore();

  // Floating celestial dust particles
  ctx.save();
  for (let i = 0; i < 18; i += 1) {
    const px = ((i * 137.5) % width);
    const py = ((i * 93.7) % height);
    ctx.fillStyle = i % 3 === 0 ? 'rgba(242, 207, 102, 0.25)' : 'rgba(126, 249, 255, 0.22)';
    ctx.beginPath();
    ctx.arc(px, py, (i % 2) + 1, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawConstellationRoutes(ctx, cx, cy, stars, revealedStarIds) {
  if (!revealedStarIds || revealedStarIds.length < 2) return;

  ctx.save();
  ctx.strokeStyle = THEME_COLORS.cyanStar;
  ctx.shadowColor = THEME_COLORS.cyanGlow;
  ctx.shadowBlur = 10;
  ctx.lineWidth = 2;
  ctx.beginPath();

  revealedStarIds.forEach((id, index) => {
    const star = stars.find((s) => s.id === id);
    if (!star) return;
    const x = cx + Math.cos(star.angle) * star.distance;
    const y = cy + Math.sin(star.angle) * star.distance;
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });

  ctx.stroke();
  ctx.restore();
}

function drawCelestialSymbols(ctx, cx, cy, stars, targetStarId, elapsed) {
  stars.forEach((star, index) => {
    const x = cx + Math.cos(star.angle) * star.distance;
    const y = cy + Math.sin(star.angle) * star.distance;
    const pulse = 0.75 + 0.25 * Math.sin(elapsed * 2.4 + index);
    const isTarget = star.id === targetStarId && !star.revealed;

    if (isTarget) {
      ctx.save();
      ctx.strokeStyle = 'rgba(126, 249, 255, 0.28)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = THEME_COLORS.cyanStar;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(x, y, 16 + Math.sin(elapsed * 4) * 2.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Soft radial star halo for visibility
    ctx.save();
    const halo = ctx.createRadialGradient(x, y, 2, x, y, 16);
    halo.addColorStop(0, star.revealed ? 'rgba(126, 249, 255, 0.45)' : 'rgba(242, 207, 102, 0.35)');
    halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(x, y, 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = star.revealed ? THEME_COLORS.cyanStar : THEME_COLORS.goldBright;
    ctx.shadowColor = star.revealed ? THEME_COLORS.cyanGlow : 'rgba(242, 207, 102, 0.45)';
    ctx.shadowBlur = 14 * pulse;
    ctx.font = '20px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(star.symbol, x, y);
    ctx.restore();
  });
}

function drawStarWheelMask(ctx, cx, cy, radius, angle) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);

  ctx.strokeStyle = 'rgba(126, 249, 255, 0.32)';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([12, 8]);
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  // Notched apertures on the star-wheel
  ctx.setLineDash([]);
  for (let i = 0; i < 6; i += 1) {
    const a = (i * Math.PI) / 3;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * radius, Math.sin(a) * radius, 5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(126, 249, 255, 0.55)';
    ctx.fill();
  }
  ctx.restore();
}

function drawCompassPlanisphere(ctx, cx, cy, radius, compassAngle) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(compassAngle);

  // Outer brass ring
  ctx.strokeStyle = THEME_COLORS.goldPrimary;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  // Inner degree ring
  ctx.strokeStyle = THEME_COLORS.goldFaint;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(0, 0, radius - 14, 0, Math.PI * 2);
  ctx.stroke();

  // Degree ticks
  for (let i = 0; i < 36; i += 1) {
    const a = (i * Math.PI * 2) / 36;
    const inner = i % 3 === 0 ? radius - 12 : radius - 6;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
    ctx.lineTo(Math.cos(a) * radius, Math.sin(a) * radius);
    ctx.strokeStyle = i % 3 === 0 ? THEME_COLORS.goldBright : THEME_COLORS.goldFaint;
    ctx.stroke();
  }

  // Cardinal labels
  const cardinals = [
    { label: 'N', a: -Math.PI / 2 },
    { label: 'E', a: 0 },
    { label: 'S', a: Math.PI / 2 },
    { label: 'W', a: Math.PI },
  ];
  ctx.fillStyle = THEME_COLORS.goldBright;
  ctx.font = '600 13px Cinzel, Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  cardinals.forEach(({ label, a }) => {
    ctx.fillText(label, Math.cos(a) * (radius - 26), Math.sin(a) * (radius - 26));
  });

  ctx.restore();
}

function drawAzimuthNeedle(ctx, cx, cy, length, needleAngle, targetNeedleAngle) {
  ctx.save();
  ctx.translate(cx, cy);

  // Subtle motion trail arc when needle is rotating
  const delta = targetNeedleAngle - needleAngle;
  if (Math.abs(delta) > 0.01) {
    ctx.strokeStyle = 'rgba(126, 249, 255, 0.28)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, length * 0.72, needleAngle - Math.PI / 2, targetNeedleAngle - Math.PI / 2, delta < 0);
    ctx.stroke();
  }

  ctx.rotate(needleAngle);

  // North tip (cyan)
  ctx.beginPath();
  ctx.moveTo(0, -length);
  ctx.lineTo(7, 0);
  ctx.lineTo(-7, 0);
  ctx.closePath();
  ctx.fillStyle = THEME_COLORS.cyanStar;
  ctx.fill();

  // South tip (silver)
  ctx.beginPath();
  ctx.moveTo(0, length * 0.78);
  ctx.lineTo(6, 0);
  ctx.lineTo(-6, 0);
  ctx.closePath();
  ctx.fillStyle = THEME_COLORS.silverNeedle;
  ctx.fill();

  // Center pivot
  ctx.beginPath();
  ctx.arc(0, 0, 6, 0, Math.PI * 2);
  ctx.fillStyle = THEME_COLORS.goldBright;
  ctx.fill();

  ctx.restore();
}

function drawPortal(ctx, portal, elapsed) {
  const pulse = 1 + 0.08 * Math.sin(elapsed * 3);
  ctx.save();
  ctx.translate(portal.x, portal.y);

  const grad = ctx.createRadialGradient(0, 0, 4, 0, 0, portal.radius * pulse);
  grad.addColorStop(0, 'rgba(126, 249, 255, 0.85)');
  grad.addColorStop(0.55, 'rgba(92, 77, 255, 0.45)');
  grad.addColorStop(1, 'rgba(92, 77, 255, 0)');

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, portal.radius * pulse, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = portal.open ? THEME_COLORS.cyanStar : THEME_COLORS.portalIndigo;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(0, 0, portal.radius * 0.72, elapsed, elapsed + Math.PI * 1.4);
  ctx.stroke();

  ctx.restore();
}

function formatTime(seconds) {
  const total = Math.ceil(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function drawHudAndFeedback(ctx, width, height, state) {
  ctx.save();
  ctx.fillStyle = 'rgba(244, 238, 219, 0.92)';
  ctx.font = '600 13px Inter, system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(
    `SCORE: ${state.score}   COMBO: ${state.combo} (x${state.multiplier})   STARS: ${state.revealedStarIds.length}/${state.sequence.length}`,
    20,
    28
  );

  // Countdown timer with low-time warning
  const isLowTime = state.timeRemaining <= 15 && !state.levelEnded;
  const pulse = isLowTime ? 0.65 + 0.35 * Math.sin(state.elapsed * 8) : 1;
  ctx.textAlign = 'right';
  ctx.fillStyle = isLowTime
    ? `rgba(255, 107, 129, ${pulse})`
    : 'rgba(126, 249, 255, 0.95)';
  ctx.fillText(
    `${isLowTime ? 'LOW TIME ' : 'TIME: '}${formatTime(state.timeRemaining)}`,
    width - 20,
    28
  );

  if (state.paused) {
    ctx.textAlign = 'center';
    ctx.fillStyle = THEME_COLORS.goldBright;
    ctx.font = '700 16px Cinzel, Georgia, serif';
    ctx.fillText('PAUSED', width / 2, 28);
  }

  if (state.feedback.timer > 0 && state.feedback.message) {
    const isCorrect = state.feedback.type === 'correct';
    ctx.fillStyle = isCorrect ? 'rgba(126, 249, 255, 0.16)' : 'rgba(255, 99, 132, 0.18)';
    ctx.strokeStyle = isCorrect ? THEME_COLORS.cyanStar : '#ff6b81';
    ctx.lineWidth = 1.2;
    const boxW = 340;
    const boxH = 34;
    const boxX = (width - boxW) / 2;
    const boxY = height - 52;
    ctx.beginPath();
    ctx.roundRect(boxX, boxY, boxW, boxH, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isCorrect ? THEME_COLORS.cyanStar : '#ff8fa3';
    ctx.font = '600 13px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(state.feedback.message, width / 2, boxY + boxH / 2);
  }
  ctx.restore();
}

function drawDeclinationStorm(ctx, cx, cy, storm, elapsed) {
  if (!storm?.enabled || (!storm.active && !storm.warning)) return;

  const angle = storm.blockedAngle;
  const sx = cx + Math.cos(angle) * 165;
  const sy = cy + Math.sin(angle) * 165;
  const pulse = 1 + 0.1 * Math.sin(elapsed * 6);

  ctx.save();
  if (storm.warning && !storm.active) {
    ctx.strokeStyle = 'rgba(242, 207, 102, 0.75)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.arc(cx, cy, 165, angle - 0.28, angle + 0.28);
    ctx.stroke();

    ctx.fillStyle = '#f2cf66';
    ctx.font = '700 11px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('STORM INCOMING', sx, sy - 24);
    ctx.restore();
    return;
  }

  const grad = ctx.createRadialGradient(sx, sy, 6, sx, sy, 54 * pulse);
  grad.addColorStop(0, 'rgba(92, 77, 255, 0.78)');
  grad.addColorStop(0.6, 'rgba(56, 189, 248, 0.38)');
  grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(sx, sy, 54 * pulse, 0, Math.PI * 2);
  ctx.fill();

  // Swirling storm particles
  for (let i = 0; i < 6; i += 1) {
    const pa = elapsed * 3.2 + (i * Math.PI) / 3;
    const pr = 20 + (i % 3) * 10;
    ctx.fillStyle = i % 2 === 0 ? '#7ef9ff' : '#38bdf8';
    ctx.beginPath();
    ctx.arc(sx + Math.cos(pa) * pr, sy + Math.sin(pa) * pr, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Blue lightning-like celestial arc
  ctx.strokeStyle = '#7ef9ff';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(sx - 18, sy - 14);
  ctx.lineTo(sx - 4, sy - 2);
  ctx.lineTo(sx + 6, sy - 8);
  ctx.lineTo(sx + 18, sy + 12);
  ctx.stroke();

  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 1.8;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.arc(cx, cy, 165, angle - 0.28, angle + 0.28);
  ctx.stroke();

  ctx.fillStyle = '#bae6fd';
  ctx.font = '700 11px Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('STORM', sx, sy - 26);
  ctx.restore();
}

export function renderFrame(ctx, width, height, state) {
  const cx = width / 2;
  const cy = height / 2;
  const targetStarId = state.sequence[state.sequenceIndex] ?? null;

  drawSeaChartBackground(ctx, width, height);
  drawConstellationRoutes(ctx, cx, cy, state.stars, state.revealedStarIds);
  drawStarWheelMask(ctx, cx, cy, 175, state.starWheelAngle);
  if (state.dualWheel) {
    drawStarWheelMask(ctx, cx, cy, 208, state.outerStarWheelAngle);
  }
  if (state.tripleWheel) {
    drawStarWheelMask(ctx, cx, cy, 238, state.thirdStarWheelAngle);
  }
  drawDeclinationStorm(ctx, cx, cy, state.storm, state.elapsed);
  drawCelestialSymbols(ctx, cx, cy, state.stars, targetStarId, state.elapsed);
  drawCompassPlanisphere(ctx, cx, cy, 128, state.compassAngle);
  drawAzimuthNeedle(ctx, cx, cy, 98, state.needleAngle, state.targetNeedleAngle);
  drawPortal(ctx, state.portal, state.elapsed);
  drawHudAndFeedback(ctx, width, height, state);
}
