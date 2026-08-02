import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Pencil, Trash2, Calendar, FolderKanban } from 'lucide-react';
import Card from '../../../components/ui/Card';
import Loader from '../../../components/ui/Loader';
import Button from '../../../components/ui/Button';
import Modal from '../../../components/ui/Modal';
import ConfirmationModal from '../../../components/ui/ConfirmationModal';
import StatusBadgeDropdown from '../components/StatusBadgeDropdown';
import PriorityBadgeDropdown from '../components/PriorityBadgeDropdown';
import AssigneePicker from '../components/AssigneePicker';
import TaskForm from '../components/TaskForm';
import CommentList from '../../comments/components/CommentList';
import CommentForm from '../../comments/components/CommentForm';
import { formatDate, formatRelativeTime } from '../../../utils/formatters';
import { ROUTES } from '../../../constants/routes';
import { useProjectMembersQuery } from '../../projects/hooks/useProjectMembers';
import { useTaskQuery, useUpdateTaskMutation, useDeleteTaskMutation } from '../hooks/useTasks';

const TaskDetailPage = () => {
  const { taskId } = useParams();
  const navigate = useNavigate();
  const { data: task, isLoading } = useTaskQuery(taskId);
  const { data: members = [] } = useProjectMembersQuery(task?.project?.id);
  const updateTask = useUpdateTaskMutation();
  const deleteTask = useDeleteTaskMutation();
  const [isEditOpen, setEditOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (isLoading) return <Loader fullScreen />;
  if (!task) return null;


  const handleUpdate = (values) => {
    updateTask.mutate({ id: task?.data?.id, payload: values }, { onSuccess: () => setEditOpen(false) });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      <Card>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs text-ink-faint mb-2">
              <FolderKanban className="w-3.5 h-3.5" /> {task.project?.name}
            </div>
            <h1 className="font-display text-xl font-semibold text-ink">{task.title}</h1>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <Button size="sm" variant="outline" icon={Pencil} onClick={() => setEditOpen(true)}>
              Edit
            </Button>
            <Button size="sm" variant="danger" icon={Trash2} onClick={() => setConfirmDelete(true)} />
          </div>
        </div>

        <p className="text-sm text-ink-muted whitespace-pre-wrap mb-5">
          {task.description || 'No description provided.'}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-surface-border">
          <div>
            <p className="text-xs text-ink-faint mb-1.5">Status</p>
            <StatusBadgeDropdown task={task} />
          </div>
          <div>
            <p className="text-xs text-ink-faint mb-1.5">Priority</p>
            <PriorityBadgeDropdown task={task} />
          </div>
          <div>
            <p className="text-xs text-ink-faint mb-1.5">Assignee</p>
            <AssigneePicker task={task} members={members} />
          </div>
          <div>
            <p className="text-xs text-ink-faint mb-1.5 flex items-center gap-1">
              <Calendar className="w-3 h-3" /> Due date
            </p>
            <p className="text-sm text-ink">{task?.data?.due_date ? formatDate(task.due_date) : '—'}</p>
          </div>
        </div>

        <p className="text-xs text-ink-faint mt-4">
          Created {formatRelativeTime(task?.data?.created_at)} by {task?.data?.created_by}
        </p>
      </Card>

      <Card>
        <h3 className="font-display font-semibold text-ink mb-4">Comments</h3>
        <div className="space-y-5">
          <CommentForm taskId={taskId} />
          <CommentList taskId={taskId} />
        </div>
      </Card>

      <Modal isOpen={isEditOpen} onClose={() => setEditOpen(false)} title="Edit task" size="lg">
        <TaskForm
          defaultValues={{
            title: task?.data?.title,
            description: task?.data?.description,
            status: task?.data?.status,
            priority: task?.data?.priority,
            due_date: task?.data?.due_date || '',
            project: task?.data?.project_id,
            assigned_to: task?.data?.assigned_to
          }}
          lockProject
          onSubmit={handleUpdate}
          isSubmitting={updateTask.isPending}
          submitLabel="Save changes"
        />
      </Modal>

      <ConfirmationModal
        isOpen={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        onConfirm={() =>
          deleteTask.mutate(task.id, { onSuccess: () => navigate(ROUTES.TASKS, { replace: true }) })
        }
        title="Delete task"
        message={`Delete "${task.title}"? This cannot be undone.`}
        isLoading={deleteTask.isPending}
      />
    </div>
  );
};

export default TaskDetailPage;
