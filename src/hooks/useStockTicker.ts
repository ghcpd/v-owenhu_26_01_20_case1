import { useEffect } from 'react';
import { useStockStore, usePortfolioStore } from '@/store';

// Hook to simulate real-time price updates
export function useStockTicker() {
  const updateStockPrice = useStockStore((state) => state.updateStockPrice);
  const stocks = useStockStore((state) => state.stocks);
  const updateHoldingPrice = usePortfolioStore((state) => state.updateHoldingPrice);

  useEffect(() => {
    const interval = setInterval(() => {
      // Update a random stock's price
      const randomStock = stocks[Math.floor(Math.random() * stocks.length)];
      if (randomStock) {
        const volatility = 0.002; // 0.2% max change per update
        const changePercent = (Math.random() - 0.5) * 2 * volatility;
        const newPrice = randomStock.price * (1 + changePercent);
        
        updateStockPrice(randomStock.symbol, newPrice);
        updateHoldingPrice(randomStock.symbol, newPrice);
      }
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, [stocks, updateStockPrice, updateHoldingPrice]);
}
