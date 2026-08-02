import { format, formatDistanceToNow, isPast, parseISO } from 'date-fns';

// Centralized date/number formatting so the whole app renders dates
// consistently (e.g. never mixing "Jul 18, 2026" and "18/07/2026").
export const formatDate = (isoString, pattern = 'MMM d, yyyy') => {
  if (!isoString) return '—';
  try {
    return format(parseISO(isoString), pattern);
  } catch {
    return '—';
  }
};

export const formatRelativeTime = (isoString) => {
  if (!isoString) return '—';
  try {
    return formatDistanceToNow(parseISO(isoString), { addSuffix: true });
  } catch {
    return '—';
  }
};

export const isOverdue = (isoString) => {
  if (!isoString) return false;
  try {
    return isPast(parseISO(isoString));
  } catch {
    return false;
  }
};

export const formatPercent = (value) => `${Math.round(value || 0)}%`;
