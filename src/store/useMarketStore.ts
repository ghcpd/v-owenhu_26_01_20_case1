import { create } from 'zustand';
import { stocks as seedStocks } from '@data/stocks';
import { Stock } from '@data/types';

type MarketState = {
  stocks: Stock[];
  watchlist: Set<string>;
  startStreaming: () => void;
  toggleWatch: (symbol: string) => void;
  updatePrice: (symbol: string, price: number, change24h: number) => void;
};

let streamingHandle: number | undefined;

const mutatePrice = (stock: Stock): Stock => {
  const drift = (Math.random() - 0.5) * stock.volatility * 2;
  const next = Math.max(0.5, stock.price + drift);
  const change = ((next - stock.price) / stock.price) * 100 + stock.change24h * 0.98;
  const history = [...stock.history.slice(1), { ...stock.history[stock.history.length - 1], t: Date.now(), open: stock.price, close: next, high: Math.max(stock.price, next), low: Math.min(stock.price, next) }];
  return { ...stock, price: Number(next.toFixed(2)), change24h: Number(change.toFixed(2)), history };
};

export const useMarketStore = create<MarketState>((set, get) => ({
  stocks: seedStocks,
  watchlist: new Set(['AAPL', 'MSFT', 'TSLA', 'NVDA']),
  startStreaming: () => {
    if (streamingHandle) return;
    streamingHandle = window.setInterval(() => {
      set(state => ({
        stocks: state.stocks.map(stock => (Math.random() > 0.6 ? mutatePrice(stock) : stock))
      }));
    }, 2200);
  },
  toggleWatch: (symbol: string) => {
    const next = new Set(get().watchlist);
    if (next.has(symbol)) next.delete(symbol);
    else next.add(symbol);
    set({ watchlist: next });
  },
  updatePrice: (symbol: string, price: number, change24h: number) => {
    set(state => ({
      stocks: state.stocks.map(stock =>
        stock.symbol === symbol ? { ...stock, price, change24h } : stock
      )
    }));
  }
}));
