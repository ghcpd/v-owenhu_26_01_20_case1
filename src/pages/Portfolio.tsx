import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, TrendingUp, TrendingDown, Wallet, Target, Award, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { usePortfolioStore } from '@/store/portfolioStore';
import { getUserByUsername } from '@/data/users';
import { formatCurrency, formatPercent, cn } from '@/lib/utils';
import type { Holding, Trade } from '@/types';

export const Portfolio: React.FC = () => {
  const { username } = useParams<{ username: string }>();
  const { user: currentUser } = usePortfolioStore();

  // Use current user if viewing their own portfolio, otherwise load from mock data
  const user = username === currentUser.username ? currentUser : getUserByUsername(username || '');

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">User Not Found</h1>
        <p className="text-muted-foreground mb-6">
          The user &quot;{username}&quot; could not be found.
        </p>
        <Link to="/">
          <Button>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Markets
          </Button>
        </Link>
      </div>
    );
  }

  const stats = [
    {
      label: 'Total Equity',
      value: formatCurrency(user.portfolio.totalEquity),
      icon: Wallet,
      color: 'text-primary',
    },
    {
      label: 'Day P&L',
      value: formatCurrency(user.portfolio.dayPnl),
      subValue: formatPercent(user.portfolio.dayPnlPercent),
      icon: user.portfolio.dayPnl >= 0 ? TrendingUp : TrendingDown,
      color: user.portfolio.dayPnl >= 0 ? 'text-success' : 'text-destructive',
    },
    {
      label: 'Buying Power',
      value: formatCurrency(user.portfolio.buyingPower),
      icon: Target,
      color: 'text-primary',
    },
    {
      label: 'Win Rate',
      value: `${user.portfolio.winRate}%`,
      subValue: `${user.portfolio.totalTrades} trades`,
      icon: Award,
      color: 'text-primary',
    },
  ];

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      {/* Profile Header */}
      <div className="mb-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-2xl font-bold text-primary">
            {user.displayName.charAt(0)}
          </div>
          <div>
            <h1 className="text-2xl font-bold">{user.displayName}</h1>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="secondary">{user.investorStatus}</Badge>
              <span className="text-sm text-muted-foreground">@{user.username}</span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label}>
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">{stat.label}</span>
                    <Icon className={cn('h-4 w-4', stat.color)} />
                  </div>
                  <p className={cn('text-xl font-bold', stat.color)}>{stat.value}</p>
                  {stat.subValue && (
                    <p className="text-xs text-muted-foreground">{stat.subValue}</p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Content Tabs */}
      <Tabs defaultValue="holdings">
        <TabsList className="mb-4">
          <TabsTrigger value="holdings">Holdings</TabsTrigger>
          <TabsTrigger value="history">Trade History</TabsTrigger>
          <TabsTrigger value="watchlists">Watchlists</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Holdings Tab */}
        <TabsContent value="holdings">
          <Card>
            <CardHeader>
              <CardTitle>Current Holdings</CardTitle>
            </CardHeader>
            <CardContent>
              {user.holdings.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  No holdings yet. Start trading to build your portfolio!
                </p>
              ) : (
                <div className="space-y-4">
                  {/* Header */}
                  <div className="hidden md:grid md:grid-cols-6 gap-4 text-sm font-medium text-muted-foreground pb-2 border-b">
                    <span>Symbol</span>
                    <span className="text-right">Shares</span>
                    <span className="text-right">Avg Cost</span>
                    <span className="text-right">Current</span>
                    <span className="text-right">Market Value</span>
                    <span className="text-right">P&L</span>
                  </div>

                  {/* Holdings List */}
                  {user.holdings.map((holding: Holding) => (
                    <Link
                      key={holding.symbol}
                      to={`/stock/${holding.symbol}`}
                      className="block"
                    >
                      <div className="grid grid-cols-2 md:grid-cols-6 gap-2 md:gap-4 p-3 rounded-lg hover:bg-accent transition-colors">
                        <div className="font-semibold">{holding.symbol}</div>
                        <div className="text-right md:text-right text-muted-foreground md:text-foreground">
                          {holding.quantity}
                        </div>
                        <div className="text-right hidden md:block">
                          {formatCurrency(holding.avgCost)}
                        </div>
                        <div className="text-right hidden md:block">
                          {formatCurrency(holding.currentPrice)}
                        </div>
                        <div className="text-right hidden md:block font-medium">
                          {formatCurrency(holding.marketValue)}
                        </div>
                        <div
                          className={cn(
                            'text-right font-medium',
                            holding.unrealizedPnl >= 0 ? 'text-success' : 'text-destructive'
                          )}
                        >
                          <span className="md:hidden">
                            {formatCurrency(holding.marketValue)} /{' '}
                          </span>
                          {formatCurrency(holding.unrealizedPnl)}
                          <span className="text-xs ml-1">
                            ({formatPercent(holding.unrealizedPnlPercent)})
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}

                  {/* Total */}
                  <div className="border-t pt-4 flex justify-between items-center">
                    <span className="font-semibold">Total Portfolio Value</span>
                    <span className="text-xl font-bold">
                      {formatCurrency(
                        user.holdings.reduce((sum: number, h: Holding) => sum + h.marketValue, 0)
                      )}
                    </span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Trade History Tab */}
        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Trade History</CardTitle>
            </CardHeader>
            <CardContent>
              {user.tradeHistory.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  No trades yet. Make your first trade!
                </p>
              ) : (
                <div className="space-y-4">
                  {user.tradeHistory.map((trade: Trade) => (
                    <div
                      key={trade.tradeId}
                      className="border border-border rounded-lg p-4 hover:bg-accent/50 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <Badge
                            variant={trade.order.side === 'BUY' ? 'success' : 'destructive'}
                          >
                            {trade.order.side}
                          </Badge>
                          <Link
                            to={`/stock/${trade.order.symbol}`}
                            className="font-semibold hover:underline"
                          >
                            {trade.order.symbol}
                          </Link>
                          <Badge variant="outline">{trade.order.orderType}</Badge>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          {formatDate(trade.order.createdAt)}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Quantity</span>
                          <p className="font-medium">{trade.order.quantity}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Avg. Price</span>
                          <p className="font-medium">
                            {trade.order.avgFillPrice
                              ? formatCurrency(trade.order.avgFillPrice)
                              : '-'}
                          </p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Total</span>
                          <p className="font-medium">
                            {formatCurrency(
                              trade.order.quantity * (trade.order.avgFillPrice ?? 0)
                            )}
                          </p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Status</span>
                          <Badge variant="secondary" className="mt-1">
                            {trade.order.status}
                          </Badge>
                        </div>
                      </div>

                      {/* Fill Details */}
                      {trade.order.fills.length > 1 && (
                        <div className="mt-3 pt-3 border-t border-border">
                          <p className="text-xs text-muted-foreground mb-2">
                            Fill Details ({trade.order.fills.length} fills)
                          </p>
                          <div className="space-y-1">
                            {trade.order.fills.map((fill) => (
                              <div
                                key={fill.fillId}
                                className="flex justify-between text-xs text-muted-foreground"
                              >
                                <span>
                                  {fill.quantity} shares @ {formatCurrency(fill.price)}
                                </span>
                                <span>Fee: {formatCurrency(fill.fee)}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Watchlists Tab */}
        <TabsContent value="watchlists">
          <div className="grid gap-4 md:grid-cols-2">
            {user.watchlists.map((watchlist) => (
              <Card key={watchlist.id}>
                <CardHeader>
                  <CardTitle className="text-base">{watchlist.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  {watchlist.items.length === 0 ? (
                    <p className="text-muted-foreground text-sm">No items in this watchlist</p>
                  ) : (
                    <div className="space-y-2">
                      {watchlist.items.map((item) => (
                        <Link
                          key={item.symbol}
                          to={`/stock/${item.symbol}`}
                          className="flex justify-between items-center py-2 px-2 -mx-2 rounded hover:bg-accent transition-colors"
                        >
                          <span className="font-medium">{item.symbol}</span>
                          {item.alertPrice && (
                            <Badge variant="outline" className="text-xs">
                              Alert: {formatCurrency(item.alertPrice)}
                            </Badge>
                          )}
                        </Link>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total P&L</span>
                  <span
                    className={cn(
                      'font-medium',
                      user.portfolio.totalPnl >= 0 ? 'text-success' : 'text-destructive'
                    )}
                  >
                    {formatCurrency(user.portfolio.totalPnl)} (
                    {formatPercent(user.portfolio.totalPnlPercent)})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Win Rate</span>
                  <span className="font-medium">{user.portfolio.winRate}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Avg. Win</span>
                  <span className="font-medium text-success">
                    {formatCurrency(user.portfolio.avgWin)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Avg. Loss</span>
                  <span className="font-medium text-destructive">
                    {formatCurrency(user.portfolio.avgLoss)}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Account Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Cash Balance</span>
                  <span className="font-medium">
                    {formatCurrency(user.portfolio.cashBalance)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Buying Power</span>
                  <span className="font-medium">
                    {formatCurrency(user.portfolio.buyingPower)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Trades</span>
                  <span className="font-medium">{user.portfolio.totalTrades}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Member Since</span>
                  <span className="font-medium">{formatDate(user.joinedAt)}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
