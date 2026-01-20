import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useStockStore } from '@/store/stockStore';
import { cn, highlightMatch } from '@/lib/utils';

interface SearchBarProps {
  className?: string;
  expanded?: boolean;
  onExpand?: () => void;
  onCollapse?: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  className,
  expanded = false,
  onExpand,
  onCollapse,
}) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { stocks } = useStockStore();

  const filteredStocks = query.length > 0
    ? stocks.filter(
        (s) =>
          s.symbol.toLowerCase().includes(query.toLowerCase()) ||
          s.name.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 8)
    : [];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
        if (onCollapse && expanded) {
          onCollapse();
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [expanded, onCollapse]);

  const handleFocus = () => {
    setIsFocused(true);
    setShowSuggestions(true);
    if (onExpand) onExpand();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
      setShowSuggestions(false);
      setQuery('');
    }
  };

  const handleSelectStock = (symbol: string) => {
    navigate(`/stock/${symbol}`);
    setShowSuggestions(false);
    setQuery('');
  };

  const HighlightedText: React.FC<{ text: string; query: string }> = ({ text, query: q }) => {
    const result = highlightMatch(text, q);
    if (!result) return <>{text}</>;
    return (
      <>
        {result.before}
        <span className="bg-yellow-500/30 text-foreground font-medium">{result.match}</span>
        {result.after}
      </>
    );
  };

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={handleFocus}
            placeholder="Search stocks..."
            className={cn(
              'pl-10 pr-10 transition-all duration-200',
              isFocused || expanded ? 'w-full md:w-80' : 'w-full md:w-48'
            )}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <X className="h-4 w-4 text-muted-foreground hover:text-foreground" />
            </button>
          )}
        </div>
      </form>

      {/* Suggestions Dropdown */}
      {showSuggestions && filteredStocks.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-lg shadow-lg z-50 overflow-hidden">
          {filteredStocks.map((stock) => (
            <button
              key={stock.symbol}
              onClick={() => handleSelectStock(stock.symbol)}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-accent transition-colors text-left"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-foreground">
                    <HighlightedText text={stock.symbol} query={query} />
                  </span>
                  <Badge variant="outline" className="text-xs">
                    {stock.exchange}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  <HighlightedText text={stock.name} query={query} />
                </p>
              </div>
              <div className="text-right">
                <p className="font-medium">${stock.price.toFixed(2)}</p>
                <p
                  className={cn(
                    'text-xs',
                    stock.changePercent >= 0 ? 'text-success' : 'text-destructive'
                  )}
                >
                  {stock.changePercent >= 0 ? '+' : ''}
                  {stock.changePercent.toFixed(2)}%
                </p>
              </div>
            </button>
          ))}
          <div className="px-4 py-2 border-t border-border bg-muted/50">
            <button
              onClick={handleSubmit as unknown as () => void}
              className="text-sm text-primary hover:underline"
            >
              Search for &quot;{query}&quot;
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
