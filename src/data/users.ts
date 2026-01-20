import type { User, Trade, Order, FillDetail, Holding, Watchlist, InvestorStatus, PortfolioStats } from '@/types';

function createFill(orderId: string, index: number, quantity: number, price: number): FillDetail {
  return {
    fillId: `${orderId}-fill-${index}`,
    quantity,
    price,
    timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
    fee: quantity * price * 0.001,
  };
}

function createOrder(
  symbol: string,
  side: 'BUY' | 'SELL',
  quantity: number,
  price: number,
  daysAgo: number
): Order {
  const orderId = `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  const fills: FillDetail[] = [];
  
  // Create 1-3 fills for the order
  const numFills = Math.floor(Math.random() * 3) + 1;
  let remainingQty = quantity;
  
  for (let i = 0; i < numFills; i++) {
    const fillQty = i === numFills - 1 ? remainingQty : Math.floor(remainingQty * (0.3 + Math.random() * 0.4));
    const fillPrice = price * (0.998 + Math.random() * 0.004);
    fills.push(createFill(orderId, i + 1, fillQty, fillPrice));
    remainingQty -= fillQty;
  }
  
  const avgFillPrice = fills.reduce((sum, f) => sum + f.price * f.quantity, 0) / quantity;
  
  return {
    orderId,
    symbol,
    side,
    orderType: Math.random() > 0.3 ? 'MARKET' : 'LIMIT',
    quantity,
    limitPrice: Math.random() > 0.3 ? null : price * (side === 'BUY' ? 0.99 : 1.01),
    status: 'FILLED',
    filledQuantity: quantity,
    avgFillPrice,
    createdAt: new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000 + 60000),
    fills,
    notes: null,
  };
}

function createTrade(symbol: string, side: 'BUY' | 'SELL', quantity: number, price: number, daysAgo: number): Trade {
  const order = createOrder(symbol, side, quantity, price, daysAgo);
  const currentPrice = price * (0.9 + Math.random() * 0.2);
  const pnl = side === 'BUY' ? (currentPrice - price) * quantity : (price - currentPrice) * quantity;
  
  return {
    tradeId: `TRD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
    order,
    pnl,
    pnlPercent: (pnl / (price * quantity)) * 100,
  };
}

function createPortfolioStats(
  totalEquity: number,
  dayPnlPercent: number,
  totalTrades: number,
  winRate: number
): PortfolioStats {
  const cashBalance = totalEquity * 0.15;
  const dayPnl = totalEquity * (dayPnlPercent / 100);
  
  return {
    totalEquity,
    cashBalance,
    buyingPower: cashBalance * 2,
    dayPnl,
    dayPnlPercent,
    totalPnl: totalEquity * 0.12,
    totalPnlPercent: 12,
    totalTrades,
    winRate,
    avgWin: totalEquity * 0.02,
    avgLoss: totalEquity * 0.015,
  };
}

function createHolding(symbol: string, quantity: number, avgCost: number, currentPrice: number): Holding {
  const marketValue = quantity * currentPrice;
  const unrealizedPnl = (currentPrice - avgCost) * quantity;
  
  return {
    symbol,
    quantity,
    avgCost,
    currentPrice,
    marketValue,
    unrealizedPnl,
    unrealizedPnlPercent: (unrealizedPnl / (avgCost * quantity)) * 100,
  };
}

function createWatchlist(id: string, name: string, symbols: string[]): Watchlist {
  return {
    id,
    name,
    items: symbols.map(symbol => ({
      symbol,
      addedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
      alertPrice: Math.random() > 0.5 ? null : Math.random() * 100 + 50,
    })),
  };
}

