import React from 'react';
import Dropdown, { DropdownTriggerButton } from '../../../components/ui/Dropdown';
import SearchBar from '../../../components/layout/SearchBar';
import { TASK_STATUS, TASK_PRIORITY, ORDERING_OPTIONS } from '../../../constants/options';

/**
 * Shared filter bar for any task list surface (My Tasks page, project's
 * task tab). Fully controlled — parent owns all filter state so it can
 * plug straight into useTasksQuery's params object.
 */
const TaskFilters = ({
  search,
  onSearchChange,
  status,
  onStatusChange,
  priority,
  onPriorityChange,
  ordering,
  onOrderingChange,
}) => {
  return (
    <div className="flex flex-col sm:flex-row flex-wrap gap-3">
      <SearchBar value={search} onChange={onSearchChange} placeholder="Search tasks..." className="sm:max-w-xs flex-1" />

      <Dropdown
        trigger={
          <DropdownTriggerButton
            label={status ? TASK_STATUS.find((s) => s.value === status)?.label : 'All statuses'}
          />
        }
        items={[
          { key: 'all', label: 'All statuses', onClick: () => onStatusChange('') },
          ...TASK_STATUS.map((s) => ({ key: s.value, label: s.label, onClick: () => onStatusChange(s.value) })),
        ]}
      />

      <Dropdown
        trigger={
          <DropdownTriggerButton
            label={priority ? TASK_PRIORITY.find((p) => p.value === priority)?.label : 'All priorities'}
          />
        }
        items={[
          { key: 'all', label: 'All priorities', onClick: () => onPriorityChange('') },
          ...TASK_PRIORITY.map((p) => ({ key: p.value, label: p.label, onClick: () => onPriorityChange(p.value) })),
        ]}
      />

      <Dropdown
        trigger={
          <DropdownTriggerButton
            label={ORDERING_OPTIONS.find((o) => o.value === ordering)?.label}
            className="gap-1"
          />
        }
        items={ORDERING_OPTIONS.map((o) => ({ key: o.value, label: o.label, onClick: () => onOrderingChange(o.value) }))}
      />
    </div>
  );
};

export default TaskFilters;
