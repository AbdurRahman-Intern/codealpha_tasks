import React, { useState } from 'react';
import { UserMinus, UserPlus, Shield } from 'lucide-react';
import Avatar from '../../../components/ui/Avatar';
import Badge from '../../../components/ui/Badge';
import Button from '../../../components/ui/Button';
import Dropdown from '../../../components/ui/Dropdown';
import ConfirmationModal from '../../../components/ui/ConfirmationModal';
import Loader from '../../../components/ui/Loader';
import EmptyState from '../../../components/ui/EmptyState';
import AddMemberModal from './AddMemberModal';
import { PROJECT_MEMBER_ROLES } from '../../../constants/options';
import {
  useProjectMembersQuery,
  useUpdateMemberRoleMutation,
  useRemoveMemberMutation,
} from '../hooks/useProjectMembers';

/**
 * Full members panel for a project's detail page: list, add, change role,
 * remove. Role changes are optimistic (see useUpdateMemberRoleMutation),
 * removal goes through the shared ConfirmationModal.
 */
const ProjectMembersList = ({ projectId, canManage = true }) => {
  const { data: members = [], isLoading } = useProjectMembersQuery(projectId);
  const updateRole = useUpdateMemberRoleMutation(projectId);
  const removeMember = useRemoveMemberMutation(projectId);
  const [isAddOpen, setAddOpen] = useState(false);
  const [memberToRemove, setMemberToRemove] = useState(null);

  console.log(members?.data)

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold text-ink">Members ({members?.data?.length})</h3>
        {canManage && (
          <Button size="sm" icon={UserPlus} onClick={() => setAddOpen(true)}>
            Add member
          </Button>
        )}
      </div>

      {isLoading ? (
        <div className="py-8 flex justify-center">
          <Loader />
        </div>
      ) : members?.data?.length === 0 ? (
        <EmptyState title="No members yet" description="Add teammates to start collaborating." />
      ) : (
        <ul className="space-y-2">
          {members?.data?.map((member) => (
            <li
              key={member?.id}
              className="flex items-center justify-between gap-3 p-3 rounded-lg border border-surface-border bg-surface-raised"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Avatar src={member.user?.avatar} name={member?.username} size="sm" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink truncate">
                    {member?.username}
                  </p>
                  <p className="text-xs text-ink-faint truncate">{member?.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {canManage && member.role !== 'manager' ? (
                  <Dropdown
                    align="right"
                    trigger={
                      <Badge variant="accent" dot>
                        <Shield className="w-3 h-3" /> {PROJECT_MEMBER_ROLES.find((r) => r.value === member.role)?.label}
                      </Badge>
                    }
                    items={PROJECT_MEMBER_ROLES.filter((r) => r.value !== 'manager').map((r) => ({
                      key: r.value,
                      label: r.label,
                      onClick: () => updateRole.mutate({ memberId: member.id, role: r.value }),
                    }))}
                  />
                ) : (
                  <Badge variant="accent" dot>
                    {PROJECT_MEMBER_ROLES.find((r) => r.value === member.role)?.label}
                  </Badge>
                )}

                {canManage && member.role !== 'manager' && (
                  <button
                    onClick={() => setMemberToRemove(member)}
                    className="text-ink-faint hover:text-priority-urgent p-1.5 rounded-md hover:bg-priority-urgent/10"
                    aria-label="Remove member"
                  >
                    <UserMinus className="w-4 h-4" />
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      <AddMemberModal isOpen={isAddOpen} onClose={() => setAddOpen(false)} projectId={projectId} />

      <ConfirmationModal
        isOpen={Boolean(memberToRemove)}
        onClose={() => setMemberToRemove(null)}
        onConfirm={() =>
          removeMember.mutate(memberToRemove.id, { onSuccess: () => setMemberToRemove(null) })
        }
        title="Remove member"
        message={`Remove ${memberToRemove?.user?.full_name || memberToRemove?.user?.username} from this project?`}
        confirmLabel="Remove"
        isLoading={removeMember.isPending}
      />
    </div>
  );
};

export default ProjectMembersList;
