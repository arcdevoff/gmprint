import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  accessToken: '',
  data: [],
  userDataRefresh: false,
};

const user = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setAccessToken: (state, action) => {
      state.accessToken = action.payload;
    },
    setUserData: (state, action) => {
      state.data = action.payload;
    },
    setUserDataRefresh: (state, action) => {
      state.userDataRefresh = action.payload;
    },
    setUserAddress(state, action) {
      if (state.data.addresses[0].address !== null)
        state.data.addresses = [...state.data.addresses, action.payload];
      else state.data.addresses = [action.payload];
    },
  },
});

export const { setAccessToken, setUserData, setUserDataRefresh, setUserAddress } = user.actions;
export default user.reducer;
