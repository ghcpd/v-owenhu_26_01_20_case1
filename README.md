# 📈 StockPulse Terminal

A high-performance financial technology platform designed for retail traders and investors. This application provides real-time market data visualization, stock analysis, seamless trade execution simulation, and portfolio tracking across global markets (NASDAQ, NYSE).

![StockPulse Terminal](https://img.shields.io/badge/React-18-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-strict-blue) ![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-06B6D4) ![Vite](https://img.shields.io/badge/Vite-5.0-646CFF)

## 🚀 Quick Start

### Prerequisites

- **Node.js 18+** - [Download here](https://nodejs.org/)
- **pnpm** - Install via `npm install -g pnpm`

### Running the Application

**Windows:**
```batch
start.bat
```

**Manual:**
```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The application will open automatically at **http://localhost:5173**

## ✨ Features

### 1. Market Dashboard (/)
- Dynamic market feed with tabs: All Markets, Watchlist, Top Gainers, Top Losers
- Real-time stock ticker display with color-coded percentage changes
- Mini sparkline charts for quick trend visualization
- Infinite scrolling stock list
- Market sentiment overview and statistics

### 2. Stock Analysis Page (/stock/:symbol)
- Detailed stock header with ticker, company name, and sector tags
- Interactive candlestick chart with historical price data
- News feed sortable by "Latest" or "Impact"
- Key statistics sidebar (Market Cap, P/E, Volume, etc.)
- Quick-trade buttons with floating order bar (mobile)

### 3. Search Page (/search?q=ticker)
- Real-time search with instant suggestions
- Multiple filters: Sectors, Industry, Exchange, Price Range, Market Cap
- Sorting options: Price, Change %, Volatility, Market Cap
- Highlighted matching text in search results

### 4. Portfolio Page (/portfolio/:username)
- Profile header with total equity and daily P&L
- Account statistics: Buying power, Total trades, Win rate
- Content tabs: Holdings, Trade History, Watchlists, Analytics
- Nested trade history with fill details

### 5. Global Features
- **Sticky Ticker Tape**: Live scrolling stock prices in the navbar
- **Quick-Trade Modal**: Buy/Sell with market/limit orders
- **Markdown Notes**: Trade notes support basic markdown
- **Responsive Design**: Desktop terminal layout vs Mobile "on-the-go" view

## 🏗️ Technical Implementation

### Optimistic Order Updates

The trading system implements optimistic UI updates for a snappy user experience:

```typescript
// In portfolioStore.ts
executeOrder: (symbol, side, quantity, price, ...) => {
  set({ pendingOrder: true });
  
  // Immediately update UI with pending state
  setTimeout(() => {
    set((state) => {
      // 1. Create order and fill records
      // 2. Update holdings (add/modify/remove)
      // 3. Update portfolio cash balance
      // 4. Add to trade history
      
      return {
        ...updatedState,
        pendingOrder: false,
        isOrderModalOpen: false,
      };
    });
  }, 300); // Simulated network latency
};
```

**How it works:**
1. User clicks Buy/Sell → Modal shows processing state
2. 300ms simulated delay (mimics real API call)
3. Portfolio balance updates instantly
4. Holdings list reflects new position
5. Trade appears in history immediately

### Mock Ticker Tape Logic

The ticker tape simulates real-time WebSocket updates using `setInterval`:

```typescript
// In useStockTicker.ts
export const useStockTicker = (interval: number = 3000): void => {
  const { stocks, updateAllPrices } = useStockStore();
  const { updateAllHoldingPrices } = usePortfolioStore();

  useEffect(() => {
    const tickerId = setInterval(() => {
      // 1. Apply random price changes to all stocks
      updateAllPrices();
      
      // 2. Sync new prices with portfolio holdings
      const priceMap = stocks.reduce((acc, s) => {
        acc[s.symbol] = s.price;
        return acc;
      }, {});
      updateAllHoldingPrices(priceMap);
    }, interval);

    return () => clearInterval(tickerId);
  }, [interval, updateAllPrices, updateAllHoldingPrices]);
};
```

**Price Update Algorithm:**
- Each stock receives ±0.5% random change every 3 seconds
- Updates cascade to portfolio holdings
- P&L recalculates automatically
- Sparkline charts show latest price point

### State Management Architecture

```
┌─────────────────────────────────────────────────────┐
│                    Zustand Stores                    │
├──────────────────────┬──────────────────────────────┤
│     stockStore       │      portfolioStore          │
├──────────────────────┼──────────────────────────────┤
│ • stocks[]           │ • user                       │
│ • watchlist[]        │ • holdings[]                 │
│ • activeTab          │ • tradeHistory[]             │
│ • updateAllPrices()  │ • executeOrder()             │
│ • addToWatchlist()   │ • updateHoldingPrices()      │
└──────────────────────┴──────────────────────────────┘
          ↓                        ↓
    ┌─────────────────────────────────────────────┐
    │              useStockTicker Hook            │
    │     (Syncs prices every 3 seconds)          │
    └─────────────────────────────────────────────┘
```

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/                 # shadcn/ui components (Button, Card, Dialog, etc.)
│   ├── layout/             # Navbar, BottomNav, TickerTape, Layout
│   ├── charts/             # SparklineChart, CandlestickChart
│   ├── stock/              # StockCard, StockList, PriceIndicator
│   ├── trade/              # OrderModal, QuickTradeBar, TradeButton
│   └── search/             # SearchBar, SearchFilters
├── pages/
│   ├── MarketDashboard.tsx # Homepage with market tabs
│   ├── StockAnalysis.tsx   # Individual stock page
│   ├── SearchPage.tsx      # Search and filter stocks
│   └── Portfolio.tsx       # User portfolio view
├── hooks/
│   ├── useStockTicker.ts   # Real-time price simulation
│   ├── useInfiniteScroll.ts# Infinite scrolling logic
│   └── useSearch.ts        # Search and filter hook
├── store/
│   ├── stockStore.ts       # Stock data and watchlist state
│   └── portfolioStore.ts   # Portfolio and trading state
├── data/
│   ├── stocks.ts           # 18 mock stocks with history
│   ├── users.ts            # 5 user profiles
│   └── news.ts             # Mock news articles
├── types/
│   └── index.ts            # All TypeScript interfaces
├── lib/
│   └── utils.ts            # Utility functions
├── App.tsx                 # Router configuration
├── main.tsx                # Entry point
└── index.css               # Tailwind + custom styles
```

## 📊 Mock Data

### Stocks (18 tickers)
- **Technology**: AAPL, MSFT, GOOGL, NVDA, META
- **Energy**: XOM, CVX, NEE
- **Finance**: JPM, BAC, V
- **Healthcare**: JNJ, UNH, PFE, MRNA
- **Consumer**: AMZN, TSLA, WMT

Each stock includes:
- 50 historical price points (candlestick data)
- 24-point sparkline data
- Real-time price updates every 3 seconds

### Users (5 profiles)
- **alex_trader** - Day Trader ($125K portfolio)
- **sarah_invest** - Long-term Investor ($450K portfolio)
- **mike_growth** - Growth Investor ($78K portfolio)
- **emma_swing** - Swing Trader ($52K portfolio)
- **david_value** - Value Investor ($890K portfolio)

### Trade History
Each user has nested trade structure:
```typescript
Trade {
  tradeId: string;
  order: {
    orderId: string;
    fills: FillDetail[]; // 1-3 fills per order
    ...
  };
  pnl: number;
}
```

## 🎨 Design System

### Color Palette (Dark Mode)
- **Success (Green)**: `hsl(142, 76%, 36%)` - Gains, Buy buttons
- **Destructive (Red)**: `hsl(0, 84%, 60%)` - Losses, Sell buttons
- **Background**: `hsl(222.2, 84%, 4.9%)` - Dark terminal aesthetic
- **Muted**: `hsl(217.2, 32.6%, 17.5%)` - Cards, borders

### Responsive Breakpoints
- **Mobile** (< 768px): Bottom navigation, simplified trading bar
- **Tablet** (768px - 1024px): Hybrid layout
- **Desktop** (> 1024px): Two-column layout, fixed width container

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI Framework |
| TypeScript (strict) | Type Safety |
| Vite | Build Tool |
| Tailwind CSS | Styling |
| shadcn/ui | Component Library |
| Zustand | State Management |
| React Router | Routing |
| Recharts | Chart Library |
| Lucide React | Icons |

## 📝 License

This is a demo project for educational purposes. Not for production use.

---

Built with ❤️ for retail traders and investors.
