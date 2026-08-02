import api from "../../../api/axios";

/**
 * Dashboard service — assumed a dedicated DRF aggregation endpoint that
 * returns everything needed for the overview screen in one call:
 *   GET /dashboard/summary/ -> {
 *     stats: { total_projects, total_tasks, completed_tasks, in_progress_tasks, high_priority_tasks, completion_percentage },
 *     tasks_by_status: [{ status, count }],
 *     tasks_by_priority: [{ priority, count }],
 *     tasks_by_project: [{ project, count }],
 *     recent_tasks: [...],
 *     my_tasks: [...],
 *     upcoming_deadlines: [...],
 *   }
 * If your backend instead exposes these as separate endpoints, split this
 * single call into one per section — the hooks below are already keyed
 * independently so that change is isolated to this file.
 */
export const dashboardService = {
  getSummary: async () => {
    const { data } = await api.get("/tasks/dashboard/");
    return data;
  },
};
