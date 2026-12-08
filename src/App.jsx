import React, { useEffect, useRef, useState } from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Toast from './components/Toast';
import AnalyzerPage from './pages/AnalyzerPage';
import PasswordGeneratorPage from './pages/PasswordGeneratorPage';
import PassphraseGeneratorPage from './pages/PassphraseGeneratorPage';
import TipsPage from './pages/TipsPage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';

/**
 * Mendeteksi preferensi tema sistem pengguna saat inisialisasi.
 * Tidak membaca atau menulis localStorage demi kepatuhan privasi.
 */
function getInitialTheme() {
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [toastMessage, setToastMessage] = useState('');
  const [sharedPassword, setSharedPassword] = useState('');
  const [sessionHistory, setSessionHistory] = useState([]);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2200);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const addHistoryEntry = (entry) => {
    setSessionHistory((prev) => [entry, ...prev].slice(0, 10));
  };

  const clearHistory = () => {
    setSessionHistory([]);
  };

  return (
    <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <div className="app-shell">
        <a href="#main-content" className="skip-link">
          Lewati ke konten utama
        </a>
        <Header theme={theme} onToggleTheme={toggleTheme} />
        <main id="main-content" className="container main-content" tabIndex={-1}>
          <Routes>
            <Route
              path="/"
              element={
                <AnalyzerPage
                  initialPassword={sharedPassword}
                  onConsumeInitial={() => setSharedPassword('')}
                  history={sessionHistory}
                  onSaveHistory={addHistoryEntry}
                  onClearHistory={clearHistory}
                  onNotify={showToast}
                />
              }
            />
            <Route
              path="/password"
              element={
                <PasswordGeneratorPage
                  onAnalyzePassword={(pw) => setSharedPassword(pw)}
                  onNotify={showToast}
                />
              }
            />
            <Route
              path="/passphrase"
              element={
                <PassphraseGeneratorPage
                  onAnalyzePassword={(pw) => setSharedPassword(pw)}
                  onNotify={showToast}
                />
              }
            />
            <Route path="/tips" element={<TipsPage />} />
            <Route path="/tentang" element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <Toast message={toastMessage} />
      </div>
    </HashRouter>
  );
}
