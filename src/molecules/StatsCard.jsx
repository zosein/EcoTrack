import React from 'react';
import { motion } from 'framer-motion';
import Card from '../atoms/Card';
import { ArrowUp, ArrowDown } from 'react-feather';

const StatsCard = ({ title, value, unit, icon, trend, variant = 'default' }) => {
  const variantClasses = {
    default: {
      bg: 'bg-gray-100',
      text: 'text-gray-600',
    },
    success: {
      bg: 'bg-emerald-100',
      text: 'text-emerald-600',
    },
    warning: {
      bg: 'bg-yellow-100',
      text: 'text-yellow-600',
    },
    danger: {
      bg: 'bg-red-100',
      text: 'text-red-600',
    },
    info: {
      bg: 'bg-sky-100',
      text: 'text-sky-600',
    },
  };

  const hasTrend = typeof trend === 'number' && !Number.isNaN(trend);
  const trendIcon = hasTrend && trend >= 0 ? <ArrowUp size={16} /> : <ArrowDown size={16} />;
  const trendColor = hasTrend && trend >= 0 ? 'text-emerald-600' : 'text-red-600';

  return (
    <motion.div initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.2 }}>
  <Card className="p-0 overflow-hidden">
  <div className="p-6 flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
          <div className="flex items-baseline mt-2">
            <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">{value}</p>
            {unit && <p className="ml-1.5 text-sm text-gray-500 dark:text-gray-400">{unit}</p>}
          </div>
        </div>
        <div className={`flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full ${variantClasses[variant].bg} dark:bg-opacity-40`}> 
          <div className={`text-2xl ${variantClasses[variant].text}`}>
            {icon}
          </div>
        </div>
      </div>
      {hasTrend && (
        <div className="bg-gray-50 dark:bg-gray-800/60 px-6 py-3 border-t border-gray-100 dark:border-gray-800">
          <div className={`flex items-center text-sm ${trendColor}`}>
            {trendIcon}
            <span className="ml-1.5">{Math.abs(trend)}% vs. mês anterior</span>
          </div>
        </div>
      )}
      </Card>
    </motion.div>
  );
};

export default StatsCard;
