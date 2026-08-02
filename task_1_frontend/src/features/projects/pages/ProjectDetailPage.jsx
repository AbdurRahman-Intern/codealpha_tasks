import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Pencil, Trash2, Plus, Calendar } from 'lucide-react';
import Card from '../../../components/ui/Card';
import Loader from '../../../components/ui/Loader';
import Button from '../../../components/ui/Button';
import Modal from '../../../components/ui/Modal';
import ConfirmationModal from '../../../components/ui/ConfirmationModal';
import Table from '../../../components/ui/Table';
import Badge from '../../../components/ui/Badge';
import ProjectForm from '../components/ProjectForm';
import ProjectMembersList from '../components/ProjectMembersList';
import StatusBadgeDropdown from '../../tasks/components/StatusBadgeDropdown';
import PriorityBadgeDropdown from '../../tasks/components/PriorityBadgeDropdown';
import AssigneePicker from '../../tasks/components/AssigneePicker';
import TaskRowActions from '../../tasks/components/TaskRowActions';
import TaskForm from '../../tasks/components/TaskForm';
import { formatDate, isOverdue } from '../../../utils/formatters';
import { ROUTES } from '../../../constants/routes';
import { useProjectQuery, useUpdateProjectMutation, useDeleteProjectMutation } from '../hooks/useProjects';
import { useProjectMembersQuery } from '../hooks/useProjectMembers';
import {
  useTasksQuery,
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
} from '../../tasks/hooks/useTasks';

const TABS = [
  { key: 'tasks', label: 'Tasks' },
  { key: 'members', label: 'Members' },
];

/**
 * Single project workspace: header (name/description/progress + edit/delete),
 * a Tasks tab scoped to this project (project=:projectId filter passed
 * straight into the shared useTasksQuery), and a Members tab reusing the
 * ProjectMembersList component built for member management.
 */
