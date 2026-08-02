import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MoreVertical, Users, ListChecks, Pencil, Trash2 } from 'lucide-react';
import Card from '../../../components/ui/Card';
import Badge from '../../../components/ui/Badge';
import Avatar from '../../../components/ui/Avatar';
import Dropdown from '../../../components/ui/Dropdown';
import { ROUTES } from '../../../constants/routes';
import { formatDate, isOverdue } from '../../../utils/formatters';

/**
 * Dashboard/list tile for a single project. Clicking the card navigates to
 * the detail page; the kebab menu's edit/delete actions stop propagation so
 * they don't also trigger navigation.
 */
const ProjectCard = ({ project, onEdit, onDelete }) => {
  const navigate = useNavigate();
  const overdue = isOverdue(project.due_date) && project.completion_percentage < 100;

  return (
    <Card
      hoverable
      onClick={() => navigate(ROUTES.projectDetail(project.id))}
      className="flex flex-col gap-4"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-display font-semibold text-ink truncate">{project.name}</h3>
          <p className="text-xs text-ink-faint mt-0.5 line-clamp-2">{project.description || 'No description'}</p>
        </div>
        <div onClick={(e) => e.stopPropagation()}>
          <Dropdown
            align="right"
            trigger={
              <button className="text-ink-faint hover:text-ink p-1 rounded-md hover:bg-surface-elevated">
                <MoreVertical className="w-4 h-4" />
              </button>
            }
            items={[
              { key: 'edit', label: 'Edit project', icon: Pencil, onClick: () => onEdit(project) },
              { key: 'delete', label: 'Delete project', icon: Trash2, danger: true, onClick: () => onDelete(project) },
            ]}
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between text-xs text-ink-faint mb-1.5">
          <span>Progress</span>
          <span className="text-ink font-medium">{Math.round(project.completion_percentage || 0)}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-surface-elevated overflow-hidden">
          <div
            className="h-full rounded-full bg-accent-500 transition-all"
            style={{ width: `${project.completion_percentage || 0}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex -space-x-2">
          {(project.members || []).slice(0, 4).map((m) => (
            <Avatar key={m.id} src={m.user?.avatar} name={m.user?.full_name || m.user?.username} size="xs" ring />
          ))}
          {(project.members_count || 0) > 4 && (
            <div className="w-6 h-6 rounded-full bg-surface-elevated border-2 border-surface-raised flex items-center justify-center text-[10px] text-ink-muted">
              +{project.members_count - 4}
            </div>
          )}
        </div>
        <div className="flex items-center gap-3 text-ink-faint text-xs">
          <span className="flex items-center gap-1">
            <ListChecks className="w-3.5 h-3.5" /> {project.tasks_count ?? 0}
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5" /> {project?.members?.length ?? 0}
          </span>
        </div>
      </div>

      {project.due_date && (
        <Badge variant={overdue ? 'danger' : 'neutral'} dot>
          {overdue ? 'Overdue' : 'Due'} {formatDate(project.due_date)}
        </Badge>
      )}
    </Card>
  );
};

export default ProjectCard;
