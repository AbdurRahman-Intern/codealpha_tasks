import React from 'react';
import { useForm } from 'react-hook-form';
import Input from '../../../components/ui/Input';
import Textarea from '../../../components/ui/Textarea';
import Button from '../../../components/ui/Button';

/**
 * Shared form for both Create and Edit project flows. Passing `defaultValues`
 * switches it into edit mode; the parent (modal) owns submit wiring so this
 * component has zero knowledge of React Query.
 */
const ProjectForm = ({ defaultValues, onSubmit, isSubmitting, submitLabel = 'Create project' }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: defaultValues?.data?.name || defaultValues?.name || "",
      description: defaultValues?.data?.description || defaultValues?.description || "",
      end_date: defaultValues?.data?.end_date || defaultValues?.end_date || "",
    },
  });
  // console.log(defaultValues)

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Project name"
        required
        placeholder="e.g. Website Redesign"
        error={errors.name?.message}
        {...register('name', { required: 'Project name is required' })}
      />
      <Textarea
        label="Description"
        placeholder="What is this project about?"
        error={errors.description?.message}
        {...register('description')}
      />
      <Input
        label="Due date"
        type="date"
        error={errors.end_date?.message}
        {...register('end_date')}
      />
      <div className="flex justify-end gap-2 pt-2">
        <Button type="submit" isLoading={isSubmitting}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
};

export default ProjectForm;
