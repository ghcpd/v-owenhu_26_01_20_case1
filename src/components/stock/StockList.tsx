import React, { useRef, useCallback } from 'react';
import { StockCard } from './StockCard';
import type { Stock } from '@/types';
import { Loader2 } from 'lucide-react';

interface StockListProps {
  stocks: Stock[];
  loading?: boolean;
  onLoadMore?: () => void;
  hasMore?: boolean;
}

export const StockList: React.FC<StockListProps> = ({
  stocks,
  loading = false,
  onLoadMore,
  hasMore = false,
}) => {
  const observerRef = useRef<IntersectionObserver | null>(null);

  const lastStockRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (loading) return;
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore && onLoadMore) {
          onLoadMore();
        }
      });

      if (node) observerRef.current.observe(node);
    },
    [loading, hasMore, onLoadMore]
  );

  if (stocks.length === 0 && !loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-muted-foreground">No stocks found</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {stocks.map((stock, index) => (
        <div
          key={stock.symbol}
          ref={index === stocks.length - 1 ? lastStockRef : undefined}
        >
          <StockCard stock={stock} />
        </div>
      ))}
      {loading && (
        <div className="flex items-center justify-center py-4">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      )}
    </div>
  );
};
