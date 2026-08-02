import React from 'react';
import Dropdown from '../../../components/ui/Dropdown';
import Badge from '../../../components/ui/Badge';
import { TASK_PRIORITY } from '../../../constants/options';
import { getPriorityMeta } from '../../../utils/badgeHelpers';
import { useChangeTaskPriorityMutation } from '../hooks/useTasks';

const PriorityBadgeDropdown = ({ task, disabled = false }) => {
  const changePriority = useChangeTaskPriorityMutation();
  const meta = getPriorityMeta(task?.data?.priority);

  // console.log(task)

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
      items={TASK_PRIORITY.map((p) => ({
        key: p.value,
        label: p.label,
        onClick: () => changePriority.mutate({ id: task?.data?.id, priority: p.value }),
      }))}
    />
  );
};

export default PriorityBadgeDropdown;
