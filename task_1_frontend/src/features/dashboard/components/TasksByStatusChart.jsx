import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import Card from '../../../components/ui/Card';
import Loader from '../../../components/ui/Loader';
import EmptyState from '../../../components/ui/EmptyState';
import { TASK_STATUS } from '../../../constants/options';
import { useTasksByStatus } from '../hooks/useDashboard';

const COLORS = { todo: '#8B93A7', in_progress: '#5B5FEF', in_review: '#F59E0B', done: '#2DD4BF' };

const TooltipContent = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-surface-elevated border border-surface-border rounded-lg px-3 py-2 text-xs shadow-popover">
      <p className="text-ink font-medium">{payload[0].name}</p>
      <p className="text-ink-muted">{payload[0].value} tasks</p>
    </div>
  );
};

const TasksByStatusChart = () => {
  const { data, isLoading } = useTasksByStatus();
  const chartData = (data || []).map((d) => ({
    name: TASK_STATUS.find((s) => s.value === d.status)?.label || d.status,
    value: d.count,
    key: d.status,
  }));
  const total = chartData.reduce((sum, d) => sum + d.value, 0);

  return (
    <Card>
      <h3 className="font-display font-semibold text-ink mb-4">Tasks by status</h3>
      {isLoading ? (
        <div className="h-64 flex items-center justify-center">
          <Loader />
        </div>
      ) : total === 0 ? (
        <EmptyState title="No task data yet" description="Create tasks to see this breakdown." />
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={60} outerRadius={90} paddingAngle={3}>
              {chartData.map((entry) => (
                <Cell key={entry.key} fill={COLORS[entry.key] || '#5B5FEF'} stroke="none" />
              ))}
            </Pie>
            <Tooltip content={<TooltipContent />} />
            <Legend
              iconType="circle"
              formatter={(value) => <span className="text-ink-muted text-xs">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
};

export default TasksByStatusChart;
