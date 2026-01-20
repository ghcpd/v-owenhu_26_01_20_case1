import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Layout } from '@/components/layout/Layout';
import { MarketDashboard } from '@/pages/MarketDashboard';
import { StockAnalysis } from '@/pages/StockAnalysis';
import { SearchPage } from '@/pages/SearchPage';
import { Portfolio } from '@/pages/Portfolio';

const App: React.FC = () => {
  return (
    <TooltipProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<MarketDashboard />} />
          <Route path="/stock/:symbol" element={<StockAnalysis />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/portfolio/:username" element={<Portfolio />} />
        </Route>
      </Routes>
    </TooltipProvider>
  );
};

export default App;
