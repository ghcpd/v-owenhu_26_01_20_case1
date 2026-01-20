import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, StarOff, ExternalLink, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { CandlestickChart } from '@/components/charts/CandlestickChart';
import { PriceIndicator } from '@/components/stock/PriceIndicator';
import { QuickTradeBar } from '@/components/trade/QuickTradeBar';
import { useStockStore } from '@/store/stockStore';
import { usePortfolioStore } from '@/store/portfolioStore';
import { getNewsForSymbol, sortNewsByImpact, sortNewsByLatest } from '@/data/news';
import { formatCurrency, formatCompactNumber, formatVolume, cn } from '@/lib/utils';
import type { NewsItem } from '@/types';

type NewsSortType = 'latest' | 'impact';

export const StockAnalysis: React.FC = () => {
  const { symbol } = useParams<{ symbol: string }>();
  const { getStock, isInWatchlist, addToWatchlist, removeFromWatchlist } = useStockStore();
  const { getHolding } = usePortfolioStore();
  const [newsSort, setNewsSort] = useState<NewsSortType>('latest');

  const stock = symbol ? getStock(symbol) : undefined;
  const holding = symbol ? getHolding(symbol) : undefined;
  const inWatchlist = symbol ? isInWatchlist(symbol) : false;
  const rawNews = symbol ? getNewsForSymbol(symbol) : [];
  
  const news = useMemo(() => {
    return newsSort === 'latest' ? sortNewsByLatest(rawNews) : sortNewsByImpact(rawNews);
  }, [rawNews, newsSort]);

  if (!stock || !symbol) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">Stock Not Found</h1>
        <p className="text-muted-foreground mb-6">The symbol &quot;{symbol}&quot; could not be found.</p>
        <Link to="/">
          <Button>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Markets
          </Button>
        </Link>
      </div>
    );
  }

  const handleWatchlistToggle = () => {
    if (inWatchlist) {
      removeFromWatchlist(symbol);
    } else {
      addToWatchlist(symbol);
    }
  };

  const impactColors = {
    HIGH: 'destructive',
    MEDIUM: 'default',
    LOW: 'secondary',
  } as const;

  const sentimentColors = {
    BULLISH: 'text-success',
    BEARISH: 'text-destructive',
    NEUTRAL: 'text-muted-foreground',
  } as const;

  const formatTimeAgo = (date: Date): string => {
    const hours = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60));
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      {/* Back Link */}
      <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Markets
      </Link>

      {/* Stock Header */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold">{stock.symbol}</h1>
            <Badge variant="outline">{stock.exchange}</Badge>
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
          <p className="text-lg text-muted-foreground mb-2">{stock.name}</p>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{stock.sector}</Badge>
            <Badge variant="outline">{stock.industry}</Badge>
          </div>
        </div>

        <div className="flex flex-col items-start md:items-end gap-3">
          <PriceIndicator
            price={stock.price}
            change={stock.change}
            changePercent={stock.changePercent}
            size="lg"
          />
          <QuickTradeBar symbol={symbol} />
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:grid lg:grid-cols-[1fr_340px] lg:gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Price History</CardTitle>
            </CardHeader>
            <CardContent>
              <CandlestickChart data={stock.priceHistory} height={400} />
            </CardContent>
          </Card>

          {/* News Feed */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>News & Analysis</CardTitle>
              <div className="flex gap-2">
                <Button
                  variant={newsSort === 'latest' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setNewsSort('latest')}
                >
                  Latest
                </Button>
                <Button
                  variant={newsSort === 'impact' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setNewsSort('impact')}
                >
                  Impact
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {news.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  No news available for this stock
                </p>
              ) : (
                news.map((item: NewsItem) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="font-semibold text-foreground">{item.title}</h3>
                      <Badge variant={impactColors[item.impact]}>{item.impact}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{item.summary}</p>
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <span className="text-muted-foreground flex items-center gap-1">
                          <ExternalLink className="h-3 w-3" />
                          {item.source}
                        </span>
                        <span className="text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {formatTimeAgo(item.publishedAt)}
                        </span>
                      </div>
                      <span className={cn('font-medium', sentimentColors[item.sentiment])}>
                        {item.sentiment}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Sidebar */}
        <aside className="space-y-4 mt-6 lg:mt-0">
          {/* Key Statistics */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Key Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Market Cap</span>
                <span className="font-medium">{formatCompactNumber(stock.marketCap)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Volume</span>
                <span className="font-medium">{formatVolume(stock.volume)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Avg. Volume</span>
                <span className="font-medium">{formatVolume(stock.avgVolume)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">52W High</span>
                <span className="font-medium">{formatCurrency(stock.high52Week)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">52W Low</span>
                <span className="font-medium">{formatCurrency(stock.low52Week)}</span>
              </div>
              {stock.pe && (
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">P/E Ratio</span>
                  <span className="font-medium">{stock.pe.toFixed(2)}</span>
                </div>
              )}
              {stock.eps && (
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">EPS</span>
                  <span className="font-medium">{formatCurrency(stock.eps)}</span>
                </div>
              )}
              {stock.dividend && (
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Dividend</span>
                  <span className="font-medium">{formatCurrency(stock.dividend)}</span>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Your Position */}
          {holding && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Your Position</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shares</span>
                  <span className="font-medium">{holding.quantity}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Avg. Cost</span>
                  <span className="font-medium">{formatCurrency(holding.avgCost)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Market Value</span>
                  <span className="font-medium">{formatCurrency(holding.marketValue)}</span>
                </div>
                <div className="flex justify-between text-sm border-t border-border pt-3">
                  <span className="text-muted-foreground">Unrealized P&L</span>
                  <span
                    className={cn(
                      'font-medium',
                      holding.unrealizedPnl >= 0 ? 'text-success' : 'text-destructive'
                    )}
                  >
                    {formatCurrency(holding.unrealizedPnl)} (
                    {holding.unrealizedPnlPercent >= 0 ? '+' : ''}
                    {holding.unrealizedPnlPercent.toFixed(2)}%)
                  </span>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Related Stocks */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Similar Stocks</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {useStockStore
                .getState()
                .stocks.filter(
                  (s) => s.sector === stock.sector && s.symbol !== stock.symbol
                )
                .slice(0, 4)
                .map((s) => (
                  <Link
                    key={s.symbol}
                    to={`/stock/${s.symbol}`}
                    className="flex justify-between items-center py-2 hover:bg-accent rounded px-2 -mx-2 transition-colors"
                  >
                    <div>
                      <span className="font-medium">{s.symbol}</span>
                      <p className="text-xs text-muted-foreground truncate max-w-[140px]">
                        {s.name}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm">{formatCurrency(s.price)}</p>
                      <p
                        className={cn(
                          'text-xs',
                          s.changePercent >= 0 ? 'text-success' : 'text-destructive'
                        )}
                      >
                        {s.changePercent >= 0 ? '+' : ''}
                        {s.changePercent.toFixed(2)}%
                      </p>
                    </div>
                  </Link>
                ))}
            </CardContent>
          </Card>
        </aside>
      </div>

      {/* Floating Trade Bar - Mobile */}
      <div className="fixed bottom-16 left-0 right-0 md:hidden bg-background/95 backdrop-blur border-t border-border p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold">{stock.symbol}</p>
            <p className={cn(
              'text-sm',
              stock.changePercent >= 0 ? 'text-success' : 'text-destructive'
            )}>
              {formatCurrency(stock.price)}
            </p>
          </div>
          <QuickTradeBar symbol={symbol} compact />
        </div>
      </div>
    </div>
  );
};
