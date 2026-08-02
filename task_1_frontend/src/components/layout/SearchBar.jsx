import React from 'react';
import { Search, X } from 'lucide-react';

/**
 * Reusable debounced-search-ready input. It's deliberately "dumb" — parent
 * pages own the debouncing (via useDebounce) and the actual query filter
 * state, so the same input works for project search, task search, or any
 * future searchable list without duplicating logic here.
 */
const SearchBar = ({ value, onChange, placeholder = 'Search...', className }) => {
  return (
    <div className={`relative ${className || ''}`}>
      <Search className="w-4 h-4 text-ink-faint absolute left-3 top-1/2 -translate-y-1/2" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-surface-raised border border-surface-border rounded-lg text-sm text-ink placeholder:text-ink-faint pl-9 pr-8 py-2.5 outline-none focus:border-accent-500 transition-colors"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-faint hover:text-ink"
          aria-label="Clear search"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
