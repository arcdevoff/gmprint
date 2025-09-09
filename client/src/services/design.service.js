import axios from '@/axios';

export const DesignService = {
  async uploadDesign(formData) {
    const res = await axios.post('/design/upload:authorized', formData);
    return res;
  },

  async deleteDesign(id) {
    const res = await axios.delete(`/design/${id}:authorized`);
    return res;
  },
};
