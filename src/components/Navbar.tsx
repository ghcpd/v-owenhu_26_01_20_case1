import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, TrendingUp, User, Home, BarChart3 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useStockStore } from '@/store';
import { formatCurrency, getPriceChangeColor } from '@/lib/utils';
import { currentUser } from '@/data/users';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const stocks = useStockStore((state) => state.stocks);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [isSearchFocused, setIsSearchFocused] = React.useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsSearchFocused(false);
    }
  };

  // Duplicate stocks for seamless infinite scroll
  const tickerStocks = [...stocks, ...stocks];

  return (
    <>
      {/* Ticker Tape */}
      <div className="bg-secondary border-b border-border overflow-hidden">
        <div className="flex animate-ticker-scroll">
          {tickerStocks.map((stock, index) => (
            <div
              key={`${stock.symbol}-${index}`}
              className="flex items-center gap-2 px-4 py-2 whitespace-nowrap cursor-pointer hover:bg-accent/50 transition-colors"
              onClick={() => navigate(`/stock/${stock.symbol}`)}
            >
              <span className="font-semibold">{stock.symbol}</span>
              <span className="text-sm">{formatCurrency(stock.price)}</span>
              <span className={`text-xs ${getPriceChangeColor(stock.changePercent24h)}`}>
                {stock.changePercent24h >= 0 ? '+' : ''}
                {stock.changePercent24h.toFixed(2)}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 font-bold text-xl">
              <TrendingUp className="h-6 w-6 text-primary" />
              <span className="hidden md:inline">StockPulse Terminal</span>
              <span className="md:hidden">SPT</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-2">
              <Link to="/">
                <Button variant="ghost" size="sm">
                  <Home className="h-4 w-4 mr-2" />
                  Market
                </Button>
              </Link>
              <Link to={`/portfolio/${currentUser.username}`}>
                <Button variant="ghost" size="sm">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Portfolio
                </Button>
              </Link>
            </div>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search stocks (e.g., AAPL, TSLA)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                  className={`pl-10 transition-all ${isSearchFocused ? 'ring-2 ring-primary' : ''}`}
                />
              </div>
            </form>

            {/* User Profile */}
            <Link to={`/portfolio/${currentUser.username}`}>
              <Button variant="ghost" size="icon" className="rounded-full">
                <User className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-background border-t border-border">
        <div className="flex items-center justify-around px-4 py-3">
          <Link to="/">
            <Button variant="ghost" size="sm" className="flex-col h-auto py-2">
              <Home className="h-5 w-5" />
              <span className="text-xs mt-1">Market</span>
            </Button>
          </Link>
          <Link to="/search">
            <Button variant="ghost" size="sm" className="flex-col h-auto py-2">
              <Search className="h-5 w-5" />
              <span className="text-xs mt-1">Search</span>
            </Button>
          </Link>
          <Link to={`/portfolio/${currentUser.username}`}>
            <Button variant="ghost" size="sm" className="flex-col h-auto py-2">
              <BarChart3 className="h-5 w-5" />
              <span className="text-xs mt-1">Portfolio</span>
            </Button>
          </Link>
          <Link to={`/portfolio/${currentUser.username}`}>
            <Button variant="ghost" size="sm" className="flex-col h-auto py-2">
              <User className="h-5 w-5" />
              <span className="text-xs mt-1">Profile</span>
            </Button>
          </Link>
        </div>
      </div>
    </>
  );
};
