import axios from '@/axios';

export const AdminSettingService = {
  async updateSettings(values) {
    const res = await axios.patch('/admin/settings:authorized', { ...values });
    return res;
  },
};
