import { useQuery, useMutation, useQueryClient, keepPreviousData } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { taskService } from '../services/taskService';
import { queryKeys } from '../../../constants/queryKeys';

export const useTasksQuery = (filters) =>
  useQuery({
    queryKey: queryKeys.tasks.list(filters),
    queryFn: () => taskService.list(filters),
    placeholderData: keepPreviousData,
  });

export const useTaskQuery = (id) =>
  useQuery({
    queryKey: queryKeys.tasks.detail(id),
    queryFn: () => taskService.getById(id),
    enabled: Boolean(id),
  });

const invalidateTaskLists = (queryClient) => {
  queryClient.invalidateQueries({ queryKey: queryKeys.tasks.lists() });
  queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.stats });
  queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.tasksByStatus });
  queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.tasksByPriority });
  queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.recentTasks });
};

export const useCreateTaskMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: taskService.create,
    onSuccess: () => {
      invalidateTaskLists(queryClient);
      toast.success('Task created successfully');
    },
    onError: (error) => toast.error(error?.response?.data?.detail || 'Failed to create task'),
  });
};

export const useUpdateTaskMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: taskService.update,
    onSuccess: (_data, { id }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.tasks.detail(id) });
      invalidateTaskLists(queryClient);
      toast.success('Task updated successfully');
    },
    onError: (error) => toast.error(error?.response?.data?.detail || 'Failed to update task'),
  });
};

export const useDeleteTaskMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: taskService.remove,
    onSuccess: () => {
      invalidateTaskLists(queryClient);
      toast.success('Task deleted');
    },
    onError: (error) => toast.error(error?.response?.data?.detail || 'Failed to delete task'),
  });
};

/**
 * Status changes happen constantly (drag between columns, quick dropdown
 * in a table row) so this gets a dedicated optimistic mutation: the task's
 * cached detail AND every matching list entry update instantly, then get
 * reconciled with the server response.
 */
export const useChangeTaskStatusMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: taskService.changeStatus,
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.tasks.detail(id) });
      const previousDetail = queryClient.getQueryData(queryKeys.tasks.detail(id));
      queryClient.setQueryData(queryKeys.tasks.detail(id), (old) => (old ? { ...old, status } : old));

      queryClient.setQueriesData({ queryKey: queryKeys.tasks.lists() }, (old) => {
        if (!old?.results) return old;
        return { ...old, results: old.results.map((t) => (t.id === id ? { ...t, status } : t)) };
      });

      return { previousDetail, id };
    },
    onError: (error, _vars, context) => {
      if (context?.previousDetail) {
        queryClient.setQueryData(queryKeys.tasks.detail(context.id), context.previousDetail);
      }
      toast.error('Failed to update status');
    },
    onSettled: () => invalidateTaskLists(queryClient),
  });
};

export const useChangeTaskPriorityMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: taskService.changePriority,
    onSuccess: (_data, { id }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.tasks.detail(id) });
      invalidateTaskLists(queryClient);
      toast.success('Priority updated');
    },
    onError: () => toast.error('Failed to update priority'),
  });
};

export const useAssignTaskMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: taskService.assign,
    onSuccess: (_data, { id }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.tasks.detail(id) });
      invalidateTaskLists(queryClient);
      toast.success('Task reassigned');
    },
    onError: () => toast.error('Failed to reassign task'),
  });
};
