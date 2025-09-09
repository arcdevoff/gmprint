import axios from '@/axios';

export const OrderService = {
  async getOrders(params) {
    params.limit = 12;
    const query = new URLSearchParams(params);
    const { data } = await axios.get('/orders:authorized?' + query);

    return data;
  },

  async createOrder(params) {
    const res = await axios.post('/orders:authorized', { ...params });
    return res;
  },

  async getOrder(id) {
    const res = await axios.get(`/orders/${id}:authorized`);
    return res;
  },

  async updateOrder({ id, params }) {
    const res = await axios.patch(`/orders/${id}:authorized`, { params });
    return res;
  },

  async deleteOrder(id) {
    const res = await axios.delete(`/orders/${id}:authorized`);
    return res;
  },

  async changeDesignComment({ id, comment }) {
    const res = await axios.patch(`/orders//${id}/design/comment/:authorized`, { comment });
    return res;
  },

  async changeOrderComment({ id, comment }) {
    const res = await axios.patch(`/orders//${id}/comment/:authorized`, { comment });
    return res;
  },
};
