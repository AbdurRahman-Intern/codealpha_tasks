/**
 * Centralized React Query key factory.
 *
 * Using factory functions (rather than ad-hoc arrays scattered across
 * components) guarantees consistent keys for cache reads, invalidation,
 * and optimistic updates. Convention: [entity, 'list'|'detail', ...params].
 */
export const queryKeys = {
  auth: {
    me: ['auth', 'me'],
  },

  projects: {
    all: ['projects'],
    lists: () => [...queryKeys.projects.all, 'list'],
    list: (filters) => [...queryKeys.projects.lists(), filters],
    details: () => [...queryKeys.projects.all, 'detail'],
    detail: (id) => [...queryKeys.projects.details(), id],
    members: (id) => [...queryKeys.projects.detail(id), 'members'],
  },

  tasks: {
    all: ['tasks'],
    lists: () => [...queryKeys.tasks.all, 'list'],
    list: (filters) => [...queryKeys.tasks.lists(), filters],
    details: () => [...queryKeys.tasks.all, 'detail'],
    detail: (id) => [...queryKeys.tasks.details(), id],
  },

  comments: {
    all: ['comments'],
    byTask: (taskId) => [...queryKeys.comments.all, 'task', taskId],
  },

  dashboard: {
    stats: ['dashboard', 'stats'],
    tasksByStatus: ['dashboard', 'tasksByStatus'],
    tasksByPriority: ['dashboard', 'tasksByPriority'],
    tasksByProject: ['dashboard', 'tasksByProject'],
    recentTasks: ['dashboard', 'recentTasks'],
    myTasks: ['dashboard', 'myTasks'],
    upcomingDeadlines: ['dashboard', 'upcomingDeadlines'],
  },
};
