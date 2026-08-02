import React from 'react';
import clsx from 'clsx';

const VARIANTS = {
  neutral: 'bg-surface-elevated text-ink-muted border-surface-border',
  accent: 'bg-accent-500/10 text-accent-400 border-accent-500/20',
  success: 'bg-status-done/10 text-status-done border-status-done/20',
  warning: 'bg-priority-high/10 text-priority-high border-priority-high/20',
  danger: 'bg-priority-urgent/10 text-priority-urgent border-priority-urgent/20',
  info: 'bg-priority-medium/10 text-priority-medium border-priority-medium/20',
};

/**
 * Small pill used for status/priority/role labels throughout the app.
 * `dot` renders a small leading indicator dot in the same color — used on
 * task status/priority badges to reinforce color-coding at a glance.
 */
const Badge = ({ children, variant = 'neutral', dot = false, className }) => {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border whitespace-nowrap',
        VARIANTS[variant],
        className
      )}
    >
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
};

export default Badge;
