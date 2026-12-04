import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import { SettingsProvider, useSettings } from './context/SettingsContext';
import CoverPage from './pages/CoverPage';
import ReadPage from './pages/ReadPage';
import ClosingPage from './pages/ClosingPage';

function ThemedApp() {
  // Dipanggil di dalam provider agar tema & font ikut berlaku di semua halaman
  useSettings();
  return (
    <Routes>
      <Route path="/" element={<CoverPage />} />
      <Route path="/baca" element={<ReadPage />} />
      <Route path="/penutup" element={<ClosingPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <SettingsProvider>
      <BrowserRouter>
        <ThemedApp />
      </BrowserRouter>
    </SettingsProvider>
  );
}
