import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatCompactNumber(value: number): string {
  if (value >= 1e12) {
    return `$${(value / 1e12).toFixed(2)}T`;
  }
  if (value >= 1e9) {
    return `$${(value / 1e9).toFixed(2)}B`;
  }
  if (value >= 1e6) {
    return `$${(value / 1e6).toFixed(2)}M`;
  }
  if (value >= 1e3) {
    return `$${(value / 1e3).toFixed(2)}K`;
  }
  return formatCurrency(value);
}

export function formatPercent(value: number): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
}

export function formatVolume(value: number): string {
  if (value >= 1e9) {
    return `${(value / 1e9).toFixed(2)}B`;
  }
  if (value >= 1e6) {
    return `${(value / 1e6).toFixed(2)}M`;
  }
  if (value >= 1e3) {
    return `${(value / 1e3).toFixed(2)}K`;
  }
  return value.toString();
}

export function generateSparklineData(basePrice: number, points: number = 24): number[] {
  const data: number[] = [];
  let currentPrice = basePrice * 0.95;
  
  for (let i = 0; i < points; i++) {
    const change = (Math.random() - 0.48) * basePrice * 0.02;
    currentPrice = Math.max(currentPrice + change, basePrice * 0.8);
    currentPrice = Math.min(currentPrice, basePrice * 1.2);
    data.push(currentPrice);
  }
  
  // Ensure last point is close to current price
  data[data.length - 1] = basePrice;
  return data;
}

export function generatePriceHistory(basePrice: number, days: number = 50): { timestamp: number; open: number; high: number; low: number; close: number; volume: number }[] {
  const history: { timestamp: number; open: number; high: number; low: number; close: number; volume: number }[] = [];
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;
  let currentPrice = basePrice * 0.85;
  
  for (let i = days; i >= 0; i--) {
    const volatility = basePrice * 0.03;
    const open = currentPrice;
    const change1 = (Math.random() - 0.5) * volatility;
    const change2 = (Math.random() - 0.5) * volatility;
    const change3 = (Math.random() - 0.5) * volatility;
    
    const close = open + change1 + change2;
    const high = Math.max(open, close) + Math.abs(change3);
    const low = Math.min(open, close) - Math.abs(change3 * 0.8);
    
    history.push({
      timestamp: now - i * dayMs,
      open: Math.max(open, 0.01),
      high: Math.max(high, 0.01),
      low: Math.max(low, 0.01),
      close: Math.max(close, 0.01),
      volume: Math.floor(Math.random() * 50000000) + 1000000,
    });
    
    currentPrice = close;
  }
  
  // Ensure last close matches current price
  if (history.length > 0) {
    history[history.length - 1].close = basePrice;
  }
  
  return history;
}

export function getRandomChange(volatility: number = 0.02): number {
  return (Math.random() - 0.5) * volatility;
}

export function highlightMatch(text: string, query: string): { before: string; match: string; after: string } | null {
  if (!query) return null;
  
  const lowerText = text.toLowerCase();
  const lowerQuery = query.toLowerCase();
  const index = lowerText.indexOf(lowerQuery);
  
  if (index === -1) return null;
  
  return {
    before: text.slice(0, index),
    match: text.slice(index, index + query.length),
    after: text.slice(index + query.length),
  };
}

export function parseMarkdown(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code>$1</code>')
    .replace(/\n/g, '<br />');
}

export function debounce<T extends (...args: Parameters<T>) => ReturnType<T>>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null;
  
  return (...args: Parameters<T>) => {
    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(() => func(...args), wait);
  };
}
