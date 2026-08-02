import React from 'react';
import Card from '../../../components/ui/Card';
import clsx from 'clsx';

/**
 * One of the 6 top-row dashboard metrics. `tone` maps to a subtle icon
 * background color so Total/Completed/High-priority etc read distinctly
 * at a glance without overwhelming the mostly-monochrome dashboard.
 */
const TONES = {
  accent: 'bg-accent-500/10 text-accent-400',
  done: 'bg-status-done/10 text-status-done',
  progress: 'bg-priority-medium/10 text-priority-medium',
  urgent: 'bg-priority-urgent/10 text-priority-urgent',
  neutral: 'bg-surface-elevated text-ink-muted',
};

const StatCard = ({ label, value, icon: Icon, tone = 'accent', suffix }) => {
  return (
    <Card padding="md" className="flex items-center gap-4">
      <div className={clsx('w-11 h-11 rounded-lg flex items-center justify-center shrink-0', TONES[tone])}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-ink-faint truncate">{label}</p>
        <p className="text-xl font-display font-bold text-ink">
          {value}
          {suffix && <span className="text-sm font-normal text-ink-faint ml-0.5">{suffix}</span>}
        </p>
      </div>
    </Card>
  );
};

export default StatCard;
