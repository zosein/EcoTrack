import api from './api';

// Constrói filtros de período compatíveis com diferentes convenções de APIs
const withDateFilters = (params = {}) => {
  const { startDate, endDate, start_date, end_date, from, to, ...rest } = params || {};
  const start = startDate || start_date || from;
  const end = endDate || end_date || to;

  return {
    ...rest,
    // camelCase
    ...(start ? { startDate: start } : {}),
    ...(end ? { endDate: end } : {}),
    // snake_case
    ...(start ? { start_date: start } : {}),
    ...(end ? { end_date: end } : {}),
    // genéricos
    ...(start ? { from: start, start: start } : {}),
    ...(end ? { to: end, end: end } : {}),
  };
};

// Mapeamento de tipo EN <-> PT conforme Enum do backend
const typeToPT = (t) => ({
  water: 'agua',
  electricity: 'energia',
  transport: 'transporte',
  waste: 'desperdicio',
}[t] || t);

const typeFromPT = (t) => ({
  agua: 'water',
  energia: 'electricity',
  transporte: 'transport',
  desperdicio: 'waste',
}[t] || t);

// Tradução request (frontend -> backend)
const toBackendPayload = (data = {}) => ({
  usuario_id: data.user_id ?? data.usuario_id,
  tipo: typeToPT(data.type ?? data.tipo),
  quantidade: data.amount ?? data.quantidade,
  unidade: data.unit ?? data.unidade,
  descricao: data.description ?? data.descricao,
  data: data.date ?? data.data,
});

// Tradução response (backend -> frontend)
const fromBackendItem = (i = {}) => ({
  id: i.id,
  user_id: i.usuario_id,
  type: typeFromPT(i.tipo),
  amount: i.quantidade,
  unit: i.unidade,
  description: i.descricao,
  date: i.data,
});

export const consumoService = {
  // Consumo
  createConsumo: async (consumoData) => {
    const res = await api.post('/consumo/', toBackendPayload(consumoData));
    return { ...res, data: fromBackendItem(res.data) };
  },

  getConsumos: async (userId, params = {}) => {
    const res = await api.get(`/consumo/${userId}`, { params: withDateFilters(params) });
    const data = Array.isArray(res.data) ? res.data.map(fromBackendItem) : [];
    return { ...res, data };
  },

  updateConsumo: async (consumoId, consumoData) => {
    const res = await api.put(`/consumo/${consumoId}`, toBackendPayload(consumoData));
    return { ...res, data: fromBackendItem(res.data) };
  },

  deleteConsumo: (consumoId) => api.delete(`/consumo/${consumoId}`),

  // Metas (mantidos como estão até definirmos schema)
  createMeta: (metaData) => api.post('/meta/', metaData),
  getMetas: (userId) => api.get(`/meta/${userId}`),

  // Estatísticas e Dashboard (mantidos; adaptar se necessário)
  getStats: (userId, params = {}) => api.get(`/stats/${userId}`, { params: withDateFilters(params) }),
  getDashboard: (userId, params = {}) => api.get(`/dashboard/${userId}`, { params: withDateFilters(params) }),
  getResumoMensal: (userId, year, month) => api.get(`/dashboard/${userId}/mensal`, { params: { year, month } }),
  getTendencias: (userId, days = 30) => api.get(`/dashboard/${userId}/tendencias`, { params: { days } }),
};