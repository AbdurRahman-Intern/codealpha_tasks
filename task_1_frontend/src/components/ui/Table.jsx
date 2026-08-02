import React from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import clsx from 'clsx';
import Loader from './Loader';
import EmptyState from './EmptyState';

/**
 * Generic, headless-ish table. Columns declare their own render function so
 * every feature (projects, tasks, members) can reuse this shell instead of
 * hand-rolling <table> markup repeatedly.
 *
 * columns: [{ key, header, render?(row), sortable?, width? }]
 */
const Table = ({
  columns,
  data = [],
  isLoading = false,
  emptyTitle = 'No records found',
  emptyDescription = 'Try adjusting your filters or create a new item.',
  sortKey,
  sortDirection, // 'asc' | 'desc'
  onSort,
  onRowClick,
}) => {
  if (isLoading) {
    return (
      <div className="py-16 flex justify-center">
        <Loader />
      </div>
    );
  }

  if (!data.length) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  const renderSortIcon = (col) => {
    if (!col.sortable) return null;
    if (sortKey !== col.key) return <ArrowUpDown className="w-3.5 h-3.5 text-ink-faint" />;
    return sortDirection === 'asc' ? (
      <ArrowUp className="w-3.5 h-3.5 text-accent-400" />
    ) : (
      <ArrowDown className="w-3.5 h-3.5 text-accent-400" />
    );
  };


  return (
    <div className="overflow-x-auto scrollbar-thin rounded-xl2 border border-surface-border">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-surface-elevated border-b border-surface-border">
            {columns.map((col) => (
              <th
                key={col.key}
                style={{ width: col.width }}
                onClick={() => col.sortable && onSort?.(col.key)}
                className={clsx(
                  'text-left text-xs font-semibold text-ink-muted uppercase tracking-wide px-4 py-3 whitespace-nowrap',
                  col.sortable && 'cursor-pointer select-none hover:text-ink'
                )}
              >
                <span className="inline-flex items-center gap-1.5">
                  {col.header}
                  {renderSortIcon(col)}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr
              key={row.id}
              onClick={() => onRowClick?.(row)}
              className={clsx(
                'border-b border-surface-border last:border-0 transition-colors',
                onRowClick && 'cursor-pointer hover:bg-surface-elevated/60'
              )}
            >
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-3.5 text-ink align-middle">
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
