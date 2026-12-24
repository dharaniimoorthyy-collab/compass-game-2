import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Music, Volume2, VolumeX } from 'lucide-react';
import { audioManager } from '../../audio/audioManager.js';
import { SOUND_IDS } from '../../audio/soundIds.js';

export function SettingsPage() {
  const initial = audioManager.getSettings();
  const [muted, setMuted] = useState(initial.muted);
  const [musicVolume, setMusicVolume] = useState(initial.musicVolume);
  const [sfxVolume, setSfxVolume] = useState(initial.sfxVolume);

  const handleToggleMute = () => {
    const nextMuted = audioManager.toggleMute();
    setMuted(nextMuted);
  };

  const handleMusicChange = (e) => {
    const val = Number(e.target.value);
    setMusicVolume(val);
    audioManager.setMusicVolume(val);
  };

  const handleSfxChange = (e) => {
    const val = Number(e.target.value);
    setSfxVolume(val);
    audioManager.setSfxVolume(val);
  };

  return (
    <main className="page page--center celestial-backdrop">
      <section className="panel celestial-panel">
        <div className="panel__header">
          {muted ? <VolumeX size={22} /> : <Volume2 size={22} />}
          <h2>Sound Settings</h2>
        </div>
        <p className="panel__text">
          Adjust master sound, music, and sound effect levels. Changes apply immediately.
        </p>

        <div className="controls-box" style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
          <div className="controls-box__item" style={{ justifyContent: 'space-between' }}>
            <span><strong>Master Sound</strong></span>
            <button
              type="button"
              className={`btn ${muted ? 'btn--secondary' : 'btn--primary'}`}
              style={{ padding: '0.4rem 0.9rem' }}
              onClick={handleToggleMute}
            >
              {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
              <span>{muted ? 'Muted' : 'Enabled'}</span>
            </button>
          </div>

          <label className="controls-box__item" style={{ justifyContent: 'space-between' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <Music size={15} />
              <strong>Music Volume</strong>
            </span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={musicVolume}
              onChange={handleMusicChange}
            />
          </label>

          <label className="controls-box__item" style={{ justifyContent: 'space-between' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <Volume2 size={15} />
              <strong>SFX Volume</strong>
            </span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={sfxVolume}
              onChange={handleSfxChange}
            />
          </label>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => audioManager.play(SOUND_IDS.ALIGN_CORRECT)}
          >
            Test Chime
          </button>
          <Link to="/" className="btn btn--secondary">
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
