import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import Button from '../../../components/ui/Button';
import Modal from '../../../components/ui/Modal';
import ConfirmationModal from '../../../components/ui/ConfirmationModal';
import Loader from '../../../components/ui/Loader';
import EmptyState from '../../../components/ui/EmptyState';
import Pagination from '../../../components/ui/Pagination';
import SearchBar from '../../../components/layout/SearchBar';
import Dropdown, { DropdownTriggerButton } from '../../../components/ui/Dropdown';
import ProjectCard from '../components/ProjectCard';
import ProjectForm from '../components/ProjectForm';
import { useDebounce } from '../../../hooks/useDebounce';
import { usePagination } from '../../../hooks/usePagination';
import { ORDERING_OPTIONS, PAGE_SIZE } from '../../../constants/options';
import {
  useProjectsQuery,
  useCreateProjectMutation,
  useUpdateProjectMutation,
  useDeleteProjectMutation,
} from '../hooks/useProjects';

/**
 * Main projects dashboard: search + ordering + pagination against a DRF
 * paginated endpoint, with create/edit/delete wired through modals. This
 * page owns all filter state; useProjectsQuery keys off it directly so
 * each unique combination is cached independently by React Query.
 */
const ProjectsListPage = () => {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search);
  const [ordering, setOrdering] = useState('-created_at');
  const { page, pageSize, goToPage, reset } = usePagination(1, PAGE_SIZE);

  const [isFormOpen, setFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [projectToDelete, setProjectToDelete] = useState(null);

  const filters = { search: debouncedSearch, ordering, page, page_size: pageSize };
  const { data, isLoading, isFetching } = useProjectsQuery(filters);

  const createProject = useCreateProjectMutation();
  const updateProject = useUpdateProjectMutation();
  const deleteProject = useDeleteProjectMutation();

  const projects = data?.results || [];
  const count = data?.count || 0;

  const handleSearchChange = (value) => {
    setSearch(value);
    reset();
  };

  const openCreate = () => {
    setEditingProject(null);
    setFormOpen(true);
  };

  const openEdit = (project) => {
    setEditingProject(project);
    setFormOpen(true);
  };

  const handleSubmit = (values) => {
    if (editingProject) {
      updateProject.mutate(
        { id: editingProject.id, payload: values },
        { onSuccess: () => setFormOpen(false) }
      );
    } else {
      createProject.mutate(values, { onSuccess: () => setFormOpen(false) });
    }
  };

  // console.log(projects)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row gap-3 flex-1">
          <SearchBar value={search} onChange={handleSearchChange} placeholder="Search projects..." className="sm:max-w-xs" />
          <Dropdown
            trigger={<DropdownTriggerButton label={ORDERING_OPTIONS.find((o) => o.value === ordering)?.label} />}
            items={ORDERING_OPTIONS.map((o) => ({ key: o.value, label: o.label, onClick: () => setOrdering(o.value) }))}
          />
        </div>
        <Button icon={Plus} onClick={openCreate} className="shrink-0">
          New project
        </Button>
      </div>

      {isLoading ? (
        <div className="py-20 flex justify-center">
          <Loader size="lg" />
        </div>
      ) : projects.length === 0 ? (
        <EmptyState
          title="No projects yet"
          description="Create your first project to start organizing tasks and inviting your team."
          action={
            <Button icon={Plus} onClick={openCreate}>
              New project
            </Button>
          }
        />
      ) : (
        <>
          <div className={`grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 transition-opacity ${isFetching ? 'opacity-60' : ''}`}>
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onEdit={openEdit}
                onDelete={setProjectToDelete}
              />
            ))}
          </div>
          <Pagination page={page} pageSize={pageSize} count={count} onPageChange={goToPage} />
        </>
      )}

      <Modal
        isOpen={isFormOpen}
        onClose={() => setFormOpen(false)}
        title={editingProject ? 'Edit project' : 'New project'}
      >
        <ProjectForm
          defaultValues={editingProject}
          onSubmit={handleSubmit}
          isSubmitting={createProject.isPending || updateProject.isPending}
          submitLabel={editingProject ? 'Save changes' : 'Create project'}
        />
      </Modal>

      <ConfirmationModal
        isOpen={Boolean(projectToDelete)}
        onClose={() => setProjectToDelete(null)}
        onConfirm={() =>
          deleteProject.mutate(projectToDelete.id, { onSuccess: () => setProjectToDelete(null) })
        }
        title="Delete project"
        message={`Delete "${projectToDelete?.name}"? All associated tasks and comments will also be removed.`}
        isLoading={deleteProject.isPending}
      />
    </div>
  );
};

export default ProjectsListPage;
