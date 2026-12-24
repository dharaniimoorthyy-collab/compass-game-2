import { Link } from 'react-router-dom';
import { ArrowLeft, Award } from 'lucide-react';
import { GAME_CODE, GAME_TITLE } from '../../game/constants.js';

export function CreditsPage() {
  return (
    <main className="page page--center celestial-backdrop">
      <section className="panel celestial-panel">
        <div className="panel__header">
          <Award size={22} />
          <h2>Credits</h2>
        </div>
        <p className="panel__text">
          {GAME_TITLE} ({GAME_CODE}) — Built with React, Vite, HTML5 Canvas, React Router, and Lucide React.
        </p>
        <Link to="/" className="btn btn--secondary">
          <ArrowLeft size={16} />
          <span>Back to Menu</span>
        </Link>
      </section>
    </main>
  );
}
