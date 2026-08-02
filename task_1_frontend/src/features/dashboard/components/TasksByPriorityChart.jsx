import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import Card from '../../../components/ui/Card';
import Loader from '../../../components/ui/Loader';
import EmptyState from '../../../components/ui/EmptyState';
import { TASK_PRIORITY } from '../../../constants/options';
import { useTasksByPriority } from '../hooks/useDashboard';

const COLORS = { low: '#8B93A7', medium: '#5B9EF5', high: '#F59E0B', urgent: '#F43F5E' };

const TooltipContent = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-surface-elevated border border-surface-border rounded-lg px-3 py-2 text-xs shadow-popover">
      <p className="text-ink font-medium">{label}</p>
      <p className="text-ink-muted">{payload[0].value} tasks</p>
    </div>
  );
};

const TasksByPriorityChart = () => {
  const { data, isLoading } = useTasksByPriority();
  const chartData = (data || []).map((d) => ({
    name: TASK_PRIORITY.find((p) => p.value === d.priority)?.label || d.priority,
    value: d.count,
    key: d.priority,
  }));
  const total = chartData.reduce((sum, d) => sum + d.value, 0);

  return (
    <Card>
      <h3 className="font-display font-semibold text-ink mb-4">Tasks by priority</h3>
      {isLoading ? (
        <div className="h-64 flex items-center justify-center">
          <Loader />
        </div>
      ) : total === 0 ? (
        <EmptyState title="No task data yet" description="Create tasks to see this breakdown." />
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={chartData} barCategoryGap="30%">
            <CartesianGrid strokeDasharray="3 3" stroke="#242835" vertical={false} />
            <XAxis dataKey="name" tick={{ fill: '#9399AC', fontSize: 12 }} axisLine={{ stroke: '#242835' }} tickLine={false} />
            <YAxis tick={{ fill: '#9399AC', fontSize: 12 }} axisLine={false} tickLine={false} allowDecimals={false} />
            <Tooltip content={<TooltipContent />} cursor={{ fill: '#191C26' }} />
            <Bar dataKey="value" radius={[6, 6, 0, 0]}>
              {chartData.map((entry) => (
                <Cell key={entry.key} fill={COLORS[entry.key] || '#5B5FEF'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
};

export default TasksByPriorityChart;
