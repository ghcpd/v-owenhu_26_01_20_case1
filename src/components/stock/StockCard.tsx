import React from 'react';
import { Link } from 'react-router-dom';
import { Star, StarOff } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SparklineChart } from '@/components/charts/SparklineChart';
import { PriceIndicator } from './PriceIndicator';
import type { Stock } from '@/types';
import { formatCompactNumber } from '@/lib/utils';
import { useStockStore } from '@/store/stockStore';

interface StockCardProps {
  stock: Stock;
}

export const StockCard: React.FC<StockCardProps> = ({ stock }) => {
  const { isInWatchlist, addToWatchlist, removeFromWatchlist } = useStockStore();
  const inWatchlist = isInWatchlist(stock.symbol);
  const isPositive = stock.changePercent >= 0;

  const handleWatchlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWatchlist) {
      removeFromWatchlist(stock.symbol);
    } else {
      addToWatchlist(stock.symbol);
    }
  };

  return (
    <Link to={`/stock/${stock.symbol}`}>
      <Card className="p-4 hover:bg-accent/50 transition-colors cursor-pointer border-border/50">
        <div className="flex items-center gap-4">
          {/* Stock Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-bold text-foreground">{stock.symbol}</span>
              <Badge variant="outline" className="text-xs">
                {stock.exchange}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground truncate">{stock.name}</p>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="secondary" className="text-xs">
                {stock.sector}
              </Badge>
              <span className="text-xs text-muted-foreground">
                MCap: {formatCompactNumber(stock.marketCap)}
              </span>
            </div>
          </div>

          {/* Sparkline Chart */}
          <div className="w-24 h-10 hidden sm:block">
            <SparklineChart data={stock.sparklineData} isPositive={isPositive} />
          </div>

          {/* Price Info */}
          <div className="text-right">
            <PriceIndicator
              price={stock.price}
              change={stock.change}
              changePercent={stock.changePercent}
              size="sm"
              showIcon={false}
            />
          </div>

          {/* Watchlist Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleWatchlistToggle}
            className={inWatchlist ? 'text-yellow-500' : 'text-muted-foreground'}
          >
            {inWatchlist ? (
              <Star className="h-5 w-5 fill-current" />
            ) : (
              <StarOff className="h-5 w-5" />
            )}
          </Button>
        </div>
      </Card>
    </Link>
  );
};
