import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { BookmarkPlus, BookmarkCheck, ArrowRightLeft, Activity } from 'lucide-react';
import { useMarketStore } from '@store/useMarketStore';
import { usePortfolioStore } from '@store/usePortfolioStore';
import { CandlestickChart } from '@components/CandlestickChart';
import { PriceIndicator } from '@components/PriceIndicator';
import { QuickTradeBar } from '@components/QuickTradeBar';
import { cn } from '../../utils/cn';

const newsSorts = ['Latest', 'Impact'] as const;
type NewsSort = (typeof newsSorts)[number];

export const StockPage = () => {
  const { symbol = '' } = useParams();
  const stocks = useMarketStore(state => state.stocks);
  const toggleMarketWatch = useMarketStore(state => state.toggleWatch);
  const watchlist = useMarketStore(state => state.watchlist);
  const togglePortfolioWatch = usePortfolioStore(state => state.toggleWatch);
  const [sort, setSort] = useState<NewsSort>('Latest');
  const [quickTrigger, setQuickTrigger] = useState<{ side: 'BUY' | 'SELL'; nonce: number } | undefined>();
  const stock = stocks.find(s => s.symbol === symbol);

  const sortedNews = useMemo(() => {
    if (!stock) return [];
    if (sort === 'Latest') return [...stock.news].sort((a, b) => b.timestamp - a.timestamp);
    return [...stock.news].sort((a, b) => (a.impact > b.impact ? -1 : 1));
  }, [sort, stock]);

  if (!stock) return <div className="container py-10 text-slate-300">Symbol not found.</div>;

  const watched = watchlist.has(stock.symbol);

  return (
    <div className="container mb-24 mt-6 grid gap-6 lg:grid-cols-[2fr,1fr]">
      <div className="card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase text-slate-400">{stock.exchange}</p>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold">{stock.symbol}</h1>
              <span className="text-slate-400">{stock.name}</span>
              <span className="badge">{stock.sector}</span>
            </div>
            <PriceIndicator price={stock.price} change={stock.change24h} />
          </div>
          <div className="flex items-center gap-2">
            <button className="btn bg-gain/20 text-gain" onClick={() => setQuickTrigger({ side: 'BUY', nonce: Date.now() })}>Buy</button>
            <button className="btn bg-loss/20 text-loss" onClick={() => setQuickTrigger({ side: 'SELL', nonce: Date.now() })}>Sell</button>
            <button
              className={cn('btn', watched ? 'bg-slate-800' : '')}
              onClick={() => { toggleMarketWatch(stock.symbol); togglePortfolioWatch(stock.symbol); }}
            >
              {watched ? <BookmarkCheck className="mr-2 h-4 w-4" /> : <BookmarkPlus className="mr-2 h-4 w-4" />} Watch
            </button>
          </div>
        </div>
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap gap-4 text-sm text-slate-300">
            <span>Volatility: <strong className="text-white">{(stock.volatility * 100).toFixed(1)}%</strong></span>
            <span>Market Cap: <strong className="text-white">${(stock.marketCap / 1e9).toFixed(2)}B</strong></span>
            <span>24h Range: <strong className="text-white">${Math.min(...stock.history.map(h => h.low)).toFixed(2)} - ${Math.max(...stock.history.map(h => h.high)).toFixed(2)}</strong></span>
          </div>
          <CandlestickChart data={stock.history.slice(-50)} />
        </div>
      </div>
      <aside className="card flex flex-col gap-4">
        <div className="flex items-center justify-between text-sm">
          <div>
            <p className="text-xs uppercase text-slate-400">Order Flow</p>
            <p className="text-lg font-semibold">Floating Entry Bar</p>
          </div>
          <ArrowRightLeft className="h-5 w-5 text-slate-400" />
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-sm text-slate-300">
          Enter trades instantly with optimistic updates to portfolio balances. Toggle Buy/Sell and confirm in the modal.
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-sm">
          <div className="flex items-center gap-2 text-slate-400"><Activity className="h-4 w-4" /> Analyst Report</div>
          <p className="mt-2 text-slate-200">{stock.symbol} maintains momentum with elevated volume and improving margin profile. Watch breakout above recent high for continuation.</p>
        </div>
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-slate-400">News Feed</div>
          <div className="mt-2 flex gap-2">
            {newsSorts.map(s => (
              <button key={s} className={`tab ${sort === s ? 'tab-active' : 'text-slate-400'}`} onClick={() => setSort(s)}>
                {s}
              </button>
            ))}
          </div>
          <div className="mt-3 space-y-3">
            {sortedNews.map(item => (
              <article key={item.id} className="rounded-lg border border-slate-800 bg-slate-900/60 p-3 text-sm">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className={cn('badge', item.impact === 'high' ? 'bg-loss/10 text-loss' : item.impact === 'medium' ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-800 text-slate-300')}>
                    {item.impact} impact
                  </span>
                  <time>{new Date(item.timestamp).toLocaleTimeString()}</time>
                </div>
                <h4 className="mt-1 text-sm font-semibold text-white">{item.title}</h4>
                <p className="text-slate-300">{item.content}</p>
              </article>
            ))}
          </div>
        </div>
      </aside>
      <QuickTradeBar symbol={stock.symbol} trigger={quickTrigger} />
    </div>
  );
};
