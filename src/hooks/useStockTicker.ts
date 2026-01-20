import { useEffect } from 'react';
import { useStockStore } from '@/store/stockStore';
import { usePortfolioStore } from '@/store/portfolioStore';

/**
 * Custom hook that simulates real-time stock price updates
 * Uses setInterval to simulate WebSocket-like behavior
 * Updates both stock prices and portfolio holdings
 */
export const useStockTicker = (interval: number = 3000): void => {
  const { stocks, updateAllPrices } = useStockStore();
  const { updateAllHoldingPrices } = usePortfolioStore();

  useEffect(() => {
    // Update prices at regular intervals to simulate real-time data
    const tickerId = setInterval(() => {
      updateAllPrices();
      
      // Get updated prices and sync with portfolio
      const priceMap: Record<string, number> = {};
      stocks.forEach((stock) => {
        priceMap[stock.symbol] = stock.price;
      });
      updateAllHoldingPrices(priceMap);
    }, interval);

    return () => {
      clearInterval(tickerId);
    };
  }, [interval, updateAllPrices, updateAllHoldingPrices, stocks]);
};
