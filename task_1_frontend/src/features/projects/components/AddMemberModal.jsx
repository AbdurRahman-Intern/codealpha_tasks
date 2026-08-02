import React from 'react';
import { useForm } from 'react-hook-form';
import Modal from '../../../components/ui/Modal';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { PROJECT_MEMBER_ROLES } from '../../../constants/options';
import { useAddMemberMutation } from '../hooks/useProjectMembers';

/**
 * Adds a member to a project by username + role. The backend is expected to
 * resolve the username to a user (or invite them) — this component only cares
 * about collecting the two fields and reporting mutation state.
 */
const AddMemberModal = ({ isOpen, onClose, projectId }) => {
  const addMember = useAddMemberMutation(projectId);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues: { username: '', role: 'viewer' } });

  const onSubmit = (values) => {
    
    addMember.mutate(values, {
      onSuccess: () => {
        reset();
        onClose();
      },
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add member" size="sm">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Username"
          type="text"
          placeholder="teammate"
          error={errors.username?.message}
          {...register('username', {
            required: 'Username is required',
            // pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
          })}
        />
        <div>
          <label className="block text-sm font-medium text-ink mb-1.5">Role</label>
          <select
            className="w-full bg-surface-raised border border-surface-border rounded-lg text-sm text-ink px-3 py-2.5 outline-none focus:border-accent-500"
            {...register('role')}
          >
            {PROJECT_MEMBER_ROLES.filter((r) => r.value !== 'owner').map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex justify-end gap-2 pt-1">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={addMember.isPending}>
            Add member
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddMemberModal;
