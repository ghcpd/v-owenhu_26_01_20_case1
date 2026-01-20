import React from 'react';
import { useStockStore } from '@/store/stockStore';
import { cn } from '@/lib/utils';

export const TickerTape: React.FC = () => {
  const { stocks } = useStockStore();

  // Double the stocks for seamless scrolling
  const tickerItems = [...stocks, ...stocks];

  return (
    <div className="bg-background/95 border-b border-border overflow-hidden">
      <div className="flex animate-ticker-scroll">
        {tickerItems.map((stock, index) => (
          <div
            key={`${stock.symbol}-${index}`}
            className="flex items-center gap-2 px-4 py-1.5 whitespace-nowrap border-r border-border/50"
          >
            <span className="font-semibold text-sm">{stock.symbol}</span>
            <span className="text-sm text-muted-foreground">
              ${stock.price.toFixed(2)}
            </span>
            <span
              className={cn(
                'text-xs font-medium',
                stock.changePercent >= 0 ? 'text-success' : 'text-destructive'
              )}
            >
              {stock.changePercent >= 0 ? '▲' : '▼'}{' '}
              {Math.abs(stock.changePercent).toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
