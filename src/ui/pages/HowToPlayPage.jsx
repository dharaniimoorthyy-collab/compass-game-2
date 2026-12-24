import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen } from 'lucide-react';

export function HowToPlayPage() {
  return (
    <main className="page page--center celestial-backdrop">
      <section className="panel celestial-panel">
        <div className="panel__header">
          <BookOpen size={22} />
          <h2>How to Play</h2>
        </div>
        <ul className="panel__list">
          <li>Align the silver compass needle with glowing cyan stars.</li>
          <li>Chart your course across antique parchment sea routes.</li>
          <li>Unlock mystical sky portals to advance to the next constellation.</li>
        </ul>
        <Link to="/" className="btn btn--secondary">
          <ArrowLeft size={16} />
          <span>Back to Menu</span>
        </Link>
      </section>
    </main>
  );
}
