import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { StockItem } from '@/components/StockItem';
import { useStockStore } from '@/store';
import { Sector, Exchange } from '@/types';

export const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const stocks = useStockStore((state) => state.stocks);
  
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [showFilters, setShowFilters] = useState(false);
  
  // Filters
  const [selectedSectors, setSelectedSectors] = useState<Sector[]>([]);
  const [selectedExchanges, setSelectedExchanges] = useState<Exchange[]>([]);
  const [marketCapRange, setMarketCapRange] = useState<'all' | 'mega' | 'large' | 'mid'>('all');
  const [sortBy, setSortBy] = useState<'relevance' | 'price-high' | 'price-low' | 'volatility'>('relevance');

  const sectors: Sector[] = ['Technology', 'Energy', 'Finance', 'Healthcare', 'Consumer', 'Industrial'];
  const exchanges: Exchange[] = ['NASDAQ', 'NYSE'];

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      setSearchParams({ q: query.trim() });
    } else {
      setSearchParams({});
    }
  };

  const toggleSector = (sector: Sector) => {
    setSelectedSectors((prev) =>
      prev.includes(sector) ? prev.filter((s) => s !== sector) : [...prev, sector]
    );
  };

  const toggleExchange = (exchange: Exchange) => {
    setSelectedExchanges((prev) =>
      prev.includes(exchange) ? prev.filter((e) => e !== exchange) : [...prev, exchange]
    );
  };

  const filteredStocks = useMemo(() => {
    let results = stocks;

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      results = results.filter(
        (stock) =>
          stock.symbol.toLowerCase().includes(query) ||
          stock.name.toLowerCase().includes(query) ||
          stock.industry.toLowerCase().includes(query)
      );
    }

    // Sector filter
    if (selectedSectors.length > 0) {
      results = results.filter((stock) => selectedSectors.includes(stock.sector));
    }

    // Exchange filter
    if (selectedExchanges.length > 0) {
      results = results.filter((stock) => selectedExchanges.includes(stock.exchange));
    }

    // Market cap filter
    if (marketCapRange !== 'all') {
      results = results.filter((stock) => {
        if (marketCapRange === 'mega') return stock.marketCap >= 200e9;
        if (marketCapRange === 'large') return stock.marketCap >= 10e9 && stock.marketCap < 200e9;
        if (marketCapRange === 'mid') return stock.marketCap >= 2e9 && stock.marketCap < 10e9;
        return true;
      });
    }

    // Sorting
    if (sortBy === 'price-high') {
      results = [...results].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'price-low') {
      results = [...results].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'volatility') {
      results = [...results].sort((a, b) => Math.abs(b.changePercent24h) - Math.abs(a.changePercent24h));
    }

    return results;
  }, [stocks, searchQuery, selectedSectors, selectedExchanges, marketCapRange, sortBy]);

  // Highlight matching text
  const highlightText = (text: string, query: string) => {
    if (!query.trim()) return text;
    
    const parts = text.split(new RegExp(`(${query})`, 'gi'));
    return (
      <>
        {parts.map((part, i) =>
          part.toLowerCase() === query.toLowerCase() ? (
            <mark key={i} className="bg-primary/30 text-primary-foreground">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </>
    );
  };

  // Instant suggestions
  const suggestions = useMemo(() => {
    if (!searchQuery.trim() || searchQuery.length < 2) return [];
    
    const query = searchQuery.toLowerCase();
    return stocks
      .filter(
        (stock) =>
          stock.symbol.toLowerCase().startsWith(query) ||
          stock.name.toLowerCase().includes(query)
      )
      .slice(0, 5);
  }, [stocks, searchQuery]);

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Search Stocks</h1>
        <p className="text-muted-foreground">
          Find stocks by symbol, company name, or industry
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative mb-6">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by ticker, company name, or industry..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10 h-12 text-lg"
            />
          </div>
          <Button
            variant={showFilters ? 'default' : 'outline'}
            size="lg"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal className="h-5 w-5 md:mr-2" />
            <span className="hidden md:inline">Filters</span>
          </Button>
        </div>

        {/* Instant Suggestions */}
        {suggestions.length > 0 && searchQuery.trim() && (
          <Card className="absolute top-full left-0 right-0 mt-2 z-10 p-2">
            {suggestions.map((stock) => (
              <div
                key={stock.symbol}
                className="p-3 hover:bg-accent rounded cursor-pointer"
                onClick={() => handleSearch(stock.symbol)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-semibold">{highlightText(stock.symbol, searchQuery)}</span>
                    <span className="text-sm text-muted-foreground ml-2">
                      {highlightText(stock.name, searchQuery)}
                    </span>
                  </div>
                  <Badge variant="outline">{stock.exchange}</Badge>
                </div>
              </div>
            ))}
          </Card>
        )}
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <Card className="p-4 mb-6">
          <div className="grid md:grid-cols-4 gap-4">
            {/* Sectors */}
            <div>
              <h3 className="font-semibold mb-2 text-sm">Sectors</h3>
              <div className="flex flex-wrap gap-2">
                {sectors.map((sector) => (
                  <Badge
                    key={sector}
                    variant={selectedSectors.includes(sector) ? 'default' : 'outline'}
                    className="cursor-pointer"
                    onClick={() => toggleSector(sector)}
                  >
                    {sector}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Exchanges */}
            <div>
              <h3 className="font-semibold mb-2 text-sm">Exchanges</h3>
              <div className="flex flex-wrap gap-2">
                {exchanges.map((exchange) => (
                  <Badge
                    key={exchange}
                    variant={selectedExchanges.includes(exchange) ? 'default' : 'outline'}
                    className="cursor-pointer"
                    onClick={() => toggleExchange(exchange)}
                  >
                    {exchange}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Market Cap */}
            <div>
              <h3 className="font-semibold mb-2 text-sm">Market Cap</h3>
              <select
                value={marketCapRange}
                onChange={(e) => setMarketCapRange(e.target.value as typeof marketCapRange)}
                className="w-full bg-background border border-input rounded px-3 py-2 text-sm"
              >
                <option value="all">All</option>
                <option value="mega">Mega Cap (&gt;$200B)</option>
                <option value="large">Large Cap ($10B-$200B)</option>
                <option value="mid">Mid Cap ($2B-$10B)</option>
              </select>
            </div>

            {/* Sort */}
            <div>
              <h3 className="font-semibold mb-2 text-sm">Sort By</h3>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="w-full bg-background border border-input rounded px-3 py-2 text-sm"
              >
                <option value="relevance">Relevance</option>
                <option value="price-high">Price: High to Low</option>
                <option value="price-low">Price: Low to High</option>
                <option value="volatility">Volatility</option>
              </select>
            </div>
          </div>

          {/* Clear Filters */}
          {(selectedSectors.length > 0 || selectedExchanges.length > 0 || marketCapRange !== 'all') && (
            <div className="mt-4 pt-4 border-t">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSelectedSectors([]);
                  setSelectedExchanges([]);
                  setMarketCapRange('all');
                }}
              >
                Clear All Filters
              </Button>
            </div>
          )}
        </Card>
      )}

      {/* Results */}
      <div className="mb-4 text-sm text-muted-foreground">
        Found {filteredStocks.length} result{filteredStocks.length !== 1 ? 's' : ''}
        {searchQuery.trim() && ` for "${searchQuery}"`}
      </div>

      <div className="space-y-4">
        {filteredStocks.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">
              No stocks found matching your search criteria.
            </p>
            <Button variant="outline" onClick={() => handleSearch('')}>
              Clear Search
            </Button>
          </div>
        ) : (
          filteredStocks.map((stock) => <StockItem key={stock.symbol} stock={stock} />)
        )}
      </div>
    </div>
  );
};
