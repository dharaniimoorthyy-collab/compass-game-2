import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HomePage } from './ui/pages/HomePage.jsx';
import { PlayPage } from './ui/pages/PlayPage.jsx';
import { LevelsPage } from './ui/pages/LevelsPage.jsx';
import { HowToPlayPage } from './ui/pages/HowToPlayPage.jsx';
import { SettingsPage } from './ui/pages/SettingsPage.jsx';
import { CreditsPage } from './ui/pages/CreditsPage.jsx';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/play" element={<PlayPage />} />
        <Route path="/levels" element={<LevelsPage />} />
        <Route path="/how-to-play" element={<HowToPlayPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/credits" element={<CreditsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
