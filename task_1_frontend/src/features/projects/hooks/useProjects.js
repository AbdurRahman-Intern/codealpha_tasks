import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import toast from "react-hot-toast";
import { projectService } from "../services/projectService";
import { queryKeys } from "../../../constants/queryKeys";

/**
 * List query — `filters` (search/ordering/page) is part of the query key so
 * every distinct filter combination gets its own cache entry. `placeholderData:
 * keepPreviousData` keeps the old page's rows on screen (instead of a full
 * loading flash) while the next page/filter fetches, which feels much
 * smoother for pagination and live search.
 */
export const useProjectsQuery = (filters) =>
  useQuery({
    queryKey: queryKeys.projects.list(filters),
    queryFn: () => projectService.list(filters),
    placeholderData: keepPreviousData,
  });

export const useProjectQuery = (id) =>
  useQuery({
    queryKey: queryKeys.projects.detail(id),
    queryFn: () => projectService.getById(id),
    enabled: Boolean(id),
  });

export const useCreateProjectMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: projectService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.projects.lists() });
      queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.stats });
      toast.success("Project created successfully");
    },
    onError: (error) =>
      toast.error(error?.response?.data?.detail || "Failed to create project"),
  });
};

export const useUpdateProjectMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: projectService.update,
    // Optimistic update: the project detail page should reflect edits
    // instantly rather than waiting on the round trip.
    onMutate: async ({ projectId, payload }) => {
      await queryClient.cancelQueries({
        queryKey: queryKeys.projects.detail(projectId),
      });
      const previous = queryClient.getQueryData(
        queryKeys.projects.detail(projectId),
      );
      queryClient.setQueryData(queryKeys.projects.detail(projectId), (old) => ({
        ...old,
        ...payload,
      }));
      console.log(projectId);
      return { previous, projectId };
    },
    onError: (error, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(
          queryKeys.projects.detail(context.id),
          context.previous,
        );
      }
      toast.error(error?.response?.data?.detail || "Failed to update project");
    },
    onSuccess: () => toast.success("Project updated successfully"),
    onSettled: (_data, _err, { id }) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.projects.detail(id),
      });
      queryClient.invalidateQueries({ queryKey: queryKeys.projects.lists() });
    },
  });
};

export const useDeleteProjectMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: projectService.remove,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.projects.lists() });
      queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.stats });
      toast.success("Project deleted");
    },
    onError: (error) =>
      toast.error(error?.response?.data?.detail || "Failed to delete project"),
  });
};
