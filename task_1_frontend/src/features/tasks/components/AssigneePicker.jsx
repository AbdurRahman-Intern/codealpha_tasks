import React from 'react';
import { UserPlus } from 'lucide-react';
import Dropdown from '../../../components/ui/Dropdown';
import Avatar from '../../../components/ui/Avatar';
import { useAssignTaskMutation } from '../hooks/useTasks';

/**
 * assigned_to control shown on task rows/cards/detail. `members` is the list
 * of assignable users (typically the parent project's member list, passed
 * down so we don't refetch it per task).
 */
const assigned_toPicker = ({ task, members = [], disabled = true }) => {
  const assignTask = useAssignTaskMutation();
  const assigned_to = task?.data?.assigned_to;
  // console.log(assigned_to)

  // console.log(task)
  const trigger = assigned_to ? (
    <div className="flex items-center gap-1.5 cursor-pointer group">
      {/* <Avatar src={assigned_to?.avatar} name={assigned_to.first_name || assigned_to.username} size="xs" /> */}
      <span className="text-xs text-ink-muted group-hover:text-ink hidden sm:inline">
        {assigned_to}
      </span>
    </div>
  ) : (
    <div className="w-6 h-6 rounded-full border border-dashed border-surface-border flex items-center justify-center text-ink-faint hover:border-accent-500 hover:text-accent-400 cursor-pointer">
      <UserPlus className="w-3.5 h-3.5" />
    </div>
  );

  if (disabled) return trigger;

  return (
    <Dropdown
      trigger={trigger}
      width="w-56"
      items={[
        ...(assigned_to
          ? [{ key: 'unassign', label: 'Unassign', onClick: () => assignTask.mutate({ id: task.id, assigned_to: null }) }]
          : []),
        ...members?.data?.map((m) => ({
          key: m.user?.id || m.id,
          label: m.user?.full_name || m.user?.username || m.full_name || m.username,
          onClick: () => assignTask.mutate({ id: task.id, assigned_to: m.user?.id || m.id }),
        })),
      ]}
    />
  );
};

export default assigned_toPicker;
