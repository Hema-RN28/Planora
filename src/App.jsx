import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import FloatingChat from './components/FloatingChat.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import MentorPage from './pages/MentorPage.jsx';
import AnalyticsPage from './pages/AnalyticsPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import FeaturesPage from './pages/FeaturesPage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';
import HelpPage from './pages/HelpPage.jsx';

function App() {
  const location = useLocation();
  const [theme, setTheme] = useState(() => localStorage.getItem('planora_theme') || 'dark');

  useEffect(() => {
    localStorage.setItem('planora_theme', theme);
  }, [theme]);

  const isLight = theme === 'light';

  return (
    <div className={`${isLight ? 'theme-light bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.15),_transparent_26%),radial-gradient(circle_at_bottom_right,_rgba(20,184,166,0.14),_transparent_30%),linear-gradient(180deg,_#fbfaff,_#eef6ff)] text-slate-950' : 'bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.18),_transparent_26%),radial-gradient(circle_at_bottom_right,_rgba(236,72,153,0.16),_transparent_30%),linear-gradient(180deg,_#090b17,_#11182f)] text-slate-100'} min-h-screen transition-colors duration-500`}>
      <Navbar theme={theme} onToggleTheme={() => setTheme((value) => (value === 'dark' ? 'light' : 'dark'))} />
      <main className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle,_rgba(99,102,241,0.16),_transparent_65%)] blur-3xl" />
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 24, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.99 }}
            transition={{ duration: 0.42, ease: 'easeOut' }}
            className="relative mx-auto max-w-7xl px-6 pb-24 pt-8 sm:px-8"
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/mentor" element={<MentorPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/features" element={<FeaturesPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/help" element={<HelpPage />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <FloatingChat />
      <Footer />
    </div>
  );
}

export default App;
