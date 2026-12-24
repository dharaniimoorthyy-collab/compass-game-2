import { Link } from 'react-router-dom';
import { ArrowLeft, Volume2 } from 'lucide-react';

export function SettingsPage() {
  return (
    <main className="page page--center celestial-backdrop">
      <section className="panel celestial-panel">
        <div className="panel__header">
          <Volume2 size={22} />
          <h2>Settings</h2>
        </div>
        <p className="panel__text">
          Audio, chart contrast, and celestial display preferences will be connected here in future phases.
        </p>
        <Link to="/" className="btn btn--secondary">
          <ArrowLeft size={16} />
          <span>Back to Home</span>
        </Link>
      </section>
    </main>
  );
}
