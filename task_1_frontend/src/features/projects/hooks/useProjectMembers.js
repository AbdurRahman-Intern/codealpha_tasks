import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { projectService } from '../services/projectService';
import { queryKeys } from '../../../constants/queryKeys';

export const useProjectMembersQuery = (projectId) =>
  useQuery({
    queryKey: queryKeys.projects.members(projectId),
    queryFn: () => projectService.listMembers(projectId),
    enabled: Boolean(projectId),
  });

export const useAddMemberMutation = (projectId) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) => projectService.addMember({ projectId, payload }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.projects.members(projectId) });
      toast.success('Member added to project');
    },
    onError: (error) => toast.error(error?.response?.data?.detail || 'Failed to add member'),
  });
};

export const useUpdateMemberRoleMutation = (projectId) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ memberId, role }) => projectService.updateMemberRole({ projectId, memberId, role }),
    // Optimistic role change — updates the member list instantly.
    onMutate: async ({ memberId, role }) => {
      const key = queryKeys.projects.members(projectId);
      await queryClient.cancelQueries({ queryKey: key });
      const previous = queryClient.getQueryData(key);
      queryClient.setQueryData(key, (old) =>
        Array.isArray(old) ? old.map((m) => (m.id === memberId ? { ...m, role } : m)) : old
      );
      return { previous };
    },
    onError: (error, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(queryKeys.projects.members(projectId), context.previous);
      }
      toast.error(error?.response?.data?.detail || 'Failed to update role');
    },
    onSuccess: () => toast.success('Member role updated'),
    onSettled: () => queryClient.invalidateQueries({ queryKey: queryKeys.projects.members(projectId) }),
  });
};

export const useRemoveMemberMutation = (projectId) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (memberId) => projectService.removeMember({ projectId, memberId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.projects.members(projectId) });
      toast.success('Member removed');
    },
    onError: (error) => toast.error(error?.response?.data?.detail || 'Failed to remove member'),
  });
};
