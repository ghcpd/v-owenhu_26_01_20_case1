import type { NewsItem } from '@/types';

export const mockNews: NewsItem[] = [
  {
    id: 'news-1',
    title: 'Apple Announces Record-Breaking Q4 Earnings',
    summary: 'Apple Inc. reported quarterly revenue of $89.5 billion, exceeding analyst expectations by 3.2%. Strong iPhone 15 sales and services growth drove the impressive results.',
    source: 'Bloomberg',
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    impact: 'HIGH',
    sentiment: 'BULLISH',
    relatedSymbols: ['AAPL'],
  },
  {
    id: 'news-2',
    title: 'NVIDIA Unveils Next-Gen AI Chips at Developer Conference',
    summary: 'NVIDIA announced its H200 Tensor Core GPUs, promising 2x performance improvements for AI workloads. The chips will be available in Q2 2024.',
    source: 'TechCrunch',
    publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    impact: 'HIGH',
    sentiment: 'BULLISH',
    relatedSymbols: ['NVDA', 'MSFT', 'GOOGL'],
  },
  {
    id: 'news-3',
    title: 'Federal Reserve Signals Potential Rate Cut in Q2',
    summary: 'Fed Chair indicated that the central bank may consider lowering interest rates if inflation continues to moderate. Financial stocks rallied on the news.',
    source: 'Reuters',
    publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    impact: 'HIGH',
    sentiment: 'BULLISH',
    relatedSymbols: ['JPM', 'BAC', 'V'],
  },
  {
    id: 'news-4',
    title: 'Tesla Faces Increased Competition in China Market',
    summary: 'Local EV manufacturers BYD and NIO are gaining market share, putting pressure on Tesla\'s pricing strategy in the world\'s largest EV market.',
    source: 'Wall Street Journal',
    publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
    impact: 'MEDIUM',
    sentiment: 'BEARISH',
    relatedSymbols: ['TSLA'],
  },
  {
    id: 'news-5',
    title: 'Amazon Web Services Expands AI Partnership with Microsoft',
    summary: 'AWS and Microsoft Azure announced a strategic collaboration to improve cross-cloud AI model deployment, surprising industry analysts.',
    source: 'CNBC',
    publishedAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
    impact: 'MEDIUM',
    sentiment: 'BULLISH',
    relatedSymbols: ['AMZN', 'MSFT'],
  },
  {
    id: 'news-6',
    title: 'Pfizer Pipeline Update Shows Promising Phase 3 Results',
    summary: 'Pfizer\'s experimental cancer treatment showed 45% improvement in patient outcomes during Phase 3 trials, boosting confidence in the drug\'s approval.',
    source: 'Healthcare Daily',
    publishedAt: new Date(Date.now() - 16 * 60 * 60 * 1000),
    impact: 'HIGH',
    sentiment: 'BULLISH',
    relatedSymbols: ['PFE', 'JNJ'],
  },
  {
    id: 'news-7',
    title: 'Oil Prices Surge Amid Middle East Tensions',
    summary: 'Crude oil futures jumped 4.2% as geopolitical concerns raised supply disruption fears. Energy stocks led market gains.',
    source: 'Financial Times',
    publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    impact: 'MEDIUM',
    sentiment: 'BULLISH',
    relatedSymbols: ['XOM', 'CVX'],
  },
  {
    id: 'news-8',
    title: 'Meta Launches New AR Glasses Ahead of Schedule',
    summary: 'Meta\'s consumer AR glasses hit shelves earlier than expected, featuring improved displays and longer battery life compared to previous iterations.',
    source: 'The Verge',
    publishedAt: new Date(Date.now() - 28 * 60 * 60 * 1000),
    impact: 'MEDIUM',
    sentiment: 'BULLISH',
    relatedSymbols: ['META', 'AAPL'],
  },
  {
    id: 'news-9',
    title: 'Moderna Receives FDA Fast Track for RSV Vaccine',
    summary: 'The FDA granted accelerated review status to Moderna\'s mRNA-based RSV vaccine, potentially bringing it to market by late 2024.',
    source: 'BioPharm Insight',
    publishedAt: new Date(Date.now() - 36 * 60 * 60 * 1000),
    impact: 'MEDIUM',
    sentiment: 'BULLISH',
    relatedSymbols: ['MRNA'],
  },
  {
    id: 'news-10',
    title: 'Walmart E-Commerce Growth Exceeds Expectations',
    summary: 'Walmart reported 24% YoY growth in online sales, narrowing the gap with Amazon in the e-commerce space.',
    source: 'Retail Wire',
    publishedAt: new Date(Date.now() - 48 * 60 * 60 * 1000),
    impact: 'LOW',
    sentiment: 'BULLISH',
    relatedSymbols: ['WMT', 'AMZN'],
  },
];

export function getNewsForSymbol(symbol: string): NewsItem[] {
  return mockNews.filter(news => news.relatedSymbols.includes(symbol));
}

export function sortNewsByImpact(news: NewsItem[]): NewsItem[] {
  const impactOrder = { HIGH: 0, MEDIUM: 1, LOW: 2 };
  return [...news].sort((a, b) => impactOrder[a.impact] - impactOrder[b.impact]);
}

export function sortNewsByLatest(news: NewsItem[]): NewsItem[] {
  return [...news].sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
}
