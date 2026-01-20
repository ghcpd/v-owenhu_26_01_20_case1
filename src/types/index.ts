export type TradeSide = 'BUY' | 'SELL';
export type OrderType = 'MARKET' | 'LIMIT';
export type OrderStatus = 'PENDING' | 'FILLED' | 'CANCELLED';
export type InvestorStatus = 'Day Trader' | 'Long-term Investor' | 'Swing Trader' | 'Value Investor' | 'Growth Investor';
export type Sector = 'Technology' | 'Energy' | 'Finance' | 'Healthcare' | 'Consumer' | 'Industrial';
export type Exchange = 'NASDAQ' | 'NYSE';

export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  changePercent24h: number;
  marketCap: number;
  volume24h: number;
  sector: Sector;
  exchange: Exchange;
  industry: string;
  priceHistory: PricePoint[];
  high24h: number;
  low24h: number;
  open: number;
  close: number;
}

export interface PricePoint {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface User {
  username: string;
  displayName: string;
  investorStatus: InvestorStatus;
  totalEquity: number;
  buyingPower: number;
  dailyPL: number;
  dailyPLPercent: number;
  totalTrades: number;
  winRate: number;
  avatarUrl?: string;
}

export interface Holding {
  symbol: string;
  quantity: number;
  averagePrice: number;
  currentPrice: number;
  totalValue: number;
  totalCost: number;
  profitLoss: number;
  profitLossPercent: number;
}

export interface Trade {
  id: string;
  symbol: string;
  side: TradeSide;
  quantity: number;
  price: number;
  totalAmount: number;
  timestamp: number;
  status: OrderStatus;
  orderType: OrderType;
  fills: TradeFill[];
  notes?: string;
}

export interface TradeFill {
  fillId: string;
  quantity: number;
  price: number;
  timestamp: number;
  fee: number;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  timestamp: number;
  impact: 'HIGH' | 'MEDIUM' | 'LOW';
  url: string;
}

export interface Watchlist {
  id: string;
  name: string;
  symbols: string[];
  createdAt: number;
}

export interface QuickTradeState {
  symbol: string;
  side: TradeSide | null;
  quantity: number;
  orderType: OrderType;
  limitPrice?: number;
  notes?: string;
}
