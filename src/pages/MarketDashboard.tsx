import React from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StockList } from '@/components/stock/StockList';
import { useStockStore } from '@/store/stockStore';
import { usePortfolioStore } from '@/store/portfolioStore';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';
import { formatCurrency, formatPercent, formatCompactNumber } from '@/lib/utils';
import { TrendingUp, TrendingDown, Activity, DollarSign } from 'lucide-react';
import type { MarketTab } from '@/types';

export const MarketDashboard: React.FC = () => {
  const { stocks, activeTab, setActiveTab, getFilteredStocks } = useStockStore();
  const { user } = usePortfolioStore();

  const filteredStocks = getFilteredStocks();
  const { items, loading, hasMore, loadMore } = useInfiniteScroll(filteredStocks, {
    pageSize: 8,
  });

  // Market stats
  const gainers = stocks.filter((s) => s.changePercent > 0).length;
  const losers = stocks.filter((s) => s.changePercent < 0).length;
  const totalMarketCap = stocks.reduce((sum, s) => sum + s.marketCap, 0);
  const avgChange = stocks.reduce((sum, s) => sum + s.changePercent, 0) / stocks.length;

  const stats = [
    {
      title: 'Market Sentiment',
      value: avgChange >= 0 ? 'Bullish' : 'Bearish',
      change: formatPercent(avgChange),
      icon: avgChange >= 0 ? TrendingUp : TrendingDown,
      color: avgChange >= 0 ? 'text-success' : 'text-destructive',
    },
    {
      title: 'Gainers / Losers',
      value: `${gainers} / ${losers}`,
      change: `${((gainers / stocks.length) * 100).toFixed(0)}% up`,
      icon: Activity,
      color: 'text-primary',
    },
    {
      title: 'Total Market Cap',
      value: formatCompactNumber(totalMarketCap),
      change: 'Tracked Stocks',
      icon: DollarSign,
      color: 'text-muted-foreground',
    },
    {
      title: 'Your Portfolio',
      value: formatCurrency(user.portfolio.totalEquity),
      change: formatPercent(user.portfolio.dayPnlPercent),
      icon: TrendingUp,
      color: user.portfolio.dayPnlPercent >= 0 ? 'text-success' : 'text-destructive',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-xl font-bold">{stat.value}</div>
                <p className={`text-xs ${stat.color}`}>{stat.change}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Market Tabs */}
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as MarketTab)}>
        <TabsList className="mb-4">
          <TabsTrigger value="all">All Markets</TabsTrigger>
          <TabsTrigger value="watchlist">Watchlist</TabsTrigger>
          <TabsTrigger value="gainers">Top Gainers</TabsTrigger>
          <TabsTrigger value="losers">Top Losers</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-0">
          <div className="lg:grid lg:grid-cols-[1fr_340px] lg:gap-6">
            {/* Main Stock List */}
            <div>
              <StockList
                stocks={items}
                loading={loading}
                hasMore={hasMore}
                onLoadMore={loadMore}
              />
            </div>

            {/* Sidebar - Desktop Only */}
            <aside className="hidden lg:block space-y-4">
              {/* Quick Stats */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Market Overview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Total Stocks</span>
                    <span className="font-medium">{stocks.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Advancing</span>
                    <span className="font-medium text-success">{gainers}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Declining</span>
                    <span className="font-medium text-destructive">{losers}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Unchanged</span>
                    <span className="font-medium">{stocks.length - gainers - losers}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Top Movers */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Top Movers</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {[...stocks]
                    .sort((a, b) => Math.abs(b.changePercent) - Math.abs(a.changePercent))
                    .slice(0, 5)
                    .map((stock) => (
                      <div key={stock.symbol} className="flex justify-between items-center py-1">
                        <div>
                          <span className="font-medium">{stock.symbol}</span>
                          <p className="text-xs text-muted-foreground">{stock.name}</p>
                        </div>
                        <span
                          className={
                            stock.changePercent >= 0 ? 'text-success' : 'text-destructive'
                          }
                        >
                          {formatPercent(stock.changePercent)}
                        </span>
                      </div>
                    ))}
                </CardContent>
              </Card>
            </aside>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
