import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import clsx from 'clsx';

/**
 * Numbered pagination control driven by DRF's standard paginated response
 * shape: { count, next, previous, results }. Pass `count` + `pageSize` and
 * this derives total pages itself so every list page shares identical logic.
 */
const Pagination = ({ page, pageSize, count, onPageChange }) => {
  const totalPages = Math.max(1, Math.ceil(count / pageSize));
  if (totalPages <= 1) return null;

  const pages = [];
  const windowSize = 1;
  for (let p = 1; p <= totalPages; p += 1) {
    if (p === 1 || p === totalPages || Math.abs(p - page) <= windowSize) {
      pages.push(p);
    } else if (pages[pages.length - 1] !== '...') {
      pages.push('...');
    }
  }

  return (
    <div className="flex items-center justify-between gap-4 pt-4">
      <p className="text-xs text-ink-faint">
        Showing <span className="text-ink">{(page - 1) * pageSize + 1}</span>–
        <span className="text-ink">{Math.min(page * pageSize, count)}</span> of{' '}
        <span className="text-ink">{count}</span>
      </p>
      <div className="flex items-center gap-1">
        <button
          type="button"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
          className="p-1.5 rounded-md border border-surface-border text-ink-muted hover:bg-surface-elevated disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Previous page"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        {pages.map((p, idx) =>
          p === '...' ? (
            <span key={`ellipsis-${idx}`} className="px-2 text-ink-faint text-sm">
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              className={clsx(
                'w-8 h-8 text-sm rounded-md transition-colors',
                p === page
                  ? 'bg-accent-500 text-white font-medium'
                  : 'text-ink-muted hover:bg-surface-elevated'
              )}
            >
              {p}
            </button>
          )
        )}
        <button
          type="button"
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
          className="p-1.5 rounded-md border border-surface-border text-ink-muted hover:bg-surface-elevated disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Next page"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
