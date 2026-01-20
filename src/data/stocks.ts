import type { Stock, Sector, Exchange } from '@/types';
import { generateSparklineData, generatePriceHistory } from '@/lib/utils';

interface StockDefinition {
  symbol: string;
  name: string;
  sector: Sector;
  industry: string;
  exchange: Exchange;
  basePrice: number;
  marketCap: number;
  pe: number | null;
  eps: number | null;
  dividend: number | null;
}

const stockDefinitions: StockDefinition[] = [
  // Technology
  { symbol: 'AAPL', name: 'Apple Inc.', sector: 'Technology', industry: 'Consumer Electronics', exchange: 'NASDAQ', basePrice: 178.50, marketCap: 2.8e12, pe: 28.5, eps: 6.26, dividend: 0.96 },
  { symbol: 'MSFT', name: 'Microsoft Corporation', sector: 'Technology', industry: 'Software', exchange: 'NASDAQ', basePrice: 378.25, marketCap: 2.81e12, pe: 35.2, eps: 10.74, dividend: 2.72 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', sector: 'Technology', industry: 'Internet Services', exchange: 'NASDAQ', basePrice: 142.80, marketCap: 1.79e12, pe: 24.8, eps: 5.76, dividend: null },
  { symbol: 'NVDA', name: 'NVIDIA Corporation', sector: 'Technology', industry: 'Semiconductors', exchange: 'NASDAQ', basePrice: 495.20, marketCap: 1.22e12, pe: 65.3, eps: 7.58, dividend: 0.16 },
  { symbol: 'META', name: 'Meta Platforms Inc.', sector: 'Technology', industry: 'Social Media', exchange: 'NASDAQ', basePrice: 356.40, marketCap: 915e9, pe: 27.1, eps: 13.15, dividend: null },
  
  // Energy
  { symbol: 'XOM', name: 'Exxon Mobil Corporation', sector: 'Energy', industry: 'Oil & Gas', exchange: 'NYSE', basePrice: 104.75, marketCap: 428e9, pe: 10.2, eps: 10.27, dividend: 3.64 },
  { symbol: 'CVX', name: 'Chevron Corporation', sector: 'Energy', industry: 'Oil & Gas', exchange: 'NYSE', basePrice: 152.30, marketCap: 287e9, pe: 11.8, eps: 12.91, dividend: 6.04 },
  { symbol: 'NEE', name: 'NextEra Energy Inc.', sector: 'Energy', industry: 'Utilities', exchange: 'NYSE', basePrice: 62.45, marketCap: 128e9, pe: 20.5, eps: 3.05, dividend: 1.87 },
  
  // Finance
  { symbol: 'JPM', name: 'JPMorgan Chase & Co.', sector: 'Finance', industry: 'Banking', exchange: 'NYSE', basePrice: 172.80, marketCap: 498e9, pe: 10.5, eps: 16.46, dividend: 4.00 },
  { symbol: 'BAC', name: 'Bank of America Corp.', sector: 'Finance', industry: 'Banking', exchange: 'NYSE', basePrice: 33.45, marketCap: 264e9, pe: 9.8, eps: 3.41, dividend: 0.92 },
  { symbol: 'V', name: 'Visa Inc.', sector: 'Finance', industry: 'Payment Processing', exchange: 'NYSE', basePrice: 262.15, marketCap: 533e9, pe: 29.4, eps: 8.92, dividend: 1.80 },
  
  // Healthcare
  { symbol: 'JNJ', name: 'Johnson & Johnson', sector: 'Healthcare', industry: 'Pharmaceuticals', exchange: 'NYSE', basePrice: 158.90, marketCap: 383e9, pe: 15.2, eps: 10.45, dividend: 4.76 },
  { symbol: 'UNH', name: 'UnitedHealth Group Inc.', sector: 'Healthcare', industry: 'Health Insurance', exchange: 'NYSE', basePrice: 527.30, marketCap: 486e9, pe: 22.1, eps: 23.86, dividend: 7.52 },
  { symbol: 'PFE', name: 'Pfizer Inc.', sector: 'Healthcare', industry: 'Pharmaceuticals', exchange: 'NYSE', basePrice: 28.75, marketCap: 162e9, pe: 12.8, eps: 2.25, dividend: 1.64 },
  { symbol: 'MRNA', name: 'Moderna Inc.', sector: 'Healthcare', industry: 'Biotechnology', exchange: 'NASDAQ', basePrice: 98.60, marketCap: 38e9, pe: null, eps: -8.35, dividend: null },
  
  // Consumer
  { symbol: 'AMZN', name: 'Amazon.com Inc.', sector: 'Consumer', industry: 'E-Commerce', exchange: 'NASDAQ', basePrice: 155.20, marketCap: 1.6e12, pe: 62.5, eps: 2.48, dividend: null },
  { symbol: 'TSLA', name: 'Tesla Inc.', sector: 'Consumer', industry: 'Electric Vehicles', exchange: 'NASDAQ', basePrice: 248.75, marketCap: 790e9, pe: 72.8, eps: 3.42, dividend: null },
  { symbol: 'WMT', name: 'Walmart Inc.', sector: 'Consumer', industry: 'Retail', exchange: 'NYSE', basePrice: 165.40, marketCap: 446e9, pe: 28.3, eps: 5.84, dividend: 2.28 },
];

function generateRandomChange(): { change: number; changePercent: number } {
  const changePercent = (Math.random() - 0.45) * 8; // -3.6% to +4.4% bias slightly positive
  return { change: 0, changePercent };
}

function createStock(def: StockDefinition): Stock {
  const { changePercent } = generateRandomChange();
  const change = def.basePrice * (changePercent / 100);
  const previousClose = def.basePrice - change;
  
  return {
    symbol: def.symbol,
    name: def.name,
    sector: def.sector,
    industry: def.industry,
    exchange: def.exchange,
    price: def.basePrice,
    previousClose,
    change,
    changePercent,
    marketCap: def.marketCap,
    volume: Math.floor(Math.random() * 80000000) + 5000000,
    avgVolume: Math.floor(Math.random() * 60000000) + 10000000,
    high52Week: def.basePrice * 1.35,
    low52Week: def.basePrice * 0.65,
    pe: def.pe,
    eps: def.eps,
    dividend: def.dividend,
    priceHistory: generatePriceHistory(def.basePrice, 50),
    sparklineData: generateSparklineData(def.basePrice, 24),
  };
}

export const initialStocks: Stock[] = stockDefinitions.map(createStock);

export const allSectors: Sector[] = ['Technology', 'Energy', 'Finance', 'Healthcare', 'Consumer', 'Industrial'];
export const allExchanges: Exchange[] = ['NASDAQ', 'NYSE'];
export const allIndustries: string[] = [...new Set(stockDefinitions.map(s => s.industry))];
