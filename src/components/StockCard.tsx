import { Link } from 'react-router-dom';
import { BookmarkPlus, BookmarkCheck } from 'lucide-react';
import { Stock } from '@data/types';
import { useMarketStore } from '@store/useMarketStore';
import { Sparkline } from './Sparkline';
import { PriceIndicator } from './PriceIndicator';
import { cn } from '../utils/cn';

interface StockCardProps {
  stock: Stock;
}

export const StockCard = ({ stock }: StockCardProps) => {
  const watchlist = useMarketStore(state => state.watchlist);
  const toggleWatch = useMarketStore(state => state.toggleWatch);
  const watched = watchlist.has(stock.symbol);
  return (
    <div className="card flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h3 className="text-lg font-semibold">{stock.symbol}</h3>
            <span className="text-sm text-slate-400">{stock.name}</span>
          </div>
          <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">
            <span className="badge">{stock.sector}</span>
            <span className="badge bg-slate-900">{stock.exchange}</span>
          </div>
        </div>
        <button
          className={cn('rounded-full border p-2', watched ? 'border-gain/50 bg-gain/10 text-gain' : 'border-slate-700 text-slate-300')}
          onClick={() => toggleWatch(stock.symbol)}
          aria-label="toggle watch"
        >
          {watched ? <BookmarkCheck className="h-4 w-4" /> : <BookmarkPlus className="h-4 w-4" />}
        </button>
      </div>
      <div className="flex items-center justify-between">
        <PriceIndicator price={stock.price} change={stock.change24h} />
        <div className="text-right text-sm text-slate-400">
          <div>Market Cap</div>
          <div className="font-semibold text-slate-200">${(stock.marketCap / 1e9).toFixed(1)}B</div>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <Sparkline values={stock.history.map(h => h.close)} />
        <Link to={`/stock/${stock.symbol}`} className="btn">Open</Link>
      </div>
    </div>
  );
};
