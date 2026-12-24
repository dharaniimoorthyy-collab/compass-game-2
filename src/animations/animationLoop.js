// Shared requestAnimationFrame loop utility.
export function createAnimationLoop(onFrame) {
  let rafId = null;
  let lastTime = 0;

  function tick(now) {
    const dt = lastTime ? (now - lastTime) / 1000 : 0;
    lastTime = now;
    onFrame(dt, now);
    rafId = requestAnimationFrame(tick);
  }

  return {
    start() {
      if (rafId !== null) return;
      lastTime = 0;
      rafId = requestAnimationFrame(tick);
    },
    stop() {
      if (rafId === null) return;
      cancelAnimationFrame(rafId);
      rafId = null;
      lastTime = 0;
    },
  };
}
