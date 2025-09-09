import axios from '@/axios';

export const AdminDeliveryService = {
  async getStatuses() {
    const { data } = await axios.get('/admin/delivery/statuses:authorized');
    return data;
  },

  async createStatus(values) {
    const res = await axios.post('/admin/delivery/statuses:authorized', { ...values });
    return res;
  },

  async deleteStatus(id) {
    const res = await axios.delete(`/admin/delivery/statuses/${id}:authorized`);
    return res;
  },

  async getStatus(id) {
    const res = await axios.get(`/admin/delivery/statuses/${id}:authorized`);
    return res;
  },

  async updateStatus({ id, values }) {
    const res = await axios.patch(`/admin/delivery/statuses/${id}:authorized`, { ...values });
    return res;
  },
};
