import axios from '@/axios';
import { deleteAllProducts } from '@/redux/reducers/cart/slice';
import store from '@/redux/store';

export const AuthService = {
  async login(values) {
    const res = await axios.post('/auth/login', { ...values });
    return res;
  },

  async register(values) {
    const res = await axios.post('/auth/register', { ...values });
    return res;
  },

  async refreshToken() {
    const res = await axios.get('/auth/refresh');
    return res;
  },

  async logout() {
    const res = await axios.post('/auth/logout');
    store.dispatch(deleteAllProducts());
    return res;
  },
};
