import { SOUND_IDS } from './soundIds.js';

const AUDIO_STORAGE_KEY = 'compass_planisphere_audio_settings';

// Web Audio API sound manager with cooldown throttling to prevent excessive overlap.
class AudioManager {
  constructor() {
    this.muted = false;
    this.musicVolume = 0.6;
    this.sfxVolume = 0.8;
    this.ctx = null;
    this.masterGain = null;
    this.lastPlayedAt = new Map();
    this.loadSettings();
  }

  loadSettings() {
    try {
      const raw = localStorage.getItem(AUDIO_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (typeof parsed.muted === 'boolean') this.muted = parsed.muted;
      if (typeof parsed.musicVolume === 'number') this.musicVolume = parsed.musicVolume;
      if (typeof parsed.sfxVolume === 'number') this.sfxVolume = parsed.sfxVolume;
    } catch {
      // Ignore storage errors.
    }
  }

  saveSettings() {
    try {
      localStorage.setItem(
        AUDIO_STORAGE_KEY,
        JSON.stringify({
          muted: this.muted,
          musicVolume: this.musicVolume,
          sfxVolume: this.sfxVolume,
        })
      );
    } catch {
      // Ignore storage errors.
    }
  }

  getSettings() {
    return {
      muted: this.muted,
      musicVolume: this.musicVolume,
      sfxVolume: this.sfxVolume,
    };
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 1;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.muted ? 0 : 1, this.ctx.currentTime);
    }
    this.saveSettings();
  }

  toggleMute() {
    this.setMuted(!this.muted);
    return this.muted;
  }

  setMusicVolume(volume) {
    this.musicVolume = Math.max(0, Math.min(1, volume));
    this.saveSettings();
  }

  setSfxVolume(volume) {
    this.sfxVolume = Math.max(0, Math.min(1, volume));
    this.saveSettings();
  }

  canPlay(soundId, cooldownMs = 0) {
    if (this.muted) return false;
    const now = performance.now();
    const prev = this.lastPlayedAt.get(soundId) ?? 0;
    if (now - prev < cooldownMs) return false;
    this.lastPlayedAt.set(soundId, now);
    return true;
  }

  playTone(freq, duration, type = 'sine', gainValue = 0.18, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(gainValue, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  play(soundId) {
    switch (soundId) {
      case SOUND_IDS.COMPASS_ROTATE:
        if (!this.canPlay(soundId, 80)) return;
        this.playTone(520, 0.045, 'triangle', 0.06);
        break;
      case SOUND_IDS.STAR_CLICK:
        if (!this.canPlay(soundId, 60)) return;
        this.playTone(880, 0.06, 'sine', 0.1);
        break;
      case SOUND_IDS.ALIGN_CORRECT:
        if (!this.canPlay(soundId, 120)) return;
        this.playTone(523.25, 0.22, 'sine', 0.16, 0);
        this.playTone(659.25, 0.26, 'sine', 0.14, 0.07);
        break;
      case SOUND_IDS.COMBO_UP:
        if (!this.canPlay(soundId, 180)) return;
        this.playTone(783.99, 0.2, 'triangle', 0.14, 0.05);
        this.playTone(1046.5, 0.28, 'sine', 0.16, 0.13);
        break;
      case SOUND_IDS.ALIGN_INCORRECT:
        if (!this.canPlay(soundId, 160)) return;
        this.playTone(196, 0.18, 'sawtooth', 0.1, 0);
        this.playTone(164.81, 0.22, 'sawtooth', 0.09, 0.08);
        break;
      case SOUND_IDS.LOW_TIME:
        if (!this.canPlay(soundId, 1000)) return;
        this.playTone(660, 0.12, 'triangle', 0.11);
        break;
      case SOUND_IDS.STORM_ACTIVE:
        if (!this.canPlay(soundId, 2000)) return;
        this.playTone(110, 0.45, 'sawtooth', 0.08);
        break;
      case SOUND_IDS.PORTAL_OPEN:
        if (!this.canPlay(soundId, 400)) return;
        this.playTone(440, 0.35, 'sine', 0.14, 0);
        this.playTone(659.25, 0.4, 'sine', 0.14, 0.08);
        this.playTone(880, 0.5, 'sine', 0.16, 0.16);
        break;
      case SOUND_IDS.LEVEL_COMPLETE:
        if (!this.canPlay(soundId, 500)) return;
        this.playTone(523.25, 0.25, 'triangle', 0.16, 0);
        this.playTone(659.25, 0.25, 'triangle', 0.16, 0.12);
        this.playTone(783.99, 0.35, 'triangle', 0.18, 0.24);
        this.playTone(1046.5, 0.5, 'sine', 0.2, 0.36);
        break;
      case SOUND_IDS.GAME_OVER:
        if (!this.canPlay(soundId, 500)) return;
        this.playTone(392, 0.25, 'sine', 0.14, 0);
        this.playTone(329.63, 0.28, 'sine', 0.14, 0.16);
        this.playTone(261.63, 0.45, 'sine', 0.15, 0.32);
        break;
      default:
        break;
    }
  }
}

export const audioManager = new AudioManager();
