import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Eye } from 'lucide-react';
import { Stock } from '@/types';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkline } from '@/components/Sparkline';
import { PriceIndicator } from '@/components/PriceIndicator';
import { formatCurrency, formatMarketCap, cn, getPriceChangeBgColor } from '@/lib/utils';
import { useStockStore, useTradeModalStore } from '@/store';

interface StockItemProps {
  stock: Stock;
}

export const StockItem: React.FC<StockItemProps> = ({ stock }) => {
  const navigate = useNavigate();
  const isInWatchlist = useStockStore((state) => state.isInWatchlist(stock.symbol));
  const addToWatchlist = useStockStore((state) => state.addToWatchlist);
  const removeFromWatchlist = useStockStore((state) => state.removeFromWatchlist);
  const openTradeModal = useTradeModalStore((state) => state.openTradeModal);

  const handleWatchlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isInWatchlist) {
      removeFromWatchlist(stock.symbol);
    } else {
      addToWatchlist(stock.symbol);
    }
  };

  const handleTrade = (e: React.MouseEvent, side: 'BUY' | 'SELL') => {
    e.stopPropagation();
    openTradeModal(stock.symbol, side);
  };

  return (
    <Card
      className="p-4 hover:bg-accent/50 transition-colors cursor-pointer"
      onClick={() => navigate(`/stock/${stock.symbol}`)}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <div className="flex-shrink-0">
            <div className={cn('w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg', getPriceChangeBgColor(stock.changePercent24h))}>
              {stock.symbol.substring(0, 2)}
            </div>
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-lg">{stock.symbol}</h3>
              <span className="text-xs text-muted-foreground px-2 py-0.5 bg-muted rounded">
                {stock.exchange}
              </span>
            </div>
            <p className="text-sm text-muted-foreground truncate">{stock.name}</p>
            <p className="text-xs text-muted-foreground mt-1">
              MCap: {formatMarketCap(stock.marketCap)} • {stock.sector}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:block">
            <Sparkline
              data={stock.priceHistory.slice(-20)}
              width={100}
              height={40}
              color={stock.changePercent24h >= 0 ? 'rgb(34, 197, 94)' : 'rgb(239, 68, 68)'}
            />
          </div>

          <div className="text-right">
            <div className="text-xl font-bold">{formatCurrency(stock.price)}</div>
            <PriceIndicator
              change={stock.change24h}
              changePercent={stock.changePercent24h}
              showIcon={false}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Button
              size="sm"
              variant="success"
              onClick={(e) => handleTrade(e, 'BUY')}
              className="min-w-[60px]"
            >
              Buy
            </Button>
            <Button
              size="sm"
              variant="destructive"
              onClick={(e) => handleTrade(e, 'SELL')}
              className="min-w-[60px]"
            >
              Sell
            </Button>
          </div>

          <Button
            size="icon"
            variant="ghost"
            onClick={handleWatchlistToggle}
            className="flex-shrink-0"
          >
            <Star
              className={cn('h-5 w-5', isInWatchlist && 'fill-yellow-500 text-yellow-500')}
            />
          </Button>
        </div>
      </div>
    </Card>
  );
};
