import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, User, Sparkles } from 'lucide-react';
import { useMarketStore } from '@store/useMarketStore';
import { TickerTape } from './TickerTape';
import { useDebounce } from '@hooks/useDebounce';

export const Navbar = () => {
  const navigate = useNavigate();
  const stocks = useMarketStore(state => state.stocks);
  const [query, setQuery] = useState('');
  const debounced = useDebounce(query, 150);
  const suggestions = useMemo(() => {
    if (!debounced) return [];
    const q = debounced.toLowerCase();
    return stocks.filter(s => s.symbol.toLowerCase().includes(q) || s.name.toLowerCase().includes(q)).slice(0, 6);
  }, [debounced, stocks]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800 bg-background/90 backdrop-blur">
      <div className="container flex flex-col gap-3 py-4">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold">
            <Sparkles className="h-5 w-5 text-gain" /> StockPulse Terminal
          </Link>
          <form onSubmit={onSubmit} className="relative flex-1">
            <div className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 focus-within:border-slate-500">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                className="input w-full border-0 bg-transparent p-0"
                placeholder="Search tickers, companies..."
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
            </div>
            {suggestions.length > 0 && (
              <div className="absolute left-0 right-0 mt-2 rounded-xl border border-slate-800 bg-panel shadow-lg">
                {suggestions.map(s => (
                  <button
                    type="button"
                    key={s.symbol}
                    onClick={() => navigate(`/stock/${s.symbol}`)}
                    className="flex w-full items-center justify-between px-4 py-2 text-sm hover:bg-slate-800"
                  >
                    <span className="font-semibold text-slate-100">
                      {s.symbol}
                      <span className="ml-2 text-xs text-slate-400">{s.name}</span>
                    </span>
                    <span className={s.change24h >= 0 ? 'text-gain' : 'text-loss'}>{s.change24h.toFixed(2)}%</span>
                  </button>
                ))}
              </div>
            )}
          </form>
          <div className="hidden items-center gap-3 rounded-full border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-300 lg:flex">
            <span className="live-dot" /> Markets open
          </div>
          <button className="btn hidden lg:inline-flex" onClick={() => navigate('/portfolio/arielle')}>
            <User className="mr-2 h-4 w-4" /> Profile
          </button>
        </div>
        <TickerTape />
      </div>
    </header>
  );
};
