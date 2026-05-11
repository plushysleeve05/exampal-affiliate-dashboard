import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import CalculatorPage from './pages/CalculatorPage';
import LinkGeneratorPage from './pages/LinkGeneratorPage';
import WithdrawPage from './pages/WithdrawPage';
import HistoryPage from './pages/HistoryPage';
import SettingsPage from './pages/SettingsPage';
import HelpPage from './pages/HelpPage';

function App() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  return (
    <div className={`app-layout ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      <div className={`app-overlay ${isMobileMenuOpen ? 'visible' : ''}`} onClick={() => setIsMobileMenuOpen(false)} />
      <Sidebar isCollapsed={isCollapsed} isMobileOpen={isMobileMenuOpen} toggleCollapse={() => setIsCollapsed(!isCollapsed)} />
      <div className="main-content">
        <Header theme={theme} toggleTheme={toggleTheme} toggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
        <main className="page-content">
          <Routes>
            <Route path="/"           element={<Dashboard />} />
            <Route path="/calculator" element={<CalculatorPage />} />
            <Route path="/link"       element={<LinkGeneratorPage />} />
            <Route path="/withdraw"   element={<WithdrawPage />} />
            <Route path="/history"    element={<HistoryPage />} />
            <Route path="/settings"   element={<SettingsPage />} />
            <Route path="/help"       element={<HelpPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
