import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const AreaTrendChart = ({ data = [], xKey = 'date', yKey = 'value', color = '#10b981', loading = false }) => {
  if (!Array.isArray(data)) return null;

  const hasData = data.length > 0;

  return (
    <div className="w-full h-56 sm:h-64">
      {loading ? (
        <div className="h-full animate-pulse flex flex-col gap-3">
          <div className="h-5 w-24 bg-gray-200 dark:bg-gray-800 rounded" />
          <div className="flex-1 bg-gray-100 dark:bg-gray-800/60 rounded" />
        </div>
      ) : hasData ? (
  <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="areaColor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.25} />
                <stop offset="95%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={typeof window !== 'undefined' && document.documentElement.classList.contains('dark') ? '#374151' : '#e5e7eb'} />
            <XAxis dataKey={xKey} tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', background: document.documentElement.classList.contains('dark') ? '#111827' : '#ffffff', color: document.documentElement.classList.contains('dark') ? '#e5e7eb' : '#111827' }} />
            <Area type="monotone" dataKey={yKey} stroke={color} fillOpacity={1} fill="url(#areaColor)" />
          </AreaChart>
        </ResponsiveContainer>
  ) : (
        <div className="h-full flex items-center justify-center text-sm text-gray-500">
          Sem dados para o período selecionado.
        </div>
      )}
    </div>
  );
};

export default AreaTrendChart;
