# StockPulse Terminal (UI Case)

## Project Overview
StockPulse Terminal is a dark-mode trading dashboard for retail investors. It simulates real-time market movement, renders high-density analytics (sparkline + candlesticks), and supports optimistic trade execution with mock portfolio updates and a floating order entry bar.

## Features
- **Market Dashboard:** Tabs for All / Watchlist / Top Gainers with infinite scroll and live sparkline ticks.
- **Stock Analysis:** Header actions (Buy/Sell/Watch), mock candlestick view, analyst notes, sortable news feed (Latest/Impact), floating quick-trade bar.
- **Search:** Instant suggestions, filter by sector/exchange, sort by price or volatility, highlight matches.
- **Portfolio:** Profile header with equity, P&L, buying power, win rate, tabs for holdings, nested trade history, watchlists, analytics.
- **Global:** Sticky navbar with ticker tape, expandable search, mobile bottom nav, quick-trade modal supporting Markdown notes.

## Optimistic Order Update
`usePortfolioStore.placeOrder` applies balance and holdings changes immediately (no backend). Buy reduces buying power/equity; Sell credits proceeds. Orders are recorded with filled status and nested fills. The UI reflects the updated holdings and P&L without waiting on confirmations, matching a fast trade ticket experience.

## Mock Ticker Tape Logic
`useMarketStore.startStreaming` runs an interval to perturb prices based on each stock's volatility, recalculating 24h change and appending a fresh candle. The `TickerTape` component sorts movers by change and animates them horizontally for a live feed effect.

## Getting Started
- Requirements: Node.js 18+, pnpm installed.
- Install & run: double-click `start.bat` or run `pnpm install && pnpm dev`.
- Dev server: http://localhost:5173 (auto-opens via `start.bat`).

## Technical Stack
- React 18 + TypeScript (strict, no implicit any), Vite build.
- Styling: Tailwind CSS (dark mode default), shadcn-inspired primitives (btn/badge/card).
- Icons: lucide-react; component logic uses shadcn patterns.
- State: Zustand for market/portfolio; TanStack Query available for async mocks; simulated WebSocket with `setInterval`.
- Routing: React Router; markdown notes rendered with `marked`.

## Project Structure
- `src/features/*` pages (market, stock, search, portfolio)
- `src/components/*` shared UI (navbar, ticker tape, charts, order modal)
- `src/store/*` zustand stores for prices and portfolio
- `src/data/*` strongly typed mock datasets

## Notes
- All data is mock-only; no real brokerage integration.
- Mobile: bottom nav, compact trade bar; Desktop: 1200px container, two-column analysis layout, back-to-top control.
