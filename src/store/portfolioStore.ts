import { create } from 'zustand';
import type { User, Holding, Trade, Order, FillDetail, TradeSide, OrderType } from '@/types';
import { getDefaultUser } from '@/data/users';

interface PortfolioState {
  user: User;
  isOrderModalOpen: boolean;
  selectedSymbol: string | null;
  selectedSide: TradeSide;
  pendingOrder: boolean;
  
  // Actions
  openOrderModal: (symbol: string, side: TradeSide) => void;
  closeOrderModal: () => void;
  setSelectedSide: (side: TradeSide) => void;
  
  // Trading actions (optimistic updates)
  executeOrder: (
    symbol: string,
    side: TradeSide,
    quantity: number,
    price: number,
    orderType: OrderType,
    limitPrice: number | null,
    notes: string
  ) => void;
  
  // Portfolio management
  updateHoldingPrice: (symbol: string, newPrice: number) => void;
  updateAllHoldingPrices: (prices: Record<string, number>) => void;
  
  // User management
  setUser: (user: User) => void;
  getHolding: (symbol: string) => Holding | undefined;
}

export const usePortfolioStore = create<PortfolioState>((set, get) => ({
  user: getDefaultUser(),
  isOrderModalOpen: false,
  selectedSymbol: null,
  selectedSide: 'BUY',
  pendingOrder: false,
  
  openOrderModal: (symbol: string, side: TradeSide) => {
    set({
      isOrderModalOpen: true,
      selectedSymbol: symbol,
      selectedSide: side,
    });
  },
  
  closeOrderModal: () => {
    set({
      isOrderModalOpen: false,
      selectedSymbol: null,
    });
  },
  
  setSelectedSide: (side: TradeSide) => {
    set({ selectedSide: side });
  },
  
  executeOrder: (
    symbol: string,
    side: TradeSide,
    quantity: number,
    price: number,
    orderType: OrderType,
    limitPrice: number | null,
    notes: string
  ) => {
    set({ pendingOrder: true });
    
    // Simulate network delay
    setTimeout(() => {
      set((state) => {
        const user = state.user;
        const orderValue = quantity * price;
        const fee = orderValue * 0.001;
        
        // Create fill detail
        const fill: FillDetail = {
          fillId: `FILL-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
          quantity,
          price,
          timestamp: new Date(),
          fee,
        };
        
        // Create order
        const order: Order = {
          orderId: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
          symbol,
          side,
          orderType,
          quantity,
          limitPrice,
          status: 'FILLED',
          filledQuantity: quantity,
          avgFillPrice: price,
          createdAt: new Date(),
          updatedAt: new Date(),
          fills: [fill],
          notes: notes || null,
        };
        
        // Create trade
        const trade: Trade = {
          tradeId: `TRD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
          order,
          pnl: null,
          pnlPercent: null,
        };
        
        // Update holdings
        let newHoldings = [...user.holdings];
        const existingHoldingIndex = newHoldings.findIndex((h) => h.symbol === symbol);
        
        if (side === 'BUY') {
          if (existingHoldingIndex >= 0) {
            // Update existing holding
            const existing = newHoldings[existingHoldingIndex];
            const totalCost = existing.avgCost * existing.quantity + price * quantity;
            const totalQuantity = existing.quantity + quantity;
            const newAvgCost = totalCost / totalQuantity;
            
            newHoldings[existingHoldingIndex] = {
              ...existing,
              quantity: totalQuantity,
              avgCost: newAvgCost,
              currentPrice: price,
              marketValue: totalQuantity * price,
              unrealizedPnl: (price - newAvgCost) * totalQuantity,
              unrealizedPnlPercent: ((price - newAvgCost) / newAvgCost) * 100,
            };
          } else {
            // Add new holding
            newHoldings.push({
              symbol,
              quantity,
              avgCost: price,
              currentPrice: price,
              marketValue: quantity * price,
              unrealizedPnl: 0,
              unrealizedPnlPercent: 0,
            });
          }
        } else {
          // SELL
          if (existingHoldingIndex >= 0) {
            const existing = newHoldings[existingHoldingIndex];
            const newQuantity = existing.quantity - quantity;
            
            if (newQuantity <= 0) {
              // Remove holding
              newHoldings = newHoldings.filter((_, i) => i !== existingHoldingIndex);
            } else {
              // Update holding
              newHoldings[existingHoldingIndex] = {
                ...existing,
                quantity: newQuantity,
                currentPrice: price,
                marketValue: newQuantity * price,
                unrealizedPnl: (price - existing.avgCost) * newQuantity,
                unrealizedPnlPercent: ((price - existing.avgCost) / existing.avgCost) * 100,
              };
            }
          }
        }
        
        // Update portfolio stats
        const totalEquityChange = side === 'BUY' ? -orderValue : orderValue;
        const newCashBalance = user.portfolio.cashBalance + totalEquityChange - fee;
        
        return {
          user: {
            ...user,
            holdings: newHoldings,
            tradeHistory: [trade, ...user.tradeHistory],
            portfolio: {
              ...user.portfolio,
              cashBalance: newCashBalance,
              buyingPower: newCashBalance * 2,
              totalTrades: user.portfolio.totalTrades + 1,
            },
          },
          pendingOrder: false,
          isOrderModalOpen: false,
          selectedSymbol: null,
        };
      });
    }, 300); // Simulated latency
  },
  
  updateHoldingPrice: (symbol: string, newPrice: number) => {
    set((state) => ({
      user: {
        ...state.user,
        holdings: state.user.holdings.map((h) => {
          if (h.symbol === symbol) {
            const unrealizedPnl = (newPrice - h.avgCost) * h.quantity;
            return {
              ...h,
              currentPrice: newPrice,
              marketValue: h.quantity * newPrice,
              unrealizedPnl,
              unrealizedPnlPercent: (unrealizedPnl / (h.avgCost * h.quantity)) * 100,
            };
          }
          return h;
        }),
      },
    }));
  },
  
  updateAllHoldingPrices: (prices: Record<string, number>) => {
    set((state) => {
      let totalEquity = state.user.portfolio.cashBalance;
      let dayPnl = 0;
      
      const newHoldings = state.user.holdings.map((h) => {
        const newPrice = prices[h.symbol] ?? h.currentPrice;
        const unrealizedPnl = (newPrice - h.avgCost) * h.quantity;
        const marketValue = h.quantity * newPrice;
        totalEquity += marketValue;
        dayPnl += (newPrice - h.currentPrice) * h.quantity;
        
        return {
          ...h,
          currentPrice: newPrice,
          marketValue,
          unrealizedPnl,
          unrealizedPnlPercent: (unrealizedPnl / (h.avgCost * h.quantity)) * 100,
        };
      });
      
      return {
        user: {
          ...state.user,
          holdings: newHoldings,
          portfolio: {
            ...state.user.portfolio,
            totalEquity,
            dayPnl,
            dayPnlPercent: (dayPnl / (totalEquity - dayPnl)) * 100,
          },
        },
      };
    });
  },
  
  setUser: (user: User) => {
    set({ user });
  },
  
  getHolding: (symbol: string) => {
    return get().user.holdings.find((h) => h.symbol === symbol);
  },
}));
