import React from 'react';
import { useForm } from 'react-hook-form';
import Input from '../../../components/ui/Input';
import Textarea from '../../../components/ui/Textarea';
import Button from '../../../components/ui/Button';
import { TASK_STATUS, TASK_PRIORITY } from '../../../constants/options';
import AssigneePicker from './AssigneePicker';
import { useParams } from 'react-router-dom';
import { useProjectMembersQuery } from '../../projects/hooks/useProjectMembers';

/**
 * Shared create/edit form for tasks. `projectOptions` lets the parent
 * decide which projects are selectable (e.g. locked to the current
 * project when created from a Project Detail page).
 */
const TaskForm = ({
  defaultValues,
  onSubmit,
  isSubmitting,
  submitLabel = 'Create task',
  projectOptions = [],
  lockProject = false,
}) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: defaultValues || {
      title: '',
      description: '',
      project: projectOptions[0]?.id || '',
      status: 'todo',
      priority: 'medium',
      due_date: '',
      assigned_to: null
    },
  });

  // console.log(defaultValues)
  // console.log(projectOptions)
  const { projectId } = useParams();

  const id = defaultValues?.project || projectId;
  // console.log(id)
  const { data: members = [], isLoading } = useProjectMembersQuery(id);
  // console.log(members)

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Task title"
        required
        placeholder="e.g. Design the onboarding flow"
        error={errors.title?.message}
        {...register('title', { required: 'Task title is required' })}
      />
      <Textarea
        label="Description"
        placeholder="Add more detail about this task..."
        error={errors.description?.message}
        {...register('description')}
      />

      {!lockProject && (
        <div>
          <label className="block text-sm font-medium text-ink mb-1.5">Project</label>
          <select
            className="w-full bg-surface-raised border border-surface-border rounded-lg text-sm text-ink px-3 py-2.5 outline-none focus:border-accent-500"
            {...register('project', { required: 'Project is required' })}
          >
            {projectOptions.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-ink mb-1.5">Status</label>
          <select
            className="w-full bg-surface-raised border border-surface-border rounded-lg text-sm text-ink px-3 py-2.5 outline-none focus:border-accent-500"
            {...register('status')}
          >
            {TASK_STATUS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-ink mb-1.5">Priority</label>
          <select
            className="w-full bg-surface-raised border border-surface-border rounded-lg text-sm text-ink px-3 py-2.5 outline-none focus:border-accent-500"
            {...register('priority')}
          >
            {TASK_PRIORITY.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      {/* <AssigneePicker /> */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-ink mb-1.5">Member</label>
          <select
            className="w-full bg-surface-raised border border-surface-border rounded-lg text-sm text-ink px-3 py-2.5 outline-none focus:border-accent-500"
            {...register('assigned_to')}
          >
            {members?.data?.map((mem) => (
              <option key={mem.id} value={mem.id}>
                {mem.username}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Input label="Due date" type="date" error={errors.due_date?.message} {...register('due_date')} />
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="submit" isLoading={isSubmitting}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
};

export default TaskForm;
