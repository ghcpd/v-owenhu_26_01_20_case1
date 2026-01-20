import { UserProfile } from './types';

export const users: UserProfile[] = [
  {
    username: 'arielle',
    name: 'Arielle Hayes',
    investorStatus: 'Day Trader',
    equity: 125000,
    buyingPower: 42000,
    dailyPnL: 1850,
    winRate: 0.62,
    totalTrades: 412,
    holdings: [
      { symbol: 'AAPL', shares: 120, avgCost: 165 },
      { symbol: 'TSLA', shares: 40, avgCost: 230 },
      { symbol: 'NVDA', shares: 25, avgCost: 740 }
    ],
    watchlist: [{ symbol: 'AMZN' }, { symbol: 'MSFT' }, { symbol: 'META' }],
    trades: [
      {
        id: 'ord-1',
        symbol: 'AAPL',
        side: 'BUY',
        size: 100,
        price: 170,
        status: 'FILLED',
        note: 'Dip buy near 20d EMA',
        fills: [
          { id: 'fill-1', qty: 60, price: 170.1, timestamp: Date.now() - 86400000 },
          { id: 'fill-2', qty: 40, price: 169.9, timestamp: Date.now() - 86300000 }
        ]
      },
      {
        id: 'ord-2',
        symbol: 'TSLA',
        side: 'SELL',
        size: 20,
        price: 255,
        status: 'PARTIAL',
        fills: [{ id: 'fill-3', qty: 10, price: 256, timestamp: Date.now() - 43200000 }]
      }
    ]
  },
  {
    username: 'marcus',
    name: 'Marcus Li',
    investorStatus: 'Long-term Investor',
    equity: 480000,
    buyingPower: 90000,
    dailyPnL: 2200,
    winRate: 0.7,
    totalTrades: 288,
    holdings: [
      { symbol: 'MSFT', shares: 260, avgCost: 310 },
      { symbol: 'GOOG', shares: 300, avgCost: 120 },
      { symbol: 'V', shares: 150, avgCost: 215 }
    ],
    watchlist: [{ symbol: 'UNH' }, { symbol: 'PFE' }],
    trades: [
      {
        id: 'ord-3',
        symbol: 'MSFT',
        side: 'BUY',
        size: 200,
        price: 320,
        status: 'FILLED',
        fills: [{ id: 'fill-4', qty: 200, price: 320.2, timestamp: Date.now() - 259200000 }]
      }
    ]
  },
  {
    username: 'sonia',
    name: 'Sonia Patel',
    investorStatus: 'Swing Trader',
    equity: 210000,
    buyingPower: 65000,
    dailyPnL: -450,
    winRate: 0.55,
    totalTrades: 350,
    holdings: [
      { symbol: 'AMZN', shares: 90, avgCost: 140 },
      { symbol: 'JPM', shares: 120, avgCost: 150 }
    ],
    watchlist: [{ symbol: 'TSLA' }, { symbol: 'NVDA' }],
    trades: [
      {
        id: 'ord-4',
        symbol: 'AMZN',
        side: 'BUY',
        size: 60,
        price: 150,
        status: 'OPEN',
        fills: []
      }
    ]
  },
  {
    username: 'diego',
    name: 'Diego Alvarez',
    investorStatus: 'Income Seeker',
    equity: 98000,
    buyingPower: 18000,
    dailyPnL: 320,
    winRate: 0.49,
    totalTrades: 190,
    holdings: [
      { symbol: 'PFE', shares: 500, avgCost: 28 },
      { symbol: 'CVX', shares: 80, avgCost: 140 }
    ],
    watchlist: [{ symbol: 'XOM' }, { symbol: 'V' }],
    trades: [
      {
        id: 'ord-5',
        symbol: 'CVX',
        side: 'BUY',
        size: 50,
        price: 145,
        status: 'FILLED',
        fills: [{ id: 'fill-5', qty: 50, price: 145.2, timestamp: Date.now() - 604800000 }]
      }
    ]
  },
  {
    username: 'leah',
    name: 'Leah Morgan',
    investorStatus: 'Options Strategist',
    equity: 165000,
    buyingPower: 55000,
    dailyPnL: 760,
    winRate: 0.58,
    totalTrades: 260,
    holdings: [
      { symbol: 'META', shares: 75, avgCost: 280 },
      { symbol: 'NVDA', shares: 30, avgCost: 680 }
    ],
    watchlist: [{ symbol: 'AAPL' }, { symbol: 'MSFT' }],
    trades: [
      {
        id: 'ord-6',
        symbol: 'META',
        side: 'SELL',
        size: 20,
        price: 350,
        status: 'FILLED',
        note: 'Trim after breakout',
        fills: [{ id: 'fill-6', qty: 20, price: 350.5, timestamp: Date.now() - 172800000 }]
      }
    ]
  }
];
