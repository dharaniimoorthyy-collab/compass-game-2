// Audio manager placeholder for future Web Audio API / sound effects integration.
class AudioManager {
  constructor() {
    this.muted = false;
    this.volume = 0.8;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
  }

  setVolume(volume) {
    this.volume = Math.max(0, Math.min(1, volume));
  }

  play(_soundId) {
    if (this.muted) return;
    // Audio playback will be implemented in a future phase.
  }
}

export const audioManager = new AudioManager();
