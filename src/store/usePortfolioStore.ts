import { create } from 'zustand';
import { TradeOrder, TradeSide, UserProfile } from '@data/types';
import { users } from '@data/users';

interface PortfolioState extends UserProfile {
  placeOrder: (params: { symbol: string; side: TradeSide; size: number; price: number; note?: string }) => void;
  toggleWatch: (symbol: string) => void;
}

const seed: UserProfile = users[0];

export const usePortfolioStore = create<PortfolioState>((set, get) => ({
  ...seed,
  placeOrder: ({ symbol, side, size, price, note }) => {
    const cost = size * price;
    set(state => {
      const holdings = [...state.holdings];
      const idx = holdings.findIndex(h => h.symbol === symbol);
      if (side === 'BUY') {
        if (idx >= 0) {
          const existing = holdings[idx];
          const totalCost = existing.shares * existing.avgCost + cost;
          const totalShares = existing.shares + size;
          holdings[idx] = { symbol, shares: totalShares, avgCost: totalCost / totalShares };
        } else {
          holdings.push({ symbol, shares: size, avgCost: price });
        }
      } else if (side === 'SELL' && idx >= 0) {
        const existing = holdings[idx];
        const remaining = existing.shares - size;
        holdings[idx] = { ...existing, shares: Math.max(0, remaining) };
      }

      const equityDelta = side === 'BUY' ? -cost : cost;
      const buyingPower = state.buyingPower + equityDelta;
      const equity = state.equity + equityDelta;

      const trade: TradeOrder = {
        id: `ord-${Date.now()}`,
        symbol,
        side,
        size,
        price,
        status: 'FILLED',
        note,
        fills: [{ id: `fill-${Date.now()}`, qty: size, price, timestamp: Date.now() }]
      };

      return {
        holdings: holdings.filter(h => h.shares > 0),
        buyingPower,
        equity,
        trades: [trade, ...state.trades],
        totalTrades: state.totalTrades + 1,
        dailyPnL: state.dailyPnL + (side === 'SELL' ? cost * 0.01 : -cost * 0.005)
      };
    });
  },
  toggleWatch: (symbol: string) => {
    const current = get().watchlist;
    const exists = current.some(w => w.symbol === symbol);
    const next = exists ? current.filter(w => w.symbol !== symbol) : [...current, { symbol }];
    set({ watchlist: next });
  }
}));
