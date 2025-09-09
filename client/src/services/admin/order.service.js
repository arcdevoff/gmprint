import axios from '@/axios';

export const AdminOrderService = {
  async getOrders(params) {
    params.limit = 12;
    const query = new URLSearchParams(params);
    const { data } = await axios.get('/admin/orders:authorized?' + query);

    return data;
  },

  async deleteOrder(id) {
    const res = await axios.delete(`/admin/orders/${id}:authorized`);
    return res;
  },

  async updateOrder({ id, values }) {
    const res = await axios.patch(`/admin/orders/${id}:authorized`, { ...values });
    return res;
  },

  async getOrder(id) {
    const res = await axios.get(`/admin/orders/${id}:authorized`);
    return res;
  },
};
