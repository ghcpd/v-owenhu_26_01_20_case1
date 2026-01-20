import { create } from 'zustand';
import type { Stock, MarketTab } from '@/types';
import { initialStocks } from '@/data/stocks';

interface StockState {
  stocks: Stock[];
  watchlist: string[];
  activeTab: MarketTab;
  setActiveTab: (tab: MarketTab) => void;
  updateStockPrice: (symbol: string, newPrice: number) => void;
  updateAllPrices: () => void;
  addToWatchlist: (symbol: string) => void;
  removeFromWatchlist: (symbol: string) => void;
  isInWatchlist: (symbol: string) => boolean;
  getStock: (symbol: string) => Stock | undefined;
  getFilteredStocks: () => Stock[];
}

export const useStockStore = create<StockState>((set, get) => ({
  stocks: initialStocks,
  watchlist: ['AAPL', 'NVDA', 'TSLA', 'MSFT', 'GOOGL'],
  activeTab: 'all',
  
  setActiveTab: (tab: MarketTab) => set({ activeTab: tab }),
  
  updateStockPrice: (symbol: string, newPrice: number) => {
    set((state) => ({
      stocks: state.stocks.map((stock) => {
        if (stock.symbol === symbol) {
          const change = newPrice - stock.previousClose;
          const changePercent = (change / stock.previousClose) * 100;
          const newSparkline = [...stock.sparklineData.slice(1), newPrice];
          
          return {
            ...stock,
            price: newPrice,
            change,
            changePercent,
            sparklineData: newSparkline,
          };
        }
        return stock;
      }),
    }));
  },
  
  updateAllPrices: () => {
    set((state) => ({
      stocks: state.stocks.map((stock) => {
        // Random price movement: -0.5% to +0.5%
        const changeMultiplier = 1 + (Math.random() - 0.5) * 0.01;
        const newPrice = parseFloat((stock.price * changeMultiplier).toFixed(2));
        const change = newPrice - stock.previousClose;
        const changePercent = (change / stock.previousClose) * 100;
        const newSparkline = [...stock.sparklineData.slice(1), newPrice];
        
        return {
          ...stock,
          price: newPrice,
          change,
          changePercent,
          sparklineData: newSparkline,
        };
      }),
    }));
  },
  
  addToWatchlist: (symbol: string) => {
    set((state) => ({
      watchlist: state.watchlist.includes(symbol)
        ? state.watchlist
        : [...state.watchlist, symbol],
    }));
  },
  
  removeFromWatchlist: (symbol: string) => {
    set((state) => ({
      watchlist: state.watchlist.filter((s) => s !== symbol),
    }));
  },
  
  isInWatchlist: (symbol: string) => {
    return get().watchlist.includes(symbol);
  },
  
  getStock: (symbol: string) => {
    return get().stocks.find((s) => s.symbol === symbol);
  },
  
  getFilteredStocks: () => {
    const { stocks, watchlist, activeTab } = get();
    
    switch (activeTab) {
      case 'watchlist':
        return stocks.filter((s) => watchlist.includes(s.symbol));
      case 'gainers':
        return [...stocks]
          .filter((s) => s.changePercent > 0)
          .sort((a, b) => b.changePercent - a.changePercent);
      case 'losers':
        return [...stocks]
          .filter((s) => s.changePercent < 0)
          .sort((a, b) => a.changePercent - b.changePercent);
      default:
        return stocks;
    }
  },
}));
