import axios from '@/axios';

export const AdminUserService = {
  async getUsers(params) {
    params.limit = 12;
    const query = new URLSearchParams(params);
    const { data } = await axios.get('/admin/users:authorized?' + query);

    return data;
  },

  async getUser(id) {
    const req = await axios.get(`/admin/users/${id}:authorized`);
    return req;
  },

  async updateUser({ id, values }) {
    const req = await axios.patch(`/admin/users/${id}:authorized`, { ...values });
    return req;
  },

  async deleteUser(id) {
    const req = await axios.delete(`/admin/users/${id}:authorized`);
    return req;
  },
};
