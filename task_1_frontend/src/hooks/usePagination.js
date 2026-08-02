import { useState, useCallback } from 'react';

/**
 * Shared pagination state for any list page (projects, tasks, etc).
 * Keeping this generic avoids re-deriving page/pageSize logic per feature.
 */
export const usePagination = (initialPage = 1, initialPageSize = 10) => {
  const [page, setPage] = useState(initialPage);
  const [pageSize] = useState(initialPageSize);

  const nextPage = useCallback(() => setPage((p) => p + 1), []);
  const prevPage = useCallback(() => setPage((p) => Math.max(1, p - 1)), []);
  const goToPage = useCallback((p) => setPage(Math.max(1, p)), []);
  const reset = useCallback(() => setPage(1), []);

  return { page, pageSize, nextPage, prevPage, goToPage, reset, setPage };
};