const ProjectDetailPage = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { data: project, isLoading } = useProjectQuery(projectId);
  const { data: members = [] } = useProjectMembersQuery(projectId);
  const updateProject = useUpdateProjectMutation();
  const deleteProject = useDeleteProjectMutation();

  const [activeTab, setActiveTab] = useState('tasks');
  const [isEditOpen, setEditOpen] = useState(false);
  const [confirmDeleteProject, setConfirmDeleteProject] = useState(false);
  const [isTaskFormOpen, setTaskFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);

  const { data: tasksData, isLoading: tasksLoading } = useTasksQuery({ project: projectId, page_size: 50 });
  const createTask = useCreateTaskMutation();
  const updateTask = useUpdateTaskMutation();
  const deleteTask = useDeleteTaskMutation();
  const tasks = tasksData?.results || [];

  if (isLoading) return <Loader fullScreen />;
  if (!project) return null;

  const openCreateTask = () => {
    setEditingTask(null);
    setTaskFormOpen(true);
  };
  const openEditTask = (task) => {
    setEditingTask({ ...task, project: projectId });
    setTaskFormOpen(true);
  };
  const handleTaskSubmit = (values) => {
    const payload = { ...values, project: projectId };
    if (editingTask) {
      updateTask.mutate({ id: editingTask.id, payload }, { onSuccess: () => setTaskFormOpen(false) });
    } else {
      createTask.mutate(payload, { onSuccess: () => setTaskFormOpen(false) });
    }
  };

  const columns = [
    { key: 'title', header: 'Task', render: (t) => <span className="font-medium text-ink">{t.title}</span> },
    { key: 'status', header: 'Status', render: (t) => <StatusBadgeDropdown task={t} /> },
    { key: 'priority', header: 'Priority', render: (t) => <PriorityBadgeDropdown task={t} /> },
    { key: 'assignee', header: 'Assignee', render: (t) => <AssigneePicker task={t} members={members} /> },
    {
      key: 'due_date',
      header: 'Due date',
      render: (t) =>
        t.due_date ? (
          <Badge variant={isOverdue(t.due_date) && t.status !== 'done' ? 'danger' : 'neutral'} dot>
            <Calendar className="w-3 h-3" /> {formatDate(t.due_date)}
          </Badge>
        ) : (
          <span className="text-ink-faint text-xs">—</span>
        ),
    },
    {
      key: 'actions',
      header: '',
      width: '48px',
      render: (t) => <TaskRowActions onEdit={() => openEditTask(t)} onDelete={() => setTaskToDelete(t)} />,
    },
  ];

  return (
    <div className="space-y-5">
      <button onClick={() => navigate(ROUTES.PROJECTS)} className="flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink">
        <ArrowLeft className="w-4 h-4" /> Back to projects
      </button>

      <Card>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h1 className="font-display text-xl font-semibold text-ink">{project.name}</h1>
            <p className="text-sm text-ink-muted mt-1 max-w-2xl">{project.description || 'No description'}</p>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <Button size="sm" variant="outline" icon={Pencil} onClick={() => setEditOpen(true)}>
              Edit
            </Button>
            <Button size="sm" variant="danger" icon={Trash2} onClick={() => setConfirmDeleteProject(true)} />
          </div>
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between text-xs text-ink-faint mb-1.5">
            <span>Overall progress</span>
            <span className="text-ink font-medium">{Math.round(project.completion_percentage || 0)}%</span>
          </div>
          <div className="h-2 rounded-full bg-surface-elevated overflow-hidden">
            <div className="h-full rounded-full bg-accent-500" style={{ width: `${project.completion_percentage || 0}%` }} />
          </div>
        </div>
      </Card>

      <div className="flex gap-1 border-b border-surface-border">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${activeTab === tab.key
              ? 'border-accent-500 text-ink'
              : 'border-transparent text-ink-faint hover:text-ink'
              }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'tasks' ? (
        <div className="space-y-4">
          <div className="flex justify-end">
            <Button size="sm" icon={Plus} onClick={openCreateTask}>
              New task
            </Button>
          </div>
          <Table
            columns={columns}
            data={tasks}
            isLoading={tasksLoading}
            emptyTitle="No tasks in this project yet"
            emptyDescription="Create the first task to get this project moving."
            onRowClick={(t) => navigate(ROUTES.taskDetail(t.id))}
          />
        </div>
      ) : (
        <Card>
          <ProjectMembersList projectId={projectId} />
        </Card>
      )}

      <Modal isOpen={isEditOpen} onClose={() => setEditOpen(false)} title="Edit project">
        <ProjectForm
          defaultValues={project}
          onSubmit={(values) =>
            updateProject.mutate({ id: project?.data?.id || project?.id, payload: values }, { onSuccess: () => setEditOpen(false) })
          }
          isSubmitting={updateProject.isPending}
          submitLabel="Save changes"
        />
      </Modal>

      <Modal isOpen={isTaskFormOpen} onClose={() => setTaskFormOpen(false)} title={editingTask ? 'Edit task' : 'New task'} size="lg">
        <TaskForm
          defaultValues={editingTask}
          lockProject
          onSubmit={handleTaskSubmit}
          isSubmitting={createTask.isPending || updateTask.isPending}
          submitLabel={editingTask ? 'Save changes' : 'Create task'}
        />
      </Modal>

      <ConfirmationModal
        isOpen={confirmDeleteProject}
        onClose={() => setConfirmDeleteProject(false)}
        onConfirm={() =>
          deleteProject.mutate(project.id, { onSuccess: () => navigate(ROUTES.PROJECTS, { replace: true }) })
        }
        title="Delete project"
        message={`Delete "${project.name}"? All tasks and comments in this project will also be removed.`}
        isLoading={deleteProject.isPending}
      />

      <ConfirmationModal
        isOpen={Boolean(taskToDelete)}
        onClose={() => setTaskToDelete(null)}
        onConfirm={() => deleteTask.mutate(taskToDelete.id, { onSuccess: () => setTaskToDelete(null) })}
        title="Delete task"
        message={`Delete "${taskToDelete?.title}"?`}
        isLoading={deleteTask.isPending}
      />
    </div>
  );
};

export default ProjectDetailPage;
