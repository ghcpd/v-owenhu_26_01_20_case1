import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from '@components/Navbar';
import { BottomNav } from '@components/BottomNav';
import { MarketDashboard } from '@features/market/MarketDashboard';
import { StockPage } from '@features/stock/StockPage';
import { SearchPage } from '@features/search/SearchPage';
import { PortfolioPage } from '@features/portfolio/PortfolioPage';

const BackToTop = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  if (!visible) return null;
  return (
    <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      ↑
    </button>
  );
};

export default function App() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Routes>
        <Route path="/" element={<MarketDashboard />} />
        <Route path="/stock/:symbol" element={<StockPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/portfolio/:username" element={<PortfolioPage />} />
      </Routes>
      <BackToTop />
      <BottomNav />
    </div>
  );
}
