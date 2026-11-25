import api from './api';

export const analyticsService = {
  getFarmerAnalytics: async () => {
    const response = await api.get('/api/analytics/farmer');
    return response.data;
  },

  getAdminAnalytics: async () => {
    const response = await api.get('/api/analytics/admin');
    return response.data;
  },
};
