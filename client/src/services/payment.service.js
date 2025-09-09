import axios from '@/axios';

export const PaymentService = {
  async createPayment(values) {
    const res = await axios.post('/payment:authorized', { ...values });
    return res;
  },
};
