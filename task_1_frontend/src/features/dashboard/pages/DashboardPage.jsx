import React from 'react';
import { FolderKanban, ListChecks, CheckCircle2, Clock, Flame, TrendingUp } from 'lucide-react';
import StatCard from '../components/StatCard';
import TasksByStatusChart from '../components/TasksByStatusChart';
import TasksByPriorityChart from '../components/TasksByPriorityChart';
import TasksByProjectChart from '../components/TasksByProjectChart';
import TaskListWidget from '../components/TaskListWidget';
import { ROUTES } from '../../../constants/routes';
import { formatPercent } from '../../../utils/formatters';
import {
  useDashboardStats,
  useRecentTasks,
  useMyTasks,
  useUpcomingDeadlines,
} from '../hooks/useDashboard';

/**
 * Top-level overview screen. All data comes from a single aggregated
 * dashboard summary query (see dashboardService), sliced into six stat
 * cards, three charts, and three task-list widgets. Grid breakpoints
 * collapse gracefully down to a single column on mobile.
 */
const DashboardPage = () => {
  //dashboard summary
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: recentTasks, isLoading: recentLoading } = useRecentTasks();

  const { data: myTasks, isLoading: myTasksLoading } = useMyTasks();
  const { data: upcomingDeadlines, isLoading: deadlinesLoading } = useUpcomingDeadlines();


  const cards = [
    { label: 'Total projects', value: stats?.data.total_projects ?? 0, icon: FolderKanban, tone: 'accent' },
    { label: 'Total tasks', value: stats?.data?.statistics?.total_tasks ?? 0, icon: ListChecks, tone: 'neutral' },
    { label: 'Completed', value: stats?.data?.statistics?.done ?? 0, icon: CheckCircle2, tone: 'done' },
    { label: 'In progress', value: stats?.data?.statistics?.in_progress ?? 0, icon: Clock, tone: 'progress' },
    { label: 'High priority', value: stats?.data?.statistics?.high_priority ?? 0, icon: Flame, tone: 'urgent' },
    {
      label: 'Completion rate',
      value: formatPercent(stats?.data?.statistics?.completion_percentage
      ),
      icon: TrendingUp,
      tone: 'accent',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {cards.map((card) => (
          <StatCard key={card.label} {...card} value={statsLoading ? '—' : card.value} />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <TasksByStatusChart />
        <TasksByPriorityChart />
        <TasksByProjectChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <TaskListWidget
          title="Recent tasks"
          tasks={recentTasks}
          isLoading={recentLoading}
          emptyMessage="Recently created tasks will show up here."
          viewAllHref={ROUTES.TASKS}
        />
        <TaskListWidget
          title="My tasks"
          tasks={myTasks}
          isLoading={myTasksLoading}
          emptyMessage="Tasks assigned to you will show up here."
          viewAllHref={ROUTES.TASKS}
        />
        <TaskListWidget
          title="Upcoming deadlines"
          tasks={upcomingDeadlines}
          isLoading={deadlinesLoading}
          emptyMessage="Tasks due soon will show up here."
          showDueDate
        />
      </div>
    </div>
  );
};

export default DashboardPage;
