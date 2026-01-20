import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PriceIndicator } from '@/components/PriceIndicator';
import { useStockStore, useTradeModalStore } from '@/store';
import { formatCurrency, formatMarketCap, formatVolume, formatTimestamp } from '@/lib/utils';
import { mockNews } from '@/data/users';
import { PricePoint } from '@/types';

// Simple Candlestick Chart Component
const CandlestickChart: React.FC<{ data: PricePoint[] }> = ({ data }) => {
  const width = 800;
  const height = 400;
  const padding = 40;
  
  const prices = data.map(d => [d.low, d.high]);
  const allPrices = prices.flat();
  const minPrice = Math.min(...allPrices);
  const maxPrice = Math.max(...allPrices);
  const priceRange = maxPrice - minPrice || 1;

  const chartWidth = width - 2 * padding;
  const chartHeight = height - 2 * padding;
  const barWidth = chartWidth / data.length;

  return (
    <svg width={width} height={height} className="w-full h-auto">
      <rect width={width} height={height} fill="hsl(var(--card))" />
      
      {/* Grid lines */}
      {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
        const y = padding + chartHeight * (1 - ratio);
        const price = minPrice + priceRange * ratio;
        return (
          <g key={i}>
            <line
              x1={padding}
              y1={y}
              x2={width - padding}
              y2={y}
              stroke="hsl(var(--border))"
              strokeWidth="1"
              strokeDasharray="4"
            />
            <text
              x={padding - 10}
              y={y + 4}
              textAnchor="end"
              fill="hsl(var(--muted-foreground))"
              fontSize="12"
            >
              ${price.toFixed(2)}
            </text>
          </g>
        );
      })}

      {/* Candlesticks */}
      {data.map((point, i) => {
        const x = padding + i * barWidth + barWidth / 2;
        const openY = padding + chartHeight * (1 - (point.open - minPrice) / priceRange);
        const closeY = padding + chartHeight * (1 - (point.close - minPrice) / priceRange);
        const highY = padding + chartHeight * (1 - (point.high - minPrice) / priceRange);
        const lowY = padding + chartHeight * (1 - (point.low - minPrice) / priceRange);
        
        const isGreen = point.close >= point.open;
        const color = isGreen ? 'rgb(34, 197, 94)' : 'rgb(239, 68, 68)';
        
        return (
          <g key={i}>
            {/* Wick */}
            <line
              x1={x}
              y1={highY}
              x2={x}
              y2={lowY}
              stroke={color}
              strokeWidth="1"
            />
            {/* Body */}
            <rect
              x={x - barWidth * 0.3}
              y={Math.min(openY, closeY)}
              width={barWidth * 0.6}
              height={Math.abs(closeY - openY) || 1}
              fill={color}
            />
          </g>
        );
      })}
    </svg>
  );
};

export const StockAnalysis: React.FC = () => {
  const { symbol } = useParams<{ symbol: string }>();
  const navigate = useNavigate();
  const getStock = useStockStore((state) => state.getStock);
  const isInWatchlist = useStockStore((state) => state.isInWatchlist(symbol || ''));
  const addToWatchlist = useStockStore((state) => state.addToWatchlist);
  const removeFromWatchlist = useStockStore((state) => state.removeFromWatchlist);
  const openTradeModal = useTradeModalStore((state) => state.openTradeModal);
  
  const [newsSort, setNewsSort] = useState<'latest' | 'impact'>('latest');
  
  const stock = useMemo(() => getStock(symbol || ''), [getStock, symbol]);
  
  if (!stock) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">Stock not found</h1>
        <Button onClick={() => navigate('/')}>Back to Market</Button>
      </div>
    );
  }

  const handleWatchlistToggle = () => {
    if (isInWatchlist) {
      removeFromWatchlist(stock.symbol);
    } else {
      addToWatchlist(stock.symbol);
    }
  };

  const news = mockNews[stock.symbol] || [];
  const sortedNews = [...news].sort((a, b) => {
    if (newsSort === 'latest') {
      return b.timestamp - a.timestamp;
    }
    const impactOrder = { HIGH: 3, MEDIUM: 2, LOW: 1 };
    return impactOrder[b.impact] - impactOrder[a.impact];
  });

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl mb-20 md:mb-0">
      {/* Header */}
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-4xl font-bold">{stock.symbol}</h1>
              <Badge variant="outline">{stock.exchange}</Badge>
              <Badge variant="secondary">{stock.sector}</Badge>
            </div>
            <p className="text-xl text-muted-foreground mb-4">{stock.name}</p>
            
            <div className="flex items-baseline gap-4">
              <div className="text-4xl font-bold">{formatCurrency(stock.price)}</div>
              <PriceIndicator
                change={stock.change24h}
                changePercent={stock.changePercent24h}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              variant="success"
              size="lg"
              onClick={() => openTradeModal(stock.symbol, 'BUY')}
            >
              Buy
            </Button>
            <Button
              variant="destructive"
              size="lg"
              onClick={() => openTradeModal(stock.symbol, 'SELL')}
            >
              Sell
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={handleWatchlistToggle}
            >
              <Star className={`h-4 w-4 mr-2 ${isInWatchlist ? 'fill-yellow-500 text-yellow-500' : ''}`} />
              {isInWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
            </Button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Market Cap</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatMarketCap(stock.marketCap)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Volume (24h)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatVolume(stock.volume24h)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">High (24h)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(stock.high24h)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Low (24h)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(stock.low24h)}</div>
          </CardContent>
        </Card>
      </div>

      {/* Chart and News */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Price Chart (60 Days)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <CandlestickChart data={stock.priceHistory} />
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>News Feed</CardTitle>
                <select
                  value={newsSort}
                  onChange={(e) => setNewsSort(e.target.value as 'latest' | 'impact')}
                  className="text-sm bg-background border border-input rounded px-2 py-1"
                >
                  <option value="latest">Latest</option>
                  <option value="impact">Impact</option>
                </select>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 max-h-[500px] overflow-y-auto">
              {sortedNews.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">
                  No news available for this stock
                </p>
              ) : (
                sortedNews.map((item) => (
                  <div key={item.id} className="pb-4 border-b last:border-0">
                    <div className="flex items-start gap-2 mb-2">
                      <Badge
                        variant={
                          item.impact === 'HIGH'
                            ? 'destructive'
                            : item.impact === 'MEDIUM'
                            ? 'default'
                            : 'secondary'
                        }
                      >
                        {item.impact}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {formatTimestamp(item.timestamp)}
                      </span>
                    </div>
                    <h4 className="font-semibold text-sm mb-1">{item.title}</h4>
                    <p className="text-xs text-muted-foreground mb-2">{item.summary}</p>
                    <div className="text-xs text-muted-foreground">
                      Source: {item.source}
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Floating Trade Bar (Mobile) */}
      <div className="md:hidden fixed bottom-16 left-0 right-0 bg-background border-t border-border p-4 flex gap-2">
        <Button
          variant="success"
          className="flex-1"
          onClick={() => openTradeModal(stock.symbol, 'BUY')}
        >
          Buy
        </Button>
        <Button
          variant="destructive"
          className="flex-1"
          onClick={() => openTradeModal(stock.symbol, 'SELL')}
        >
          Sell
        </Button>
      </div>
    </div>
  );
};
