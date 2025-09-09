import axios from '@/axios';

export const UserService = {
  async getUser() {
    const res = await axios.get('/user/profile:authorized');
    return res;
  },

  async updateProfile(values) {
    const res = await axios.patch('/user/profile:authorized', { ...values });
    return res;
  },

  async confirm(token) {
    const res = await axios.post('/user/confirm:authorized', { token });
    return res;
  },

  async updateAddress({ id, values }) {
    const res = await axios.patch(`/user/address/${id}:authorized`, { ...values });
    return res;
  },

  async addAddress(values) {
    const res = await axios.post(`/user/address:authorized`, { ...values });
    return res;
  },

  async deleteAddress(id) {
    const res = await axios.delete(`/user/address/${id}:authorized`);
    return res;
  },

  async getCart(ids = false) {
    let res;

    if (ids) {
      res = await axios.get('/user/cart?ids=true:authorized');
    } else {
      res = await axios.get('/user/cart:authorized');
    }

    return res.data;
  },
};
