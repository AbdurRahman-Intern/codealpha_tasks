import React from 'react';
import Dropdown from '../../../components/ui/Dropdown';
import Badge from '../../../components/ui/Badge';
import { TASK_STATUS } from '../../../constants/options';
import { getStatusMeta } from '../../../utils/badgeHelpers';
import { useChangeTaskStatusMutation } from '../hooks/useTasks';

/**
 * Clickable status badge — opens a dropdown to change status inline from
 * anywhere a task is rendered (table row, kanban card, detail page) without
 * needing a full edit form.
 */
const StatusBadgeDropdown = ({ task, disabled = false }) => {
  const changeStatus = useChangeTaskStatusMutation();
  const meta = getStatusMeta(task?.data?.status);

  if (disabled) {
    return (
      <Badge variant={meta.variant} dot>
        {meta.label}
      </Badge>
    );
  }

  return (
    <Dropdown
      trigger={
        <Badge variant={meta.variant} dot className="cursor-pointer hover:opacity-80">
          {meta.label}
        </Badge>
      }
      items={TASK_STATUS.map((s) => ({
        key: s.value,
        label: s.label,
        onClick: () => changeStatus.mutate({ id: task?.data?.id, status: s.value }),
      }))}
    />
  );
};

export default StatusBadgeDropdown;
