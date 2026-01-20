import React from 'react';
import { X } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useTradeModalStore, useStockStore, usePortfolioStore } from '@/store';
import { formatCurrency } from '@/lib/utils';
import { TradeSide, OrderType } from '@/types';

export const TradeModal: React.FC = () => {
  const isOpen = useTradeModalStore((state) => state.isOpen);
  const tradeState = useTradeModalStore((state) => state.tradeState);
  const closeTradeModal = useTradeModalStore((state) => state.closeTradeModal);
  const updateTradeState = useTradeModalStore((state) => state.updateTradeState);
  const resetTradeState = useTradeModalStore((state) => state.resetTradeState);
  
  const getStock = useStockStore((state) => state.getStock);
  const executeTrade = usePortfolioStore((state) => state.executeTrade);
  const buyingPower = usePortfolioStore((state) => state.buyingPower);

  const stock = getStock(tradeState.symbol);

  const handleClose = () => {
    closeTradeModal();
    setTimeout(resetTradeState, 300);
  };

  const handleSideChange = (side: TradeSide) => {
    updateTradeState({ side });
  };

  const handleOrderTypeChange = (orderType: OrderType) => {
    updateTradeState({ 
      orderType,
      limitPrice: orderType === 'LIMIT' ? stock?.price : undefined 
    });
  };

  const handleExecuteTrade = () => {
    if (!stock || !tradeState.side || tradeState.quantity <= 0) return;

    const price = tradeState.orderType === 'LIMIT' && tradeState.limitPrice 
      ? tradeState.limitPrice 
      : stock.price;

    executeTrade(stock.symbol, tradeState.side, tradeState.quantity, price);
    handleClose();
  };

  if (!stock) return null;

  const totalAmount = tradeState.quantity * (
    tradeState.orderType === 'LIMIT' && tradeState.limitPrice 
      ? tradeState.limitPrice 
      : stock.price
  );

  const canAfford = tradeState.side === 'BUY' ? totalAmount <= buyingPower : true;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>Quick Trade</DialogTitle>
            <Button variant="ghost" size="icon" onClick={handleClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          {/* Stock Info */}
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div>
              <div className="font-bold text-lg">{stock.symbol}</div>
              <div className="text-sm text-muted-foreground">{stock.name}</div>
            </div>
            <div className="text-right">
              <div className="font-bold text-lg">{formatCurrency(stock.price)}</div>
              <Badge variant={stock.changePercent24h >= 0 ? 'success' : 'destructive'}>
                {stock.changePercent24h >= 0 ? '+' : ''}
                {stock.changePercent24h.toFixed(2)}%
              </Badge>
            </div>
          </div>

          {/* Buy/Sell Toggle */}
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant={tradeState.side === 'BUY' ? 'success' : 'outline'}
              onClick={() => handleSideChange('BUY')}
              className="font-semibold"
            >
              BUY
            </Button>
            <Button
              variant={tradeState.side === 'SELL' ? 'destructive' : 'outline'}
              onClick={() => handleSideChange('SELL')}
              className="font-semibold"
            >
              SELL
            </Button>
          </div>

          {/* Order Type */}
          <div>
            <label className="text-sm font-medium mb-2 block">Order Type</label>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant={tradeState.orderType === 'MARKET' ? 'default' : 'outline'}
                onClick={() => handleOrderTypeChange('MARKET')}
              >
                Market
              </Button>
              <Button
                variant={tradeState.orderType === 'LIMIT' ? 'default' : 'outline'}
                onClick={() => handleOrderTypeChange('LIMIT')}
              >
                Limit
              </Button>
            </div>
          </div>

          {/* Limit Price */}
          {tradeState.orderType === 'LIMIT' && (
            <div>
              <label className="text-sm font-medium mb-2 block">Limit Price</label>
              <Input
                type="number"
                step="0.01"
                value={tradeState.limitPrice || stock.price}
                onChange={(e) => updateTradeState({ limitPrice: parseFloat(e.target.value) })}
                placeholder="Enter limit price"
              />
            </div>
          )}

          {/* Quantity */}
          <div>
            <label className="text-sm font-medium mb-2 block">Quantity</label>
            <Input
              type="number"
              min="1"
              step="1"
              value={tradeState.quantity}
              onChange={(e) => updateTradeState({ quantity: parseInt(e.target.value) || 1 })}
              placeholder="Enter quantity"
            />
          </div>

          {/* Notes */}
          <div>
            <label className="text-sm font-medium mb-2 block">Notes (Optional)</label>
            <Textarea
              value={tradeState.notes || ''}
              onChange={(e) => updateTradeState({ notes: e.target.value })}
              placeholder="Add trade notes in **Markdown** format..."
              rows={3}
            />
          </div>

          {/* Summary */}
          <div className="p-3 bg-muted rounded-lg space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Total Amount:</span>
              <span className="font-bold">{formatCurrency(totalAmount)}</span>
            </div>
            {tradeState.side === 'BUY' && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Buying Power:</span>
                <span className={canAfford ? 'text-success' : 'text-destructive'}>
                  {formatCurrency(buyingPower)}
                </span>
              </div>
            )}
          </div>

          {/* Execute Button */}
          <Button
            className="w-full font-semibold"
            variant={tradeState.side === 'BUY' ? 'success' : 'destructive'}
            onClick={handleExecuteTrade}
            disabled={!tradeState.side || tradeState.quantity <= 0 || !canAfford}
          >
            {!tradeState.side && 'Select BUY or SELL'}
            {tradeState.side === 'BUY' && (canAfford ? `Buy ${tradeState.quantity} Shares` : 'Insufficient Buying Power')}
            {tradeState.side === 'SELL' && `Sell ${tradeState.quantity} Shares`}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
