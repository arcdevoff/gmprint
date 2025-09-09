import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  sitename: '',
  phone_number: '',
  whatsapp: '',
  schedule: '',
  address: '',
};

const settings = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setSettings: (state, action) => {
      for (let key in action.payload) {
        state[key] = action.payload[key];
      }
    },
  },
});

export const { setSettings } = settings.actions;
export default settings.reducer;