export const mockUsers: User[] = [
  {
    id: 'user-1',
    username: 'alex_trader',
    displayName: 'Alex Thompson',
    email: 'alex@stockpulse.io',
    avatarUrl: null,
    investorStatus: 'Day Trader' as InvestorStatus,
    joinedAt: new Date('2022-03-15'),
    portfolio: createPortfolioStats(125000, 2.35, 1847, 62),
    holdings: [
      createHolding('AAPL', 150, 165.20, 178.50),
      createHolding('NVDA', 45, 420.00, 495.20),
      createHolding('TSLA', 80, 235.50, 248.75),
      createHolding('MSFT', 60, 345.00, 378.25),
    ],
    watchlists: [
      createWatchlist('wl-1', 'Tech Giants', ['AAPL', 'MSFT', 'GOOGL', 'META', 'NVDA']),
      createWatchlist('wl-2', 'Energy Plays', ['XOM', 'CVX', 'NEE']),
    ],
    tradeHistory: [
      createTrade('AAPL', 'BUY', 50, 172.30, 2),
      createTrade('NVDA', 'BUY', 20, 485.50, 5),
      createTrade('TSLA', 'SELL', 30, 255.00, 7),
      createTrade('META', 'BUY', 40, 340.00, 10),
      createTrade('GOOGL', 'SELL', 25, 145.20, 12),
    ],
  },
  {
    id: 'user-2',
    username: 'sarah_invest',
    displayName: 'Sarah Mitchell',
    email: 'sarah@stockpulse.io',
    avatarUrl: null,
    investorStatus: 'Long-term Investor' as InvestorStatus,
    joinedAt: new Date('2020-08-22'),
    portfolio: createPortfolioStats(450000, 0.85, 324, 71),
    holdings: [
      createHolding('AAPL', 500, 125.00, 178.50),
      createHolding('MSFT', 300, 280.00, 378.25),
      createHolding('JNJ', 200, 145.00, 158.90),
      createHolding('V', 150, 220.00, 262.15),
      createHolding('JPM', 180, 140.00, 172.80),
    ],
    watchlists: [
      createWatchlist('wl-3', 'Dividend Kings', ['JNJ', 'PFE', 'JPM', 'BAC', 'XOM']),
    ],
    tradeHistory: [
      createTrade('AAPL', 'BUY', 100, 145.00, 45),
      createTrade('MSFT', 'BUY', 50, 310.00, 60),
      createTrade('JNJ', 'BUY', 80, 152.00, 90),
    ],
  },
  {
    id: 'user-3',
    username: 'mike_growth',
    displayName: 'Mike Chen',
    email: 'mike@stockpulse.io',
    avatarUrl: null,
    investorStatus: 'Growth Investor' as InvestorStatus,
    joinedAt: new Date('2021-11-05'),
    portfolio: createPortfolioStats(78000, -1.25, 512, 55),
    holdings: [
      createHolding('NVDA', 30, 380.00, 495.20),
      createHolding('TSLA', 50, 200.00, 248.75),
      createHolding('AMZN', 100, 140.00, 155.20),
      createHolding('META', 45, 290.00, 356.40),
    ],
    watchlists: [
      createWatchlist('wl-4', 'High Growth', ['NVDA', 'TSLA', 'AMZN', 'META', 'MRNA']),
    ],
    tradeHistory: [
      createTrade('NVDA', 'BUY', 15, 450.00, 8),
      createTrade('TSLA', 'BUY', 25, 220.00, 15),
      createTrade('AMZN', 'BUY', 50, 148.00, 20),
    ],
  },
  {
    id: 'user-4',
    username: 'emma_swing',
    displayName: 'Emma Rodriguez',
    email: 'emma@stockpulse.io',
    avatarUrl: null,
    investorStatus: 'Swing Trader' as InvestorStatus,
    joinedAt: new Date('2023-01-18'),
    portfolio: createPortfolioStats(52000, 3.45, 892, 58),
    holdings: [
      createHolding('XOM', 100, 98.50, 104.75),
      createHolding('CVX', 60, 148.00, 152.30),
      createHolding('BAC', 300, 31.00, 33.45),
    ],
    watchlists: [
      createWatchlist('wl-5', 'Momentum Plays', ['XOM', 'CVX', 'BAC', 'PFE', 'WMT']),
    ],
    tradeHistory: [
      createTrade('XOM', 'BUY', 50, 102.00, 3),
      createTrade('CVX', 'SELL', 30, 155.00, 5),
      createTrade('BAC', 'BUY', 150, 32.50, 6),
    ],
  },
  {
    id: 'user-5',
    username: 'david_value',
    displayName: 'David Park',
    email: 'david@stockpulse.io',
    avatarUrl: null,
    investorStatus: 'Value Investor' as InvestorStatus,
    joinedAt: new Date('2019-05-30'),
    portfolio: createPortfolioStats(890000, 0.45, 156, 78),
    holdings: [
      createHolding('JPM', 400, 120.00, 172.80),
      createHolding('WMT', 250, 140.00, 165.40),
      createHolding('UNH', 80, 450.00, 527.30),
      createHolding('PFE', 800, 35.00, 28.75),
      createHolding('BAC', 600, 28.00, 33.45),
    ],
    watchlists: [
      createWatchlist('wl-6', 'Undervalued', ['PFE', 'BAC', 'WMT', 'JNJ']),
      createWatchlist('wl-7', 'Blue Chips', ['JPM', 'UNH', 'V', 'AAPL', 'MSFT']),
    ],
    tradeHistory: [
      createTrade('JPM', 'BUY', 100, 135.00, 120),
      createTrade('WMT', 'BUY', 100, 148.00, 150),
      createTrade('UNH', 'BUY', 30, 480.00, 180),
    ],
  },
];

export function getUserByUsername(username: string): User | undefined {
  return mockUsers.find(u => u.username === username);
}

export function getDefaultUser(): User {
  return mockUsers[0];
}
