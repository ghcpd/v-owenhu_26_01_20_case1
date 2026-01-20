import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import type { SearchFilters as SearchFiltersType, SortOption, Sector, Exchange } from '@/types';
import { allSectors, allExchanges, allIndustries } from '@/data/stocks';
import { X } from 'lucide-react';

interface SearchFiltersProps {
  filters: SearchFiltersType;
  sortBy: SortOption;
  onFiltersChange: (filters: SearchFiltersType) => void;
  onSortChange: (sort: SortOption) => void;
  onClearFilters: () => void;
}

export const SearchFilters: React.FC<SearchFiltersProps> = ({
  filters,
  sortBy,
  onFiltersChange,
  onSortChange,
  onClearFilters,
}) => {
  const toggleSector = (sector: Sector) => {
    const newSectors = filters.sectors.includes(sector)
      ? filters.sectors.filter((s) => s !== sector)
      : [...filters.sectors, sector];
    onFiltersChange({ ...filters, sectors: newSectors });
  };

  const toggleExchange = (exchange: Exchange) => {
    const newExchanges = filters.exchanges.includes(exchange)
      ? filters.exchanges.filter((e) => e !== exchange)
      : [...filters.exchanges, exchange];
    onFiltersChange({ ...filters, exchanges: newExchanges });
  };

  const toggleIndustry = (industry: string) => {
    const newIndustries = filters.industries.includes(industry)
      ? filters.industries.filter((i) => i !== industry)
      : [...filters.industries, industry];
    onFiltersChange({ ...filters, industries: newIndustries });
  };

  const hasActiveFilters =
    filters.sectors.length > 0 ||
    filters.exchanges.length > 0 ||
    filters.industries.length > 0 ||
    filters.priceMin !== null ||
    filters.priceMax !== null ||
    filters.marketCapMin !== null ||
    filters.marketCapMax !== null;

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Filters</CardTitle>
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={onClearFilters}>
              <X className="h-4 w-4 mr-1" />
              Clear
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Sort By */}
        <div className="space-y-2">
          <Label>Sort By</Label>
          <Select value={sortBy} onValueChange={(v) => onSortChange(v as SortOption)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="change-high">Change: Gainers First</SelectItem>
              <SelectItem value="change-low">Change: Losers First</SelectItem>
              <SelectItem value="market-cap">Market Cap</SelectItem>
              <SelectItem value="volatility">Volatility</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Exchanges */}
        <div className="space-y-2">
          <Label>Exchange</Label>
          <div className="flex flex-wrap gap-2">
            {allExchanges.map((exchange) => (
              <Badge
                key={exchange}
                variant={filters.exchanges.includes(exchange) ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => toggleExchange(exchange)}
              >
                {exchange}
              </Badge>
            ))}
          </div>
        </div>

        {/* Sectors */}
        <div className="space-y-2">
          <Label>Sectors</Label>
          <div className="flex flex-wrap gap-2">
            {allSectors.map((sector) => (
              <Badge
                key={sector}
                variant={filters.sectors.includes(sector) ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => toggleSector(sector)}
              >
                {sector}
              </Badge>
            ))}
          </div>
        </div>

        {/* Industries */}
        <div className="space-y-2">
          <Label>Industries</Label>
          <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
            {allIndustries.map((industry) => (
              <Badge
                key={industry}
                variant={filters.industries.includes(industry) ? 'default' : 'outline'}
                className="cursor-pointer text-xs"
                onClick={() => toggleIndustry(industry)}
              >
                {industry}
              </Badge>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div className="space-y-2">
          <Label>Price Range</Label>
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="number"
              placeholder="Min"
              value={filters.priceMin ?? ''}
              onChange={(e) =>
                onFiltersChange({
                  ...filters,
                  priceMin: e.target.value ? parseFloat(e.target.value) : null,
                })
              }
            />
            <Input
              type="number"
              placeholder="Max"
              value={filters.priceMax ?? ''}
              onChange={(e) =>
                onFiltersChange({
                  ...filters,
                  priceMax: e.target.value ? parseFloat(e.target.value) : null,
                })
              }
            />
          </div>
        </div>

        {/* Market Cap Range */}
        <div className="space-y-2">
          <Label>Market Cap (Billions)</Label>
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="number"
              placeholder="Min"
              value={filters.marketCapMin ? filters.marketCapMin / 1e9 : ''}
              onChange={(e) =>
                onFiltersChange({
                  ...filters,
                  marketCapMin: e.target.value ? parseFloat(e.target.value) * 1e9 : null,
                })
              }
            />
            <Input
              type="number"
              placeholder="Max"
              value={filters.marketCapMax ? filters.marketCapMax / 1e9 : ''}
              onChange={(e) =>
                onFiltersChange({
                  ...filters,
                  marketCapMax: e.target.value ? parseFloat(e.target.value) * 1e9 : null,
                })
              }
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
