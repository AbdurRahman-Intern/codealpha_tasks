import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Card from '../../../components/ui/Card';
import Loader from '../../../components/ui/Loader';
import EmptyState from '../../../components/ui/EmptyState';
import { useTasksByProject } from '../hooks/useDashboard';

const TooltipContent = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-surface-elevated border border-surface-border rounded-lg px-3 py-2 text-xs shadow-popover">
      <p className="text-ink font-medium">{label}</p>
      <p className="text-ink-muted">{payload[0].value} tasks</p>
    </div>
  );
};

/**
 * Horizontal bar chart — reads more naturally than vertical bars once
 * project names get long, and scales better as the project count grows.
 */
const TasksByProjectChart = () => {
  const { data, isLoading } = useTasksByProject();
  const chartData = (data || []).map((d) => ({ name: d.project, value: d.count }));

  return (
    <Card>
      <h3 className="font-display font-semibold text-ink mb-4">Tasks by project</h3>
      {isLoading ? (
        <div className="h-64 flex items-center justify-center">
          <Loader />
        </div>
      ) : chartData.length === 0 ? (
        <EmptyState title="No project data yet" description="Create a project with tasks to see this breakdown." />
      ) : (
        <ResponsiveContainer width="100%" height={Math.max(200, chartData.length * 44)}>
          <BarChart data={chartData} layout="vertical" margin={{ left: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#242835" horizontal={false} />
            <XAxis type="number" tick={{ fill: '#9399AC', fontSize: 12 }} axisLine={false} tickLine={false} allowDecimals={false} />
            <YAxis
              type="category"
              dataKey="name"
              width={120}
              tick={{ fill: '#E7E9EE', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<TooltipContent />} cursor={{ fill: '#191C26' }} />
            <Bar dataKey="value" fill="#5B5FEF" radius={[0, 6, 6, 0]} barSize={18} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
};

export default TasksByProjectChart;
