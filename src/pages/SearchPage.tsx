import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { StockList } from '@/components/stock/StockList';
import { SearchFilters } from '@/components/search/SearchFilters';
import { useSearch } from '@/hooks/useSearch';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';

export const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const {
    query,
    setQuery,
    filters,
    setFilters,
    sortBy,
    setSortBy,
    results,
    clearFilters,
  } = useSearch(initialQuery);

  const { items, loading, hasMore, loadMore } = useInfiniteScroll(results, {
    pageSize: 10,
  });

  // Sync query with URL
  useEffect(() => {
    if (query !== initialQuery) {
      if (query) {
        setSearchParams({ q: query });
      } else {
        setSearchParams({});
      }
    }
  }, [query, initialQuery, setSearchParams]);

  // Update query when URL changes
  useEffect(() => {
    const urlQuery = searchParams.get('q') || '';
    if (urlQuery !== query) {
      setQuery(urlQuery);
    }
  }, [searchParams, query, setQuery]);

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      {/* Search Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-4">Search Stocks</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by symbol, company name, sector..."
            className="pl-10 h-12 text-lg"
            autoFocus
          />
        </div>
        {query && (
          <p className="text-sm text-muted-foreground mt-2">
            {results.length} result{results.length !== 1 ? 's' : ''} for &quot;{query}&quot;
          </p>
        )}
      </div>

      {/* Main Content */}
      <div className="lg:grid lg:grid-cols-[280px_1fr] lg:gap-6">
        {/* Filters - Sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-32">
            <SearchFilters
              filters={filters}
              sortBy={sortBy}
              onFiltersChange={setFilters}
              onSortChange={setSortBy}
              onClearFilters={clearFilters}
            />
          </div>
        </aside>

        {/* Results */}
        <main>
          {/* Mobile Sort/Filter Summary */}
          <div className="lg:hidden mb-4 flex flex-wrap gap-2 text-sm text-muted-foreground">
            <span>
              Sort: {sortBy.replace('-', ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
            </span>
            {filters.sectors.length > 0 && (
              <span>• Sectors: {filters.sectors.join(', ')}</span>
            )}
            {filters.exchanges.length > 0 && (
              <span>• Exchanges: {filters.exchanges.join(', ')}</span>
            )}
          </div>

          <StockList
            stocks={items}
            loading={loading}
            hasMore={hasMore}
            onLoadMore={loadMore}
          />
        </main>
      </div>
    </div>
  );
};
