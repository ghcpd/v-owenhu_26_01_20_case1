import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { usePortfolioStore } from '@/store/portfolioStore';
import { useStockStore } from '@/store/stockStore';
import { formatCurrency, parseMarkdown } from '@/lib/utils';
import type { TradeSide, OrderType } from '@/types';
import { Loader2, TrendingUp, TrendingDown, Info } from 'lucide-react';

export const OrderModal: React.FC = () => {
  const {
    isOrderModalOpen,
    closeOrderModal,
    selectedSymbol,
    selectedSide,
    setSelectedSide,
    executeOrder,
    pendingOrder,
    user,
  } = usePortfolioStore();
  const { getStock } = useStockStore();

  const [quantity, setQuantity] = useState<string>('1');
  const [orderType, setOrderType] = useState<OrderType>('MARKET');
  const [limitPrice, setLimitPrice] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [showPreview, setShowPreview] = useState(false);

  const stock = selectedSymbol ? getStock(selectedSymbol) : undefined;
  const holding = user.holdings.find((h) => h.symbol === selectedSymbol);

  useEffect(() => {
    if (stock && isOrderModalOpen) {
      setLimitPrice(stock.price.toFixed(2));
      setQuantity('1');
      setNotes('');
    }
  }, [stock, isOrderModalOpen]);

  if (!stock || !selectedSymbol) return null;

  const qty = parseInt(quantity, 10) || 0;
  const price = orderType === 'MARKET' ? stock.price : parseFloat(limitPrice) || 0;
  const orderValue = qty * price;
  const fee = orderValue * 0.001;
  const total = selectedSide === 'BUY' ? orderValue + fee : orderValue - fee;

  const canBuy = user.portfolio.buyingPower >= total && qty > 0;
  const canSell = holding ? holding.quantity >= qty && qty > 0 : false;
  const canExecute = selectedSide === 'BUY' ? canBuy : canSell;

  const handleExecute = () => {
    executeOrder(
      selectedSymbol,
      selectedSide,
      qty,
      price,
      orderType,
      orderType === 'LIMIT' ? price : null,
      notes
    );
  };

  return (
    <Dialog open={isOrderModalOpen} onOpenChange={closeOrderModal}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {selectedSide === 'BUY' ? (
              <TrendingUp className="h-5 w-5 text-success" />
            ) : (
              <TrendingDown className="h-5 w-5 text-destructive" />
            )}
            Trade {stock.symbol}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Buy/Sell Toggle */}
          <Tabs value={selectedSide} onValueChange={(v) => setSelectedSide(v as TradeSide)}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger
                value="BUY"
                className="data-[state=active]:bg-success data-[state=active]:text-success-foreground"
              >
                Buy
              </TabsTrigger>
              <TabsTrigger
                value="SELL"
                className="data-[state=active]:bg-destructive data-[state=active]:text-destructive-foreground"
              >
                Sell
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Stock Info */}
          <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
            <div>
              <p className="font-semibold">{stock.symbol}</p>
              <p className="text-sm text-muted-foreground">{stock.name}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold">{formatCurrency(stock.price)}</p>
              <p
                className={
                  stock.changePercent >= 0 ? 'text-success text-sm' : 'text-destructive text-sm'
                }
              >
                {stock.changePercent >= 0 ? '+' : ''}
                {stock.changePercent.toFixed(2)}%
              </p>
            </div>
          </div>

          {/* Order Type */}
          <div className="space-y-2">
            <Label>Order Type</Label>
            <Select value={orderType} onValueChange={(v) => setOrderType(v as OrderType)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="MARKET">Market Order</SelectItem>
                <SelectItem value="LIMIT">Limit Order</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Quantity */}
          <div className="space-y-2">
            <Label htmlFor="quantity">Quantity</Label>
            <Input
              id="quantity"
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="Enter quantity"
            />
            {selectedSide === 'SELL' && holding && (
              <p className="text-xs text-muted-foreground">
                Available: {holding.quantity} shares
              </p>
            )}
          </div>

          {/* Limit Price */}
          {orderType === 'LIMIT' && (
            <div className="space-y-2">
              <Label htmlFor="limitPrice">Limit Price</Label>
              <Input
                id="limitPrice"
                type="number"
                step="0.01"
                value={limitPrice}
                onChange={(e) => setLimitPrice(e.target.value)}
                placeholder="Enter limit price"
              />
            </div>
          )}

          {/* Notes with Markdown */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="notes">Trade Notes (Markdown supported)</Label>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowPreview(!showPreview)}
                className="h-6 text-xs"
              >
                {showPreview ? 'Edit' : 'Preview'}
              </Button>
            </div>
            {showPreview ? (
              <div
                className="min-h-[80px] p-3 bg-muted rounded-md text-sm"
                dangerouslySetInnerHTML={{ __html: parseMarkdown(notes) || '<em>No notes</em>' }}
              />
            ) : (
              <Textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add notes... Use **bold** or *italic*"
                className="min-h-[80px]"
              />
            )}
          </div>

          {/* Order Summary */}
          <div className="space-y-2 p-3 bg-muted rounded-lg">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Order Value</span>
              <span>{formatCurrency(orderValue)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Est. Fee (0.1%)</span>
              <span>{formatCurrency(fee)}</span>
            </div>
            <div className="flex justify-between font-semibold border-t border-border pt-2">
              <span>Total {selectedSide === 'BUY' ? 'Cost' : 'Credit'}</span>
              <span className={selectedSide === 'BUY' ? 'text-destructive' : 'text-success'}>
                {formatCurrency(total)}
              </span>
            </div>
          </div>

          {/* Buying Power Info */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Info className="h-4 w-4" />
            <span>Buying Power: {formatCurrency(user.portfolio.buyingPower)}</span>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={closeOrderModal} disabled={pendingOrder}>
            Cancel
          </Button>
          <Button
            variant={selectedSide === 'BUY' ? 'success' : 'destructive'}
            onClick={handleExecute}
            disabled={!canExecute || pendingOrder}
          >
            {pendingOrder ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                {selectedSide === 'BUY' ? 'Buy' : 'Sell'} {qty} {stock.symbol}
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
