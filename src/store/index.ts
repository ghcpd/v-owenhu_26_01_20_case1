import { create } from 'zustand';
import { Stock, Holding, QuickTradeState, TradeSide, OrderType } from '@/types';
import { mockStocks, stocksMap } from '@/data/stocks';
import { mockHoldings, mockWatchlists, currentUser } from '@/data/users';

interface StockStore {
  stocks: Stock[];
  watchlistSymbols: string[];
  updateStockPrice: (symbol: string, newPrice: number) => void;
  getStock: (symbol: string) => Stock | undefined;
  addToWatchlist: (symbol: string) => void;
  removeFromWatchlist: (symbol: string) => void;
  isInWatchlist: (symbol: string) => boolean;
}

export const useStockStore = create<StockStore>((set, get) => ({
  stocks: [...mockStocks],
  watchlistSymbols: mockWatchlists[0]?.symbols || [],
  
  updateStockPrice: (symbol: string, newPrice: number) => {
    set((state) => ({
      stocks: state.stocks.map((stock) => {
        if (stock.symbol === symbol) {
          const change24h = newPrice - stock.price;
          const changePercent24h = (change24h / stock.price) * 100;
          return {
            ...stock,
            price: newPrice,
            change24h,
            changePercent24h,
          };
        }
        return stock;
      }),
    }));
  },
  
  getStock: (symbol: string) => {
    return get().stocks.find(s => s.symbol === symbol);
  },
  
  addToWatchlist: (symbol: string) => {
    set((state) => ({
      watchlistSymbols: [...state.watchlistSymbols, symbol],
    }));
  },
  
  removeFromWatchlist: (symbol: string) => {
    set((state) => ({
      watchlistSymbols: state.watchlistSymbols.filter(s => s !== symbol),
    }));
  },
  
  isInWatchlist: (symbol: string) => {
    return get().watchlistSymbols.includes(symbol);
  },
}));

interface PortfolioStore {
  holdings: Holding[];
  buyingPower: number;
  totalEquity: number;
  dailyPL: number;
  dailyPLPercent: number;
  executeTrade: (symbol: string, side: TradeSide, quantity: number, price: number) => void;
  updateHoldingPrice: (symbol: string, newPrice: number) => void;
}

export const usePortfolioStore = create<PortfolioStore>((set, get) => ({
  holdings: [...mockHoldings],
  buyingPower: currentUser.buyingPower,
  totalEquity: currentUser.totalEquity,
  dailyPL: currentUser.dailyPL,
  dailyPLPercent: currentUser.dailyPLPercent,
  
  executeTrade: (symbol: string, side: TradeSide, quantity: number, price: number) => {
    const totalAmount = quantity * price;
    
    set((state) => {
      let newHoldings = [...state.holdings];
      let newBuyingPower = state.buyingPower;
      
      if (side === 'BUY') {
        newBuyingPower -= totalAmount;
        
        const existingHolding = newHoldings.find(h => h.symbol === symbol);
        if (existingHolding) {
          const newQuantity = existingHolding.quantity + quantity;
          const newTotalCost = existingHolding.totalCost + totalAmount;
          const newAveragePrice = newTotalCost / newQuantity;
          const newTotalValue = newQuantity * price;
          const newProfitLoss = newTotalValue - newTotalCost;
          const newProfitLossPercent = (newProfitLoss / newTotalCost) * 100;
          
          newHoldings = newHoldings.map(h =>
            h.symbol === symbol
              ? {
                  ...h,
                  quantity: newQuantity,
                  averagePrice: newAveragePrice,
                  currentPrice: price,
                  totalValue: newTotalValue,
                  totalCost: newTotalCost,
                  profitLoss: newProfitLoss,
                  profitLossPercent: newProfitLossPercent,
                }
              : h
          );
        } else {
          newHoldings.push({
            symbol,
            quantity,
            averagePrice: price,
            currentPrice: price,
            totalValue: totalAmount,
            totalCost: totalAmount,
            profitLoss: 0,
            profitLossPercent: 0,
          });
        }
      } else {
        newBuyingPower += totalAmount;
        
        newHoldings = newHoldings
          .map(h => {
            if (h.symbol === symbol) {
              const newQuantity = h.quantity - quantity;
              if (newQuantity <= 0) {
                return null;
              }
              const newTotalCost = h.averagePrice * newQuantity;
              const newTotalValue = newQuantity * price;
              const newProfitLoss = newTotalValue - newTotalCost;
              const newProfitLossPercent = (newProfitLoss / newTotalCost) * 100;
              
              return {
                ...h,
                quantity: newQuantity,
                currentPrice: price,
                totalValue: newTotalValue,
                totalCost: newTotalCost,
                profitLoss: newProfitLoss,
                profitLossPercent: newProfitLossPercent,
              };
            }
            return h;
          })
          .filter((h): h is Holding => h !== null);
      }
      
      const newTotalEquity = newHoldings.reduce((sum, h) => sum + h.totalValue, 0) + newBuyingPower;
      const totalPL = newHoldings.reduce((sum, h) => sum + h.profitLoss, 0);
      const totalCost = newHoldings.reduce((sum, h) => sum + h.totalCost, 0);
      const newDailyPLPercent = totalCost > 0 ? (totalPL / totalCost) * 100 : 0;
      
      return {
        holdings: newHoldings,
        buyingPower: newBuyingPower,
        totalEquity: newTotalEquity,
        dailyPL: totalPL,
        dailyPLPercent: newDailyPLPercent,
      };
    });
  },
  
  updateHoldingPrice: (symbol: string, newPrice: number) => {
    set((state) => ({
      holdings: state.holdings.map(h => {
        if (h.symbol === symbol) {
          const totalValue = h.quantity * newPrice;
          const profitLoss = totalValue - h.totalCost;
          const profitLossPercent = (profitLoss / h.totalCost) * 100;
          return {
            ...h,
            currentPrice: newPrice,
            totalValue,
            profitLoss,
            profitLossPercent,
          };
        }
        return h;
      }),
    }));
  },
}));

interface TradeModalStore {
  isOpen: boolean;
  tradeState: QuickTradeState;
  openTradeModal: (symbol: string, side?: TradeSide) => void;
  closeTradeModal: () => void;
  updateTradeState: (updates: Partial<QuickTradeState>) => void;
  resetTradeState: () => void;
}

const defaultTradeState: QuickTradeState = {
  symbol: '',
  side: null,
  quantity: 1,
  orderType: 'MARKET' as OrderType,
  limitPrice: undefined,
  notes: undefined,
};

export const useTradeModalStore = create<TradeModalStore>((set) => ({
  isOpen: false,
  tradeState: { ...defaultTradeState },
  
  openTradeModal: (symbol: string, side?: TradeSide) => {
    set({
      isOpen: true,
      tradeState: {
        ...defaultTradeState,
        symbol,
        side: side || null,
      },
    });
  },
  
  closeTradeModal: () => {
    set({ isOpen: false });
  },
  
  updateTradeState: (updates: Partial<QuickTradeState>) => {
    set((state) => ({
      tradeState: { ...state.tradeState, ...updates },
    }));
  },
  
  resetTradeState: () => {
    set({ tradeState: { ...defaultTradeState } });
  },
}));
