import { ImpactLevel, NewsItem, PricePoint, Stock } from './types';

const sectors = {
  tech: 'Technology',
  energy: 'Energy',
  finance: 'Finance',
  healthcare: 'Healthcare'
};

const exchanges: Array<'NASDAQ' | 'NYSE'> = ['NASDAQ', 'NYSE'];

const generateHistory = (start: number): PricePoint[] => {
  const history: PricePoint[] = [];
  let current = start;
  for (let i = 0; i < 60; i += 1) {
    const drift = (Math.sin(i / 5) * 0.6 + (Math.random() - 0.5)) * 1.2;
    const open = current;
    const close = Math.max(1, open + drift);
    const high = Math.max(open, close) + Math.random() * 1.5;
    const low = Math.min(open, close) - Math.random() * 1.5;
    current = close;
    history.push({ t: Date.now() - (60 - i) * 60_000, open, high, low, close });
  }
  return history;
};

const sampleNews = (symbol: string): NewsItem[] => {
  const impacts: ImpactLevel[] = ['low', 'medium', 'high'];
  return Array.from({ length: 4 }).map((_, idx) => ({
    id: `${symbol}-news-${idx}`,
    title: `${symbol} ${['beats', 'misses', 'guides', 'raises'][idx % 4]} Street ${idx % 2 ? 'expectations' : 'outlook'}`,
    impact: impacts[idx % impacts.length],
    timestamp: Date.now() - idx * 36_00_000,
    content: `Analysts discuss ${symbol}'s strategic positioning with emphasis on margin resilience, liquidity, and demand signals across geographies.`
  }));
};

export const stocks: Stock[] = [
  { symbol: 'AAPL', name: 'Apple Inc.', sector: sectors.tech, exchange: exchanges[0], price: 182.3, change24h: 1.8, marketCap: 2.85e12, volatility: 0.22, history: generateHistory(178), news: sampleNews('AAPL') },
  { symbol: 'MSFT', name: 'Microsoft Corp.', sector: sectors.tech, exchange: exchanges[0], price: 412.5, change24h: 0.9, marketCap: 3.05e12, volatility: 0.18, history: generateHistory(401), news: sampleNews('MSFT') },
  { symbol: 'TSLA', name: 'Tesla Inc.', sector: sectors.tech, exchange: exchanges[0], price: 245.7, change24h: -2.4, marketCap: 7.8e11, volatility: 0.42, history: generateHistory(250), news: sampleNews('TSLA') },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', sector: sectors.tech, exchange: exchanges[0], price: 168.1, change24h: 2.2, marketCap: 1.72e12, volatility: 0.28, history: generateHistory(162), news: sampleNews('AMZN') },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', sector: sectors.tech, exchange: exchanges[0], price: 785.4, change24h: 3.5, marketCap: 1.95e12, volatility: 0.35, history: generateHistory(760), news: sampleNews('NVDA') },
  { symbol: 'GOOG', name: 'Alphabet Inc.', sector: sectors.tech, exchange: exchanges[0], price: 143.9, change24h: -0.4, marketCap: 1.89e12, volatility: 0.2, history: generateHistory(148), news: sampleNews('GOOG') },
  { symbol: 'META', name: 'Meta Platforms', sector: sectors.tech, exchange: exchanges[0], price: 355.2, change24h: 1.1, marketCap: 1.12e12, volatility: 0.25, history: generateHistory(340), news: sampleNews('META') },
  { symbol: 'XOM', name: 'Exxon Mobil', sector: sectors.energy, exchange: exchanges[1], price: 115.6, change24h: -0.6, marketCap: 4.7e11, volatility: 0.17, history: generateHistory(112), news: sampleNews('XOM') },
  { symbol: 'CVX', name: 'Chevron Corp.', sector: sectors.energy, exchange: exchanges[1], price: 153.2, change24h: 0.4, marketCap: 2.9e11, volatility: 0.16, history: generateHistory(150), news: sampleNews('CVX') },
  { symbol: 'JPM', name: 'JPMorgan Chase', sector: sectors.finance, exchange: exchanges[1], price: 171.4, change24h: 0.7, marketCap: 5.0e11, volatility: 0.15, history: generateHistory(166), news: sampleNews('JPM') },
  { symbol: 'BAC', name: 'Bank of America', sector: sectors.finance, exchange: exchanges[1], price: 39.8, change24h: -1.2, marketCap: 3.1e11, volatility: 0.19, history: generateHistory(41), news: sampleNews('BAC') },
  { symbol: 'V', name: 'Visa Inc.', sector: sectors.finance, exchange: exchanges[1], price: 274.1, change24h: 0.3, marketCap: 5.5e11, volatility: 0.14, history: generateHistory(270), news: sampleNews('V') },
  { symbol: 'MA', name: 'Mastercard', sector: sectors.finance, exchange: exchanges[1], price: 459.6, change24h: 1.4, marketCap: 4.3e11, volatility: 0.15, history: generateHistory(450), news: sampleNews('MA') },
  { symbol: 'UNH', name: 'UnitedHealth', sector: sectors.healthcare, exchange: exchanges[1], price: 527.9, change24h: -0.9, marketCap: 4.8e11, volatility: 0.13, history: generateHistory(520), news: sampleNews('UNH') },
  { symbol: 'PFE', name: 'Pfizer Inc.', sector: sectors.healthcare, exchange: exchanges[1], price: 31.2, change24h: 0.5, marketCap: 1.75e11, volatility: 0.18, history: generateHistory(30), news: sampleNews('PFE') }
];
