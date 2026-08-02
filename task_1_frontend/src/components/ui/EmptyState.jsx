import React from 'react';
import { Inbox } from 'lucide-react';

/**
 * Consistent "nothing here yet" state for tables/lists/boards. The action
 * slot lets each caller drop in its own primary CTA (e.g. "New Project").
 */
const EmptyState = ({
  icon: Icon = Inbox,
  title = 'Nothing here yet',
  description = 'Get started by creating your first item.',
  action,
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-14 px-6">
      <div className="w-12 h-12 rounded-full bg-surface-elevated flex items-center justify-center mb-4">
        <Icon className="w-5 h-5 text-ink-faint" />
      </div>
      <h3 className="text-sm font-semibold text-ink font-display">{title}</h3>
      <p className="text-xs text-ink-faint mt-1 max-w-xs">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
};

export default EmptyState;
