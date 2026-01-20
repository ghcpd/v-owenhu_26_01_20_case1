import React, { useState, useMemo } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StockItem } from '@/components/StockItem';
import { useStockStore } from '@/store';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';
import { Stock } from '@/types';

const ITEMS_PER_PAGE = 10;

export const MarketDashboard: React.FC = () => {
  const stocks = useStockStore((state) => state.stocks);
  const watchlistSymbols = useStockStore((state) => state.watchlistSymbols);
  
  const [activeTab, setActiveTab] = useState('all');
  const [displayCount, setDisplayCount] = useState(ITEMS_PER_PAGE);

  // Filter stocks based on active tab
  const filteredStocks = useMemo(() => {
    switch (activeTab) {
      case 'watchlist':
        return stocks.filter((stock) => watchlistSymbols.includes(stock.symbol));
      case 'gainers':
        return [...stocks]
          .filter((stock) => stock.changePercent24h > 0)
          .sort((a, b) => b.changePercent24h - a.changePercent24h);
      case 'all':
      default:
        return stocks;
    }
  }, [stocks, activeTab, watchlistSymbols]);

  const displayedStocks = filteredStocks.slice(0, displayCount);
  const hasMore = displayCount < filteredStocks.length;

  const loadMore = () => {
    setDisplayCount((prev) => Math.min(prev + ITEMS_PER_PAGE, filteredStocks.length));
  };

  useInfiniteScroll(hasMore, false, loadMore);

  // Reset display count when tab changes
  React.useEffect(() => {
    setDisplayCount(ITEMS_PER_PAGE);
  }, [activeTab]);

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Market Dashboard</h1>
        <p className="text-muted-foreground">
          Real-time market data across global exchanges
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="all">All Markets</TabsTrigger>
          <TabsTrigger value="watchlist">
            Watchlist ({watchlistSymbols.length})
          </TabsTrigger>
          <TabsTrigger value="gainers">Top Gainers</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {displayedStocks.map((stock) => (
            <StockItem key={stock.symbol} stock={stock} />
          ))}
          {hasMore && (
            <div className="text-center py-4 text-muted-foreground">
              Loading more stocks...
            </div>
          )}
        </TabsContent>

        <TabsContent value="watchlist" className="space-y-4">
          {displayedStocks.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                Your watchlist is empty. Add stocks by clicking the star icon.
              </p>
            </div>
          ) : (
            <>
              {displayedStocks.map((stock) => (
                <StockItem key={stock.symbol} stock={stock} />
              ))}
              {hasMore && (
                <div className="text-center py-4 text-muted-foreground">
                  Loading more stocks...
                </div>
              )}
            </>
          )}
        </TabsContent>

        <TabsContent value="gainers" className="space-y-4">
          {displayedStocks.map((stock) => (
            <StockItem key={stock.symbol} stock={stock} />
          ))}
          {hasMore && (
            <div className="text-center py-4 text-muted-foreground">
              Loading more stocks...
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};
