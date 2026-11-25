import api from './api';

export const orderService = {
  createOrder: async (orderData) => {
    const response = await api.post('/api/orders', orderData);
    return response.data;
  },

  getMyOrders: async () => {
    const response = await api.get('/api/orders/my-orders');
    return response.data;
  },

  getOrderById: async (id) => {
    const response = await api.get(`/api/orders/${id}`);
    return response.data;
  },

  getFarmerOrders: async () => {
    const response = await api.get('/api/orders/farmer/orders');
    return response.data;
  },

  getAllOrdersAdmin: async (params = {}) => {
    const response = await api.get('/api/orders/admin/all', { params });
    return response.data;
  },

  updateOrderStatus: async (id, statusData) => {
    const response = await api.put(`/api/orders/${id}/status`, statusData);
    return response.data;
  },
};
