import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { PriceIndicator } from '@/components/PriceIndicator';
import { usePortfolioStore, useStockStore, useTradeModalStore } from '@/store';
import { formatCurrency, formatNumber, formatDate, getPriceChangeColor } from '@/lib/utils';
import { currentUser, mockTrades, mockWatchlists } from '@/data/users';

export const PortfolioPage: React.FC = () => {
  const { username } = useParams<{ username: string }>();
  const navigate = useNavigate();
  const openTradeModal = useTradeModalStore((state) => state.openTradeModal);
  const getStock = useStockStore((state) => state.getStock);
  
  const holdings = usePortfolioStore((state) => state.holdings);
  const buyingPower = usePortfolioStore((state) => state.buyingPower);
  const totalEquity = usePortfolioStore((state) => state.totalEquity);
  const dailyPL = usePortfolioStore((state) => state.dailyPL);
  const dailyPLPercent = usePortfolioStore((state) => state.dailyPLPercent);

  const [activeTab, setActiveTab] = useState('holdings');

  if (username !== currentUser.username) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">User not found</h1>
        <Button onClick={() => navigate('/')}>Back to Market</Button>
      </div>
    );
  }

  const totalPL = holdings.reduce((sum, h) => sum + h.profitLoss, 0);
  const totalCost = holdings.reduce((sum, h) => sum + h.totalCost, 0);
  const totalValue = holdings.reduce((sum, h) => sum + h.totalValue, 0);

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl mb-20 md:mb-0">
      {/* Header */}
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">{currentUser.displayName}</h1>
            <Badge variant="outline" className="text-sm">
              {currentUser.investorStatus}
            </Badge>
          </div>
        </div>

        {/* Account Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Equity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(totalEquity)}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Daily P&L
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${getPriceChangeColor(dailyPL)}`}>
                {dailyPL >= 0 ? '+' : ''}
                {formatCurrency(dailyPL)}
              </div>
              <div className={`text-sm ${getPriceChangeColor(dailyPL)}`}>
                {dailyPLPercent >= 0 ? '+' : ''}
                {formatNumber(dailyPLPercent)}%
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Buying Power
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(buyingPower)}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Win Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{currentUser.winRate}%</div>
              <div className="text-sm text-muted-foreground">
                {currentUser.totalTrades} trades
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-6">
          <TabsTrigger value="holdings">Current Holdings</TabsTrigger>
          <TabsTrigger value="history">Trade History</TabsTrigger>
          <TabsTrigger value="watchlists">Watchlists</TabsTrigger>
          <TabsTrigger value="analytics">Performance Analytics</TabsTrigger>
        </TabsList>

        {/* Holdings Tab */}
        <TabsContent value="holdings" className="space-y-4">
          {holdings.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No holdings yet</p>
              <Button onClick={() => navigate('/')}>Explore Market</Button>
            </div>
          ) : (
            <>
              {holdings.map((holding) => {
                const stock = getStock(holding.symbol);
                return (
                  <Card key={holding.symbol} className="p-4 hover:bg-accent/50 transition-colors">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-xl font-bold">{holding.symbol}</h3>
                          {stock && (
                            <Badge variant="outline" className="text-xs">
                              {stock.sector}
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {holding.quantity} shares @ avg {formatCurrency(holding.averagePrice)}
                        </p>
                      </div>

                      <div className="text-right">
                        <div className="text-lg font-bold mb-1">
                          {formatCurrency(holding.totalValue)}
                        </div>
                        <PriceIndicator
                          change={holding.profitLoss}
                          changePercent={holding.profitLossPercent}
                          showIcon={false}
                          className="text-sm"
                        />
                      </div>

                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="success"
                          onClick={() => openTradeModal(holding.symbol, 'BUY')}
                        >
                          Buy
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => openTradeModal(holding.symbol, 'SELL')}
                        >
                          Sell
                        </Button>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </>
          )}
        </TabsContent>

        {/* Trade History Tab */}
        <TabsContent value="history" className="space-y-4">
          {mockTrades.map((trade) => (
            <Card key={trade.id} className="p-4">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant={trade.side === 'BUY' ? 'success' : 'destructive'}>
                      {trade.side}
                    </Badge>
                    <span className="font-bold text-lg">{trade.symbol}</span>
                    <Badge variant="outline">{trade.orderType}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {trade.quantity} shares @ {formatCurrency(trade.price)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatDate(trade.timestamp)}
                  </p>
                </div>

                <div className="text-right">
                  <div className="text-xl font-bold">{formatCurrency(trade.totalAmount)}</div>
                  <Badge
                    variant={trade.status === 'FILLED' ? 'success' : 'secondary'}
                    className="mt-1"
                  >
                    {trade.status}
                  </Badge>
                </div>
              </div>

              {/* Fill Details */}
              {trade.fills.length > 0 && (
                <div className="border-t pt-3 space-y-2">
                  <p className="text-xs font-semibold text-muted-foreground mb-2">
                    Fill Details ({trade.fills.length} fills)
                  </p>
                  {trade.fills.map((fill) => (
                    <div
                      key={fill.fillId}
                      className="flex items-center justify-between text-xs bg-muted/50 p-2 rounded"
                    >
                      <span>
                        {fill.quantity} @ {formatCurrency(fill.price)}
                      </span>
                      <span className="text-muted-foreground">
                        Fee: {formatCurrency(fill.fee)}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {trade.notes && (
                <div className="border-t pt-3 mt-3">
                  <p className="text-xs font-semibold text-muted-foreground mb-1">Notes:</p>
                  <p className="text-sm">{trade.notes}</p>
                </div>
              )}
            </Card>
          ))}
        </TabsContent>

        {/* Watchlists Tab */}
        <TabsContent value="watchlists" className="space-y-6">
          {mockWatchlists.map((watchlist) => (
            <Card key={watchlist.id}>
              <CardHeader>
                <CardTitle>{watchlist.name}</CardTitle>
                <p className="text-sm text-muted-foreground">
                  {watchlist.symbols.length} stocks • Created {formatDate(watchlist.createdAt)}
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {watchlist.symbols.map((symbol) => {
                    const stock = getStock(symbol);
                    if (!stock) return null;
                    return (
                      <div
                        key={symbol}
                        className="flex items-center justify-between p-3 bg-muted rounded cursor-pointer hover:bg-accent transition-colors"
                        onClick={() => navigate(`/stock/${symbol}`)}
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-bold">{symbol}</span>
                          <span className="text-sm text-muted-foreground">{stock.name}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="font-semibold">{formatCurrency(stock.price)}</span>
                          <PriceIndicator
                            change={stock.change24h}
                            changePercent={stock.changePercent24h}
                            showIcon={false}
                            className="text-sm"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Portfolio Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Cost Basis</span>
                  <span className="font-bold">{formatCurrency(totalCost)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Current Value</span>
                  <span className="font-bold">{formatCurrency(totalValue)}</span>
                </div>
                <div className="flex justify-between pt-3 border-t">
                  <span className="text-muted-foreground">Total P&L</span>
                  <span className={`font-bold ${getPriceChangeColor(totalPL)}`}>
                    {totalPL >= 0 ? '+' : ''}
                    {formatCurrency(totalPL)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Return %</span>
                  <span className={`font-bold ${getPriceChangeColor(totalPL)}`}>
                    {totalPL >= 0 ? '+' : ''}
                    {formatNumber((totalPL / totalCost) * 100)}%
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Trading Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Trades</span>
                  <span className="font-bold">{currentUser.totalTrades}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Win Rate</span>
                  <span className="font-bold text-success">{currentUser.winRate}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Active Positions</span>
                  <span className="font-bold">{holdings.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Investor Type</span>
                  <Badge variant="outline">{currentUser.investorStatus}</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
