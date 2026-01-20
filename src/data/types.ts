export type TradeSide = 'BUY' | 'SELL';
export type ImpactLevel = 'low' | 'medium' | 'high';

export interface PricePoint {
  t: number;
  open: number;
  high: number;
  low: number;
  close: number;
}

export interface NewsItem {
  id: string;
  title: string;
  impact: ImpactLevel;
  timestamp: number;
  content: string;
}

export interface Stock {
  symbol: string;
  name: string;
  sector: string;
  exchange: 'NASDAQ' | 'NYSE';
  price: number;
  change24h: number;
  marketCap: number;
  history: PricePoint[];
  news: NewsItem[];
  volatility: number;
}

export interface WatchlistEntry {
  symbol: string;
  note?: string;
}

export interface Holding {
  symbol: string;
  shares: number;
  avgCost: number;
}

export interface TradeFill {
  id: string;
  qty: number;
  price: number;
  timestamp: number;
}

export interface TradeOrder {
  id: string;
  symbol: string;
  side: TradeSide;
  size: number;
  price: number;
  status: 'FILLED' | 'PARTIAL' | 'OPEN';
  fills: TradeFill[];
  note?: string;
}

export interface UserProfile {
  username: string;
  name: string;
  investorStatus: 'Day Trader' | 'Swing Trader' | 'Long-term Investor' | 'Income Seeker' | 'Options Strategist';
  equity: number;
  buyingPower: number;
  dailyPnL: number;
  winRate: number;
  totalTrades: number;
  holdings: Holding[];
  watchlist: WatchlistEntry[];
  trades: TradeOrder[];
}
