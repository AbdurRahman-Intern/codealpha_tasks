import React from 'react';
import { MoreVertical, Pencil, Trash2 } from 'lucide-react';
import Dropdown from '../../../components/ui/Dropdown';

const TaskRowActions = ({ onEdit, onDelete }) => (
  <div onClick={(e) => e.stopPropagation()}>
    <Dropdown
      align="right"
      trigger={
        <button className="text-ink-faint hover:text-ink p-1.5 rounded-md hover:bg-surface-elevated">
          <MoreVertical className="w-4 h-4" />
        </button>
      }
      items={[
        { key: 'edit', label: 'Edit task', icon: Pencil, onClick: onEdit },
        { key: 'delete', label: 'Delete task', icon: Trash2, danger: true, onClick: onDelete },
      ]}
    />
  </div>
);

export default TaskRowActions;
