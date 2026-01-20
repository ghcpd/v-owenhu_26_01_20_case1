import { useState } from 'react';
import { marked } from 'marked';
import { TradeSide } from '@data/types';
import { cn } from '../utils/cn';

interface OrderModalProps {
  open: boolean;
  symbol: string;
  side: TradeSide;
  onClose: () => void;
  onSubmit: (payload: { price: number; size: number; side: TradeSide; note?: string }) => void;
}

export const OrderModal = ({ open, symbol, side, onClose, onSubmit }: OrderModalProps) => {
  const [price, setPrice] = useState(0);
  const [size, setSize] = useState(10);
  const [note, setNote] = useState('');

  if (!open) return null;

  const preview = marked.parse(note || '*No notes*');

  return (
    <div className="order-modal-backdrop" onClick={onClose}>
      <div className="order-modal" onClick={e => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">{side} {symbol}</p>
            <h3 className="text-xl font-bold">Quick Order</h3>
          </div>
          <button className="text-slate-400 hover:text-white" onClick={onClose}>✕</button>
        </div>
        <div className="grid gap-3">
          <label className="text-sm text-slate-300">Limit / Market Price</label>
          <input
            type="number"
            className="input"
            placeholder="Enter price"
            value={price || ''}
            onChange={e => setPrice(Number(e.target.value))}
          />
          <label className="text-sm text-slate-300">Size (shares)</label>
          <input
            type="number"
            className="input"
            value={size}
            onChange={e => setSize(Number(e.target.value))}
          />
          <label className="text-sm text-slate-300">Notes (Markdown)</label>
          <textarea
            className="input min-h-[90px]"
            value={note}
            onChange={e => setNote(e.target.value)}
            placeholder="Example: **Scalp** breakout above VWAP"
          />
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3 text-sm" dangerouslySetInnerHTML={{ __html: preview }} />
          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-slate-400">Optimistic update enabled</span>
            <div className="flex gap-2">
              <button className="btn" onClick={onClose}>Cancel</button>
              <button
                className={cn('btn', side === 'BUY' ? 'bg-gain/20 text-gain' : 'bg-loss/20 text-loss')}
                onClick={() => onSubmit({ price, size, side, note })}
              >
                {side} {symbol}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
