# StockPulse Terminal

A high-performance financial technology platform designed for retail traders and investors. Built with React 18, TypeScript, and Vite, StockPulse Terminal provides real-time market data visualization, stock analysis, seamless trade execution simulation, and portfolio tracking across global markets (NASDAQ, NYSE).

![Dark Mode Trading Terminal](https://img.shields.io/badge/Theme-Dark%20Mode-000000?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=flat-square)
![React](https://img.shields.io/badge/React-18.2-61dafb?style=flat-square)
![Vite](https://img.shields.io/badge/Vite-5.1-646cff?style=flat-square)

## 🚀 Features

### 1. Market Dashboard (/)
- **Dynamic Market Feed**: Browse stocks across all markets with real-time price updates
- **Tab Navigation**: Switch between "All Markets", "Watchlist", and "Top Gainers"
- **Infinite Scrolling**: Seamlessly load more stocks as you scroll
- **Mini Sparkline Charts**: Visual price trends for quick analysis
- **Stock Cards**: Display ticker, price, 24h change (color-coded), market cap, and sector

### 2. Stock Analysis Page (/stock/:symbol)
- **Comprehensive Header**: Stock symbol, company name, sector tags, and action buttons
- **Mock Candlestick Chart**: 60-day price history visualization with OHLC data
- **News Feed**: Latest stock news with impact ratings (HIGH/MEDIUM/LOW)
- **Sortable News**: Filter by "Latest" or "Impact" level
- **Quick Actions**: Buy/Sell buttons and watchlist toggle
- **Floating Order Bar**: Mobile-optimized trading interface

### 3. Search Page (/search?q=ticker)
- **Instant Suggestions**: Auto-complete dropdown as you type
- **Advanced Filters**: 
  - Sectors (Technology, Finance, Healthcare, etc.)
  - Exchanges (NASDAQ, NYSE)
  - Market Cap ranges (Mega/Large/Mid Cap)
- **Multiple Sort Options**: Relevance, Price (High/Low), Volatility
- **Highlighted Results**: Search terms highlighted in results
- **Real-time Results**: Updates as you type

### 4. Portfolio / Profile Page (/portfolio/:username)
- **Account Overview**: Total equity, daily P&L, buying power, win rate
- **Current Holdings**: Active positions with P&L tracking
- **Trade History**: Complete order history with fill details (two-level nested structure)
- **Watchlists**: Organized stock lists with quick access
- **Performance Analytics**: Portfolio metrics and trading statistics

### 5. Global Features
- **Sticky Navbar**: Live scrolling ticker tape with real-time prices
- **Quick-Trade Modal**: 
  - Buy/Sell toggle (mutually exclusive states)
  - Market/Limit order types
  - Quantity selector
  - Markdown-supported trade notes
  - Real-time buying power validation
- **Optimistic UI Updates**: Instant portfolio balance updates after trades
- **Responsive Design**: 
  - Mobile: Bottom navigation bar, simplified layout
  - Desktop: Fixed-width container (1200px), two-column layouts
- **Back to Top Button**: Appears on scroll (desktop only)

## 🎨 Design Philosophy

StockPulse Terminal follows a **high information density** design principle with:
- **Dark Mode Terminal Aesthetic**: Professional trading environment
- **Financial-Standard Colors**: 
  - Success Green (rgb(34, 197, 94)) for gains
  - Destructive Red (rgb(239, 68, 68)) for losses
- **Clear Visual Hierarchy**: Strategic use of typography and spacing
- **Responsive Grid Layouts**: Adapts to mobile, tablet, and desktop
- **Smooth Animations**: CSS transitions for a polished experience

## 📦 Technical Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | UI framework with hooks and concurrent features |
| **TypeScript 5.3** | Type-safe development (strict mode, no `any`) |
| **Vite 5.1** | Lightning-fast build tool and dev server |
| **Tailwind CSS 3.4** | Utility-first styling with dark mode |
| **shadcn/ui** | Accessible component library |
| **Zustand 4.5** | Lightweight state management |
| **React Router 6** | Client-side routing |
| **Lucide React** | Modern icon library |

## 🏗️ Project Structure

```
stockpulse-terminal/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── ui/             # shadcn/ui base components
│   │   ├── Navbar.tsx      # Top navigation with ticker tape
│   │   ├── TradeModal.tsx  # Quick-trade dialog
│   │   ├── StockItem.tsx   # Stock list card
│   │   ├── Sparkline.tsx   # Mini price chart
│   │   └── PriceIndicator.tsx
│   ├── pages/              # Route components
│   │   ├── MarketDashboard.tsx
│   │   ├── StockAnalysis.tsx
│   │   ├── SearchPage.tsx
│   │   └── PortfolioPage.tsx
│   ├── hooks/              # Custom React hooks
│   │   ├── useStockTicker.ts    # Real-time price simulation
│   │   └── useInfiniteScroll.ts # Pagination logic
│   ├── store/              # Zustand state management
│   │   └── index.ts        # Stock, Portfolio, Trade stores
│   ├── data/               # Mock data
│   │   ├── stocks.ts       # 16 stocks with price history
│   │   └── users.ts        # 5 users, holdings, trades
│   ├── types/              # TypeScript definitions
│   │   └── index.ts        # Stock, Trade, User interfaces
│   ├── lib/                # Utilities
│   │   └── utils.ts        # Formatting, colors, helpers
│   ├── App.tsx             # Root component with routing
│   ├── main.tsx            # Application entry point
│   └── index.css           # Global styles & Tailwind
├── public/                 # Static assets
├── index.html              # HTML template
├── package.json            # Dependencies
├── tsconfig.json           # TypeScript config (strict mode)
├── tailwind.config.js      # Tailwind theme customization
├── vite.config.ts          # Vite configuration
├── start.bat               # Windows startup script
└── README.md               # This file
```

## 🔧 Installation & Setup

### Prerequisites

- **Node.js 18+** (LTS recommended)
- **pnpm** (Fast, disk-efficient package manager)
  ```bash
  npm install -g pnpm
  ```

### Quick Start

#### Windows
```bash
start.bat
```

#### Linux / macOS
```bash
pnpm install
pnpm dev
```

The application will automatically open at [http://localhost:5173](http://localhost:5173)

### Development Commands

```bash
# Install dependencies
pnpm install

# Start dev server (with HMR)
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Type checking
pnpm tsc --noEmit

# Lint code
pnpm lint
```

## 🎯 Key Implementation Details

### Optimistic Order Updates

When a user executes a trade, the UI updates **immediately** before any backend confirmation:

```typescript
// From store/index.ts
executeTrade: (symbol, side, quantity, price) => {
  const totalAmount = quantity * price;
  
  set((state) => {
    // Immediately update buying power and holdings
    let newBuyingPower = state.buyingPower;
    let newHoldings = [...state.holdings];
    
    if (side === 'BUY') {
      newBuyingPower -= totalAmount;
      // Update or add holding...
    } else {
      newBuyingPower += totalAmount;
      // Reduce or remove holding...
    }
    
    return { buyingPower: newBuyingPower, holdings: newHoldings };
  });
}
```

### Mock Ticker Tape Logic

The ticker tape uses CSS animations for seamless infinite scrolling:

```typescript
// From hooks/useStockTicker.ts
useEffect(() => {
  const interval = setInterval(() => {
    // Simulate WebSocket updates
    const randomStock = stocks[Math.floor(Math.random() * stocks.length)];
    const volatility = 0.002; // 0.2% max change
    const newPrice = randomStock.price * (1 + changePercent);
    
    updateStockPrice(randomStock.symbol, newPrice);
  }, 3000); // Update every 3 seconds
  
  return () => clearInterval(interval);
}, [stocks]);
```

CSS animation in `tailwind.config.js`:
```javascript
keyframes: {
  'ticker-scroll': {
    '0%': { transform: 'translateX(0)' },
    '100%': { transform: 'translateX(-50%)' },
  },
},
animation: {
  'ticker-scroll': 'ticker-scroll 30s linear infinite',
}
```

### State Management Architecture

Zustand provides three separate stores for clean separation of concerns:

1. **StockStore**: Real-time stock prices, watchlist management
2. **PortfolioStore**: Holdings, buying power, P&L calculations
3. **TradeModalStore**: Trade dialog state and form inputs

```typescript
// Accessing state in components
const stocks = useStockStore((state) => state.stocks);
const holdings = usePortfolioStore((state) => state.holdings);
const openTradeModal = useTradeModalStore((state) => state.openTradeModal);
```

### Type Safety

All data structures are strongly typed with **no `any` usage**:

```typescript
export type TradeSide = 'BUY' | 'SELL';
export type OrderType = 'MARKET' | 'LIMIT';

export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  changePercent24h: number;
  priceHistory: PricePoint[];
  // ... more fields
}
```

TypeScript `strict: true` enforces:
- No implicit `any`
- Null/undefined checks
- Strict function types
- Unused variable warnings

## 📊 Mock Data Details

### Stocks (16 total)
- **Technology**: AAPL, MSFT, GOOGL, NVDA
- **Finance**: JPM, BAC, GS
- **Healthcare**: JNJ, PFE, UNH
- **Energy**: XOM, CVX
- **Consumer**: TSLA, AMZN, WMT
- **Industrial**: BA

Each stock includes:
- 60+ price history points (OHLC + Volume)
- Real-time simulated price fluctuations
- Market cap, sector, exchange metadata

### Users (5 profiles)
- **trader_mike**: Day Trader (1247 trades, 62.3% win rate)
- **sarah_invest**: Long-term Investor (342 trades, 71.8% win rate)
- **alex_swings**: Swing Trader (623 trades, 58.4% win rate)
- **value_seeker**: Value Investor (178 trades, 76.9% win rate)
- **growth_hunter**: Growth Investor (456 trades, 64.2% win rate)

### Trade History
- Two-level nested structure: Order → Fill details
- Includes order type, quantity, price, fees, timestamps
- Optional Markdown-formatted notes

## 🌐 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (bottom nav, simplified layout)
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px (fixed 1200px container)

## 🛠️ Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
npx kill-port 5173
pnpm dev
```

### pnpm Not Found
```bash
npm install -g pnpm
# Or use Corepack (Node.js 16+)
corepack enable
```

### TypeScript Errors
```bash
# Clear cache and reinstall
pnpm store prune
rm -rf node_modules
pnpm install
```

## 🚧 Future Enhancements (Not Implemented)

This is a **simulation platform**. Future versions could add:
- Real WebSocket connections to market data APIs
- User authentication and persistent storage
- Real brokerage integrations (e.g., Alpaca, Interactive Brokers)
- Advanced charting (TradingView integration)
- Technical indicators and drawing tools
- Options trading simulation
- Social features (follow traders, copy trades)

## 📄 License

This is a demonstration project created for educational purposes.

## 🤝 Contributing

This is a standalone demo project. Feel free to fork and customize for your own use.

## 📞 Support

For questions or issues, please open a GitHub issue or refer to the documentation in the code comments.

---

**Built with ❤️ for traders and developers**
