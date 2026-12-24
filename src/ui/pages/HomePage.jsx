import { Link } from 'react-router-dom';
import {
  Award,
  BookOpen,
  Map,
  Play,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { GAME_CODE, GAME_TITLE } from '../../game/constants.js';

const STARS = [
  { top: '10%', left: '14%', size: 3, duration: '3.6s', delay: '0s', gold: false },
  { top: '18%', left: '78%', size: 4, duration: '4.4s', delay: '0.7s', gold: true },
  { top: '29%', left: '24%', size: 2, duration: '3.1s', delay: '1.2s', gold: false },
  { top: '34%', left: '88%', size: 3, duration: '5.0s', delay: '0.3s', gold: false },
  { top: '52%', left: '10%', size: 4, duration: '4.8s', delay: '1.6s', gold: true },
  { top: '62%', left: '84%', size: 2, duration: '3.4s', delay: '0.9s', gold: false },
  { top: '76%', left: '19%', size: 3, duration: '4.2s', delay: '1.1s', gold: false },
  { top: '82%', left: '72%', size: 4, duration: '5.2s', delay: '0.4s', gold: true },
  { top: '90%', left: '46%', size: 2, duration: '3.8s', delay: '1.9s', gold: false },
];

export function HomePage() {
  return (
    <main className="page page--center celestial-backdrop">
      <div className="starfield" aria-hidden="true">
        {STARS.map((star, index) => (
          <span
            key={index}
            className={`starfield__star ${star.gold ? 'starfield__star--gold' : ''}`}
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              '--twinkle-duration': star.duration,
              '--twinkle-delay': star.delay,
            }}
          />
        ))}
      </div>

      <section className="hero celestial-panel">
        <div className="compass-emblem" aria-hidden="true">
          <svg className="compass-emblem__ring" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="44" fill="none" stroke="#d4af37" strokeWidth="1.2" strokeDasharray="3 4" />
            <circle cx="50" cy="50" r="34" fill="none" stroke="rgba(126, 249, 255, 0.45)" strokeWidth="1" />
            <path d="M50 4 L53 14 L50 11 L47 14 Z" fill="#f2cf66" />
            <path d="M50 96 L53 86 L50 89 L47 86 Z" fill="#d4af37" />
            <path d="M4 50 L14 47 L11 50 L14 53 Z" fill="#d4af37" />
            <path d="M96 50 L86 47 L89 50 L86 53 Z" fill="#d4af37" />
          </svg>
          <svg className="compass-emblem__needle" viewBox="0 0 60 60">
            <polygon points="30,6 35,30 30,26 25,30" fill="#7ef9ff" />
            <polygon points="30,54 35,30 30,34 25,30" fill="#dce6f5" />
            <circle cx="30" cy="30" r="3.5" fill="#f2cf66" />
          </svg>
        </div>

        <div>
          <span className="parchment-badge">
            <Sparkles size={13} />
            <span>CHART {GAME_CODE}</span>
          </span>
        </div>

        <h1 className="hero__title">{GAME_TITLE}</h1>
        <p className="hero__subtitle">Navigate the Stars. Unlock the Sky.</p>

        <nav className="menu-nav" aria-label="Main Menu">
          <Link to="/play" className="btn btn--primary menu-nav__btn menu-nav__btn--primary">
            <Play size={18} />
            <span>Play Game</span>
          </Link>
          <Link to="/levels" className="btn btn--secondary menu-nav__btn">
            <Map size={18} />
            <span>Level Selection</span>
          </Link>
          <Link to="/how-to-play" className="btn btn--secondary menu-nav__btn">
            <BookOpen size={18} />
            <span>How to Play</span>
          </Link>
          <Link to="/settings" className="btn btn--secondary menu-nav__btn">
            <Volume2 size={18} />
            <span>Sound Settings</span>
          </Link>
          <Link to="/credits" className="btn btn--secondary menu-nav__btn">
            <Award size={18} />
            <span>Credits</span>
          </Link>
        </nav>
      </section>
    </main>
  );
}
