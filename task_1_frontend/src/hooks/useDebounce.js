import { useEffect, useState } from 'react';

/**
 * Debounces a fast-changing value (e.g. search input) so dependent effects
 * (like a React Query search request) only fire after the user pauses typing.
 */
export const useDebounce = (value, delayMs = 400) => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
};
