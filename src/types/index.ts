// Stock Types
export type Sector = 'Technology' | 'Energy' | 'Finance' | 'Healthcare' | 'Consumer' | 'Industrial';
export type Exchange = 'NASDAQ' | 'NYSE';
export type TradeSide = 'BUY' | 'SELL';
export type OrderType = 'MARKET' | 'LIMIT';
export type OrderStatus = 'PENDING' | 'FILLED' | 'PARTIALLY_FILLED' | 'CANCELLED';
export type InvestorStatus = 'Day Trader' | 'Swing Trader' | 'Long-term Investor' | 'Growth Investor' | 'Value Investor';

export interface PricePoint {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface Stock {
  symbol: string;
  name: string;
  sector: Sector;
  industry: string;
  exchange: Exchange;
  price: number;
  previousClose: number;
  change: number;
  changePercent: number;
  marketCap: number;
  volume: number;
  avgVolume: number;
  high52Week: number;
  low52Week: number;
  pe: number | null;
  eps: number | null;
  dividend: number | null;
  priceHistory: PricePoint[];
  sparklineData: number[];
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  publishedAt: Date;
  impact: 'HIGH' | 'MEDIUM' | 'LOW';
  sentiment: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  relatedSymbols: string[];
}

// Trade Types
export interface FillDetail {
  fillId: string;
  quantity: number;
  price: number;
  timestamp: Date;
  fee: number;
}

export interface Order {
  orderId: string;
  symbol: string;
  side: TradeSide;
  orderType: OrderType;
  quantity: number;
  limitPrice: number | null;
  status: OrderStatus;
  filledQuantity: number;
  avgFillPrice: number | null;
  createdAt: Date;
  updatedAt: Date;
  fills: FillDetail[];
  notes: string | null;
}

export interface Trade {
  tradeId: string;
  order: Order;
  pnl: number | null;
  pnlPercent: number | null;
}

// Portfolio Types
export interface Holding {
  symbol: string;
  quantity: number;
  avgCost: number;
  currentPrice: number;
  marketValue: number;
  unrealizedPnl: number;
  unrealizedPnlPercent: number;
}

export interface PortfolioStats {
  totalEquity: number;
  cashBalance: number;
  buyingPower: number;
  dayPnl: number;
  dayPnlPercent: number;
  totalPnl: number;
  totalPnlPercent: number;
  totalTrades: number;
  winRate: number;
  avgWin: number;
  avgLoss: number;
}

export interface WatchlistItem {
  symbol: string;
  addedAt: Date;
  alertPrice: number | null;
}

export interface Watchlist {
  id: string;
  name: string;
  items: WatchlistItem[];
}

// User Types
export interface User {
  id: string;
  username: string;
  displayName: string;
  email: string;
  avatarUrl: string | null;
  investorStatus: InvestorStatus;
  joinedAt: Date;
  portfolio: PortfolioStats;
  holdings: Holding[];
  watchlists: Watchlist[];
  tradeHistory: Trade[];
}

// Filter Types
export interface SearchFilters {
  sectors: Sector[];
  industries: string[];
  exchanges: Exchange[];
  marketCapMin: number | null;
  marketCapMax: number | null;
  priceMin: number | null;
  priceMax: number | null;
}

export type SortOption = 'price-high' | 'price-low' | 'change-high' | 'change-low' | 'volatility' | 'market-cap';

// Market Tab Types
export type MarketTab = 'all' | 'watchlist' | 'gainers' | 'losers';

// Order Modal Types
export interface OrderFormData {
  symbol: string;
  side: TradeSide;
  orderType: OrderType;
  quantity: number;
  limitPrice: number | null;
  notes: string;
}
