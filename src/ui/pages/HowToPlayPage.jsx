import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Keyboard, Mouse, Play } from 'lucide-react';
import { HowToPlayIllustration } from '../components/HowToPlayIllustration.jsx';

const TOPICS = [
  {
    id: 'compass',
    label: 'Compass Rotation',
    title: 'Compass Rotation',
    summary:
      'Turn the golden compass ring and silver needle to aim toward target bearings on the sea chart.',
    tip: 'Smooth, steady adjustments help you lock onto stars without overshooting.',
  },
  {
    id: 'alignment',
    label: 'Star-Wheel Alignment',
    title: 'Star-Wheel Alignment',
    summary:
      'Match the glowing cyan stars on the outer star-wheel with the golden chart markers.',
    tip: 'Watch for the cyan glow—it pulses brighter when your bearing is nearly aligned.',
  },
  {
    id: 'constellation',
    label: 'Constellation Revelation',
    summary:
      'Each aligned star connects to the next, revealing the hidden constellation across the night sky.',
    title: 'Constellation Revelation',
    tip: 'Complete the full pattern to stabilize the celestial chart.',
  },
  {
    id: 'portal',
    label: 'Portal Opening',
    title: 'Portal Opening',
    summary:
      'Once the constellation is revealed, the mystical sky portal opens to complete the level.',
    tip: 'Steer into the open portal before the timer runs out.',
  },
  {
    id: 'combo',
    label: 'Combo Chaining',
    title: 'Combo Chaining',
    summary:
      'Align consecutive stars quickly without missing to build a score multiplier.',
    tip: 'Higher combos award bonus points and faster portal resonance.',
  },
  {
    id: 'timer',
    label: 'Countdown Timer',
    title: 'Countdown Timer',
    summary:
      'Every chart has a countdown timer. Complete the constellation before time expires.',
    tip: 'Keep an eye on the top bar—combos help you finish with time to spare.',
  },
  {
    id: 'storm',
    label: 'Declination Storms',
    title: 'Declination Storms',
    summary:
      'Magnetic squalls in later levels can nudge your needle off course and obscure bearings.',
    tip: 'Counter-steer gently when storm gusts appear.',
  },
];

export function HowToPlayPage() {
  const [activeId, setActiveId] = useState(TOPICS[0].id);
  const activeTopic = TOPICS.find((t) => t.id === activeId) ?? TOPICS[0];

  return (
    <main className="page page--play celestial-backdrop">
      <header className="topbar">
        <Link to="/" className="btn btn--ghost">
          <ArrowLeft size={16} />
          <span>Back to Menu</span>
        </Link>
        <span className="topbar__title">
          <BookOpen size={16} style={{ verticalAlign: 'text-bottom', marginRight: '0.4rem' }} />
          HOW TO PLAY
        </span>
        <Link to="/play?level=level-01" className="btn btn--primary" style={{ padding: '0.45rem 0.9rem' }}>
          <Play size={14} />
          <span>Try Level 1</span>
        </Link>
      </header>

      <section className="guide-layout">
        <aside className="guide-tabs celestial-panel" aria-label="Gameplay Topics">
          {TOPICS.map((topic) => (
            <button
              key={topic.id}
              type="button"
              className={`guide-tab ${topic.id === activeId ? 'guide-tab--active' : ''}`}
              onClick={() => setActiveId(topic.id)}
            >
              {topic.label}
            </button>
          ))}
        </aside>

        <article className="guide-detail celestial-panel">
          <HowToPlayIllustration topic={activeTopic.id} />
          <h2 className="guide-detail__title">{activeTopic.title}</h2>
          <p className="guide-detail__summary">{activeTopic.summary}</p>
          <p className="guide-detail__tip">
            <strong>Navigator Tip:</strong> {activeTopic.tip}
          </p>

          <div className="controls-box">
            <div className="controls-box__item">
              <Keyboard size={18} />
              <span><strong>Keyboard:</strong> A / D or Left / Right Arrows to rotate, Space to lock</span>
            </div>
            <div className="controls-box__item">
              <Mouse size={18} />
              <span><strong>Mouse:</strong> Drag to rotate compass, Click to lock alignment</span>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}
