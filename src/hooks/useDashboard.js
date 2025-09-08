import { useState, useEffect, useCallback, useRef } from 'react';
import { consumoService } from '../services/consumoService';

export const useDashboard = (userId, defaultParams = {}) => {
  const [dashboardData, setDashboardData] = useState(null);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const lastParamsRef = useRef(defaultParams);

  const fetchDashboardData = useCallback(async (params = lastParamsRef.current) => {
    if (!userId) return;
    
    try {
      setLoading(true);
      const [dashboardResponse, statsResponse] = await Promise.all([
        consumoService.getDashboard(userId, params),
        consumoService.getStats(userId, params)
      ]);
      
      setDashboardData(dashboardResponse.data);
      setStats(statsResponse.data);
      lastParamsRef.current = params;
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchDashboardData(lastParamsRef.current);
  }, [fetchDashboardData]);

  return {
    dashboardData,
    stats,
    loading,
    error,
  refresh: fetchDashboardData
  };
};