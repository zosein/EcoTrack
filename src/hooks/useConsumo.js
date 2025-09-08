import { useState, useEffect, useCallback, useRef } from 'react';
import { consumoService } from '../services/consumoService';

export const useConsumo = (userId, defaultParams = {}) => {
  const [consumos, setConsumos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const lastParamsRef = useRef(defaultParams);

  const fetchConsumos = useCallback(async (params = lastParamsRef.current) => {
    if (!userId) return;
    
    try {
      setLoading(true);
      const response = await consumoService.getConsumos(userId, params);
      setConsumos(response.data);
      lastParamsRef.current = params;
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  const createConsumo = async (consumoData) => {
    try {
      const response = await consumoService.createConsumo(consumoData);
      setConsumos(prev => [response.data, ...prev]);
      return response.data;
    } catch (err) {
      setError(err);
      throw err;
    }
  };

  const updateConsumo = async (consumoId, consumoData) => {
    try {
      const response = await consumoService.updateConsumo(consumoId, consumoData);
      setConsumos(prev => 
        prev.map(item => item.id === consumoId ? response.data : item)
      );
      return response.data;
    } catch (err) {
      setError(err);
      throw err;
    }
  };

  const deleteConsumo = async (consumoId) => {
    try {
      await consumoService.deleteConsumo(consumoId);
      setConsumos(prev => prev.filter(item => item.id !== consumoId));
    } catch (err) {
      setError(err);
      throw err;
    }
  };

  useEffect(() => {
    fetchConsumos(lastParamsRef.current);
  }, [fetchConsumos]);

  return {
    consumos,
    loading,
    error,
    createConsumo,
    updateConsumo,
    deleteConsumo,
  refresh: fetchConsumos
  };
};