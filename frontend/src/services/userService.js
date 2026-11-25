import api from './api';

export const userService = {
  getAllUsersAdmin: async (params = {}) => {
    const response = await api.get('/api/users', { params });
    return response.data;
  },

  updateUserStatusAdmin: async (id, data) => {
    const response = await api.put(`/api/users/${id}/status`, data);
    return response.data;
  },

  getFarmerPublicProfile: async (id) => {
    const response = await api.get(`/api/users/farmer/${id}`);
    return response.data;
  },
};
