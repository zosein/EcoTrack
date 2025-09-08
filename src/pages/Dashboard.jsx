import React, { useState, useCallback } from 'react';
import Header from '../organisms/Header';
import DashboardStats from '../organisms/DashboardStats';
import ConsumoList from '../organisms/ConsumoList';
import { useDashboard } from '../hooks/useDashboard';
import { useConsumo } from '../hooks/useConsumo';
import Card from '../atoms/Card';
import AreaTrendChart from '../molecules/charts/AreaTrendChart';
import BarCategoryChart from '../molecules/charts/BarCategoryChart';
import DateRangeFilter from '../molecules/DateRangeFilter';

const Dashboard = () => {
  const { stats, dashboardData, loading: statsLoading, refresh } = useDashboard('user123');
  const { consumos, loading: consumosLoading, refresh: refreshConsumos } = useConsumo('user123');

  const [range, setRange] = useState({ startDate: '', endDate: '' });
  const [chartsLoading, setChartsLoading] = useState(false);

  const onRangeChange = (partial) => setRange((r) => ({ ...r, ...partial }));
  const applyFilters = useCallback(async () => {
    setChartsLoading(true);
    try {
      const params = {};
      if (range.startDate) params.startDate = range.startDate;
      if (range.endDate) params.endDate = range.endDate;
      await Promise.all([
        refresh(params), // updates dashboardData and stats with filters
        refreshConsumos(params)
      ]);
    } finally {
      setChartsLoading(false);
    }
  }, [refresh, refreshConsumos, range.startDate, range.endDate]);

  return (
    <div>
      <Header
        title="Dashboard"
        subtitle="Bem-vindo de volta! Monitore seu impacto ambiental."
      />
      
  <div className="p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <DashboardStats 
            stats={stats} 
            loading={statsLoading} 
            asCarousel 
            carouselInterval={3000}
            slidesPerPage={{ base: 1, lg: 2 }}
          />
        </div>
        
        {/* Filtros + Charts */}
        <div className="mb-4">
          <Card title="Filtros de Período">
            <DateRangeFilter
              startDate={range.startDate}
              endDate={range.endDate}
              onChange={onRangeChange}
              onApply={applyFilters}
              loading={chartsLoading || statsLoading}
            />
          </Card>
        </div>

  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-10">
          <Card title="Tendência de Consumo">
            <AreaTrendChart
              data={(dashboardData?.trend || dashboardData?.tendencias || []).map((d) => ({
                date: d.date || d.label || d.periodo || '',
                value: typeof d.value === 'number' ? d.value : (d.total || d.amount || 0),
              }))}
              xKey="date"
              yKey="value"
              loading={chartsLoading || statsLoading}
            />
          </Card>

          <Card title="Distribuição por Categoria" className="lg:col-span-2">
            <BarCategoryChart
              data={(stats?.statistics || []).map((s) => ({
                name: s.type || s.category || 'Outra',
                value: typeof s.total === 'number' ? s.total : (s.average || 0),
              }))}
              xKey="name"
              yKey="value"
              loading={chartsLoading || statsLoading}
            />
          </Card>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Consumos Recentes</h2>
        </div>
        
  <ConsumoList 
          consumos={consumos.slice(0, 5)} 
          loading={consumosLoading}
        />
      </div>
    </div>
  );
};

export default Dashboard;
