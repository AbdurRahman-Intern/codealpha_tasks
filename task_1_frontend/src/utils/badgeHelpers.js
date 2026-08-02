import { TASK_STATUS, TASK_PRIORITY } from '../constants/options';

// Maps backend enum values -> { label, badgeVariant } so every place that
// renders a status/priority chip (board, table, detail page, dashboard
// charts) stays visually consistent.
const STATUS_VARIANT = {
  todo: 'neutral',
  in_progress: 'accent',
  in_review: 'warning',
  done: 'success',
};

const PRIORITY_VARIANT = {
  low: 'neutral',
  medium: 'info',
  high: 'warning',
  urgent: 'danger',
};

export const getStatusMeta = (value) => ({
  label: TASK_STATUS.find((s) => s.value === value)?.label || value,
  variant: STATUS_VARIANT[value] || 'neutral',
});

export const getPriorityMeta = (value) => ({
  label: TASK_PRIORITY.find((p) => p.value === value)?.label || value,
  variant: PRIORITY_VARIANT[value] || 'neutral',
});
