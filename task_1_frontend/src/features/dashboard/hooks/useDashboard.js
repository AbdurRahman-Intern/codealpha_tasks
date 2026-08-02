import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "../services/dashboardService";
import { queryKeys } from "../../../constants/queryKeys";

/**
 * The backend returns one aggregated summary object; we still expose it
 * through several distinct-looking selectors (all backed by the SAME
 * cached query) so each dashboard widget can `select()` just the slice it
 * needs without re-fetching or re-shaping data in the component itself.
 */
const useDashboardSummary = () =>
  useQuery({
    queryKey: queryKeys.dashboard.stats,
    queryFn: dashboardService.getSummary,
    staleTime: 60 * 1000,
  });

export const useDashboardStats = () => {
  const { data, ...rest } = useDashboardSummary();
  return { data, ...rest };
};

export const useTasksByStatus = () => {
  const { data, ...rest } = useDashboardSummary();
  return { data: data?.data?.status_chart, ...rest };
};

export const useTasksByPriority = () => {
  const { data, ...rest } = useDashboardSummary();
  return { data: data?.data?.priority_chart, ...rest };
};

export const useTasksByProject = () => {
  const { data, ...rest } = useDashboardSummary();
  return { data: data?.data?.project_chart, ...rest };
};

export const useRecentTasks = () => {
  const { data, ...rest } = useDashboardSummary();
  return { data: data?.data?.recent_tasks, ...rest };
};

export const useMyTasks = () => {
  const { data, ...rest } = useDashboardSummary();
  return { data: data?.data?.my_tasks, ...rest };
};

export const useUpcomingDeadlines = () => {
  const { data, ...rest } = useDashboardSummary();
  return { data: data?.data?.due_today, ...rest };
};
