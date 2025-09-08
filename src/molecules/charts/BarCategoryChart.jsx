import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';

const BarCategoryChart = ({ data = [], xKey = 'name', yKey = 'value', color = '#059669', loading = false }) => {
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
          <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey={xKey} tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb' }} />
            <Bar dataKey={yKey} radius={[6, 6, 0, 0]} fill={color} />
          </BarChart>
        </ResponsiveContainer>
  ) : (
        <div className="h-full flex items-center justify-center text-sm text-gray-500">
          Sem dados disponíveis.
        </div>
      )}
    </div>
  );
};

export default BarCategoryChart;
