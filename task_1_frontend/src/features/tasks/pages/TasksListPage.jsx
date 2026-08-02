import React, { useState } from 'react';
import { Plus, Calendar } from 'lucide-react';
import Button from '../../../components/ui/Button';
import Modal from '../../../components/ui/Modal';
import ConfirmationModal from '../../../components/ui/ConfirmationModal';
import Table from '../../../components/ui/Table';
import Pagination from '../../../components/ui/Pagination';
import Badge from '../../../components/ui/Badge';
import TaskFilters from '../components/TaskFilters';
import TaskForm from '../components/TaskForm';
import TaskRowActions from '../components/TaskRowActions';
import StatusBadgeDropdown from '../components/StatusBadgeDropdown';
import PriorityBadgeDropdown from '../components/PriorityBadgeDropdown';
import AssigneePicker from '../components/AssigneePicker';
import { useDebounce } from '../../../hooks/useDebounce';
import { usePagination } from '../../../hooks/usePagination';
import { PAGE_SIZE } from '../../../constants/options';
import { formatDate, isOverdue } from '../../../utils/formatters';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../constants/routes';
import { useProjectsQuery } from '../../projects/hooks/useProjects';
import {
  useTasksQuery,
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
} from '../hooks/useTasks';

/**
 * "My Tasks" — the cross-project task list scoped to the current user by
 * default (assignee=me), with full search/filter/sort/pagination against
 * the DRF /tasks/ endpoint.
 */
const TasksListPage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search);
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');
  const [ordering, setOrdering] = useState('-created_at');
  const { page, pageSize, goToPage, reset } = usePagination(1, PAGE_SIZE);

  const [isFormOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);

  const filters = {
    search: debouncedSearch,
    status: status || undefined,
    priority: priority || undefined,
    ordering,
    page,
    page_size: pageSize,
    assignee: 'me',
  };

  const { data, isLoading, isFetching } = useTasksQuery(filters);
  const { data: projectsData } = useProjectsQuery({ page_size: 100 });
  const createTask = useCreateTaskMutation();
  const updateTask = useUpdateTaskMutation();
  const deleteTask = useDeleteTaskMutation();

  const tasks = data?.results || [];
  const count = data?.count || 0;
  const projectOptions = projectsData?.results || [];

  const handleSearchChange = (value) => {
    setSearch(value);
    reset();
  };

  const openCreate = () => {
    setEditingTask(null);
    setFormOpen(true);
  };
  const openEdit = (task) => {
    setEditingTask({ ...task, project: task.project?.id || task.project });
    setFormOpen(true);
  };

  const handleSubmit = (values) => {
    if (editingTask) {
      updateTask.mutate({ id: editingTask.id, payload: values }, { onSuccess: () => setFormOpen(false) });
    } else {
      createTask.mutate(values, { onSuccess: () => setFormOpen(false) });
    }
  };

  const columns = [
    {
      key: 'title',
      header: 'Task',
      sortable: true,
      render: (task) => (
        <div className="min-w-0">
          <p className="font-medium text-ink truncate max-w-xs">{task.title}</p>
          <p className="text-xs text-ink-faint truncate max-w-xs">{task.project?.name}</p>
        </div>
      ),
    },
    { key: 'status', header: 'Status', render: (task) => <StatusBadgeDropdown task={task} /> },
    { key: 'priority', header: 'Priority', render: (task) => <PriorityBadgeDropdown task={task} /> },
    {
      key: 'assignee',
      header: 'Assignee',
      render: (task) => <AssigneePicker task={task} members={task.project?.members || []} />,
    },
    {
      key: 'due_date',
      header: 'Due date',
      sortable: true,
      render: (task) =>
        task?.data?.due_date ? (
          <Badge variant={isOverdue(task?.data?.due_date) && task?.data?.status !== 'done' ? 'danger' : 'neutral'} dot>
            <Calendar className="w-3 h-3" /> {formatDate(task?.data?.due_date)}
          </Badge>
        ) : (
          <span className="text-ink-faint text-xs">—</span>
        ),
    },
    {
      key: 'actions',
      header: '',
      width: '48px',
      render: (task) => (
        <TaskRowActions onEdit={() => openEdit(task)} onDelete={() => setTaskToDelete(task)} />
      ),
    },
  ];


  // console.log(projectOptions)
  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <TaskFilters
          search={search}
          onSearchChange={handleSearchChange}
          status={status}
          onStatusChange={(v) => { setStatus(v); reset(); }}
          priority={priority}
          onPriorityChange={(v) => { setPriority(v); reset(); }}
          ordering={ordering}
          onOrderingChange={setOrdering}
        />
        {/* <Button icon={Plus} onClick={openCreate} className="shrink-0">
          New task
        </Button> */}
      </div>

      <div className={isFetching ? 'opacity-60 transition-opacity' : 'transition-opacity'}>
        <Table
          columns={columns}
          data={tasks}
          isLoading={isLoading}
          emptyTitle="No tasks found"
          emptyDescription="Try adjusting your filters or create a new task."
          sortKey={ordering.replace('-', '')}
          sortDirection={ordering.startsWith('-') ? 'desc' : 'asc'}
          onSort={(key) => setOrdering((prev) => (prev === key ? `-${key}` : key))}
          onRowClick={(task) => navigate(ROUTES.taskDetail(task.id))}
        />
      </div>
      <Pagination page={page} pageSize={pageSize} count={count} onPageChange={goToPage} />

      <Modal isOpen={isFormOpen} onClose={() => setFormOpen(false)} title={editingTask ? 'Edit task' : 'New task'} size="lg">
        <TaskForm
          defaultValues={editingTask}
          projectOptions={projectOptions}
          onSubmit={handleSubmit}
          isSubmitting={createTask.isPending || updateTask.isPending}
          submitLabel={editingTask ? 'Save changes' : 'Create task'}
        />
      </Modal>

      <ConfirmationModal
        isOpen={Boolean(taskToDelete)}
        onClose={() => setTaskToDelete(null)}
        onConfirm={() => deleteTask.mutate(taskToDelete.id, { onSuccess: () => setTaskToDelete(null) })}
        title="Delete task"
        message={`Delete "${taskToDelete?.title}"? This cannot be undone.`}
        isLoading={deleteTask.isPending}
      />
    </div>
  );
};

export default TasksListPage;
