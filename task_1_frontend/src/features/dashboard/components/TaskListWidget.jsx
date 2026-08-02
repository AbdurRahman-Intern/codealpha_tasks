import React from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../../components/ui/Card';
import Loader from '../../../components/ui/Loader';
import EmptyState from '../../../components/ui/EmptyState';
import Badge from '../../../components/ui/Badge';
import { getStatusMeta, getPriorityMeta } from '../../../utils/badgeHelpers';
import { formatDate, isOverdue } from '../../../utils/formatters';
import { ROUTES } from '../../../constants/routes';

/**
 * Generic compact task list used for Recent Tasks / My Tasks / Upcoming
 * Deadlines widgets — same shape, different data source and empty-state
 * copy, so we only maintain one rendering implementation.
 */
const TaskListWidget = ({ title, tasks, isLoading, emptyMessage, showDueDate = false, viewAllHref }) => {
  const navigate = useNavigate();

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold text-ink">{title}</h3>
        {viewAllHref && (
          <button onClick={() => navigate(viewAllHref)} className="text-xs text-accent-400 hover:text-accent-300">
            View all
          </button>
        )}
      </div>

      {isLoading ? (
        <div className="py-8 flex justify-center">
          <Loader />
        </div>
      ) : !tasks?.length ? (
        <EmptyState title="Nothing here" description={emptyMessage} />
      ) : (
        <ul className="space-y-1">
          {tasks.map((task) => {
            const statusMeta = getStatusMeta(task.status);
            const priorityMeta = getPriorityMeta(task.priority);
            const overdue = showDueDate && isOverdue(task.due_date) && task.status !== 'done';
            return (
              <li
                key={task.id}
                onClick={() => navigate(ROUTES.taskDetail(task.id))}
                className="flex items-center justify-between gap-3 px-2 py-2.5 rounded-lg hover:bg-surface-elevated cursor-pointer transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink truncate">{task.title}</p>
                  <p className="text-xs text-ink-faint truncate">{task.project?.name}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {showDueDate ? (
                    <Badge variant={overdue ? 'danger' : 'neutral'} dot>
                      {formatDate(task.due_date)}
                    </Badge>
                  ) : (
                    <>
                      <Badge variant={priorityMeta.variant} dot>
                        {priorityMeta.label}
                      </Badge>
                      <Badge variant={statusMeta.variant} dot>
                        {statusMeta.label}
                      </Badge>
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
};

export default TaskListWidget;
