import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HomePage } from './ui/pages/HomePage.jsx';
import { PlayPage } from './ui/pages/PlayPage.jsx';
import { SettingsPage } from './ui/pages/SettingsPage.jsx';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/play" element={<PlayPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
