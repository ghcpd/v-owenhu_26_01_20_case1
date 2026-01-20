import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { TradeModal } from '@/components/TradeModal';
import { MarketDashboard } from '@/pages/MarketDashboard';
import { StockAnalysis } from '@/pages/StockAnalysis';
import { SearchPage } from '@/pages/SearchPage';
import { PortfolioPage } from '@/pages/PortfolioPage';
import { useStockTicker } from '@/hooks/useStockTicker';

function App() {
  // Initialize real-time price updates
  useStockTicker();

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<MarketDashboard />} />
            <Route path="/stock/:symbol" element={<StockAnalysis />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/portfolio/:username" element={<PortfolioPage />} />
          </Routes>
        </main>
        <TradeModal />
      </div>
    </BrowserRouter>
  );
}

export default App;
