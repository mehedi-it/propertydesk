'use client';

import { useState, useCallback } from 'react';
import { Input } from './input';
import { Select, type SelectOption } from './select';

export interface FilterConfig {
  key: string;
  label: string;
  options: SelectOption[];
}

export interface FilterPanelProps {
  searchPlaceholder?: string;
  filters: FilterConfig[];
  onFilterChange: (values: Record<string, string>) => void;
  onSearchChange: (search: string) => void;
}

/** Horizontal bar with search input and filter dropdowns. */
export function FilterPanel({
  searchPlaceholder = 'Search…',
  filters,
  onFilterChange,
  onSearchChange,
}: FilterPanelProps) {
  const [filterValues, setFilterValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(filters.map((f) => [f.key, ''])),
  );

  const handleFilterUpdate = useCallback(
    (key: string, value: string) => {
      const next = { ...filterValues, [key]: value };
      setFilterValues(next);
      onFilterChange(next);
    },
    [filterValues, onFilterChange],
  );

  return (
    <div className="flex flex-wrap items-end gap-3 p-4 bg-white border border-[#E3E7ED] rounded-lg">
      <div className="flex-1 min-w-[200px]">
        <Input
          placeholder={searchPlaceholder}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      {filters.map((f) => (
        <div key={f.key} className="min-w-[160px]">
          <Select
            label={f.label}
            options={f.options}
            placeholder={`All ${f.label}`}
            value={filterValues[f.key]}
            onChange={(e) => handleFilterUpdate(f.key, e.target.value)}
          />
        </div>
      ))}
    </div>
  );
}
