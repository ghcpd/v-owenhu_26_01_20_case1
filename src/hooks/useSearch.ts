import { useState, useMemo, useCallback } from 'react';
import { useStockStore } from '@/store/stockStore';
import type { Stock, SearchFilters, SortOption } from '@/types';

interface UseSearchResult {
  query: string;
  setQuery: (query: string) => void;
  filters: SearchFilters;
  setFilters: (filters: SearchFilters) => void;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
  results: Stock[];
  clearFilters: () => void;
}

const defaultFilters: SearchFilters = {
  sectors: [],
  industries: [],
  exchanges: [],
  marketCapMin: null,
  marketCapMax: null,
  priceMin: null,
  priceMax: null,
};

/**
 * Custom hook for searching and filtering stocks
 * Provides instant search results as the user types
 */
export function useSearch(initialQuery: string = ''): UseSearchResult {
  const [query, setQuery] = useState(initialQuery);
  const [filters, setFilters] = useState<SearchFilters>(defaultFilters);
  const [sortBy, setSortBy] = useState<SortOption>('market-cap');
  
  const { stocks } = useStockStore();

  const clearFilters = useCallback(() => {
    setFilters(defaultFilters);
  }, []);

  const results = useMemo(() => {
    let filtered = [...stocks];

    // Text search
    if (query) {
      const lowerQuery = query.toLowerCase();
      filtered = filtered.filter(
        (stock) =>
          stock.symbol.toLowerCase().includes(lowerQuery) ||
          stock.name.toLowerCase().includes(lowerQuery) ||
          stock.sector.toLowerCase().includes(lowerQuery) ||
          stock.industry.toLowerCase().includes(lowerQuery)
      );
    }

    // Sector filter
    if (filters.sectors.length > 0) {
      filtered = filtered.filter((stock) => filters.sectors.includes(stock.sector));
    }

    // Industry filter
    if (filters.industries.length > 0) {
      filtered = filtered.filter((stock) => filters.industries.includes(stock.industry));
    }

    // Exchange filter
    if (filters.exchanges.length > 0) {
      filtered = filtered.filter((stock) => filters.exchanges.includes(stock.exchange));
    }

    // Price range filter
    if (filters.priceMin !== null) {
      filtered = filtered.filter((stock) => stock.price >= filters.priceMin!);
    }
    if (filters.priceMax !== null) {
      filtered = filtered.filter((stock) => stock.price <= filters.priceMax!);
    }

    // Market cap range filter
    if (filters.marketCapMin !== null) {
      filtered = filtered.filter((stock) => stock.marketCap >= filters.marketCapMin!);
    }
    if (filters.marketCapMax !== null) {
      filtered = filtered.filter((stock) => stock.marketCap <= filters.marketCapMax!);
    }

    // Sorting
    switch (sortBy) {
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'change-high':
        filtered.sort((a, b) => b.changePercent - a.changePercent);
        break;
      case 'change-low':
        filtered.sort((a, b) => a.changePercent - b.changePercent);
        break;
      case 'market-cap':
        filtered.sort((a, b) => b.marketCap - a.marketCap);
        break;
      case 'volatility':
        // Simulate volatility as absolute percentage change
        filtered.sort((a, b) => Math.abs(b.changePercent) - Math.abs(a.changePercent));
        break;
    }

    return filtered;
  }, [stocks, query, filters, sortBy]);

  return {
    query,
    setQuery,
    filters,
    setFilters,
    sortBy,
    setSortBy,
    results,
    clearFilters,
  };
}
