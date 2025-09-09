import { configureStore } from '@reduxjs/toolkit';
import settings from './reducers/settings/slice';
import user from './reducers/user/slice';
import cart from './reducers/cart/slice';
import order from './reducers/order/slice';

const store = configureStore({
  reducer: { settings, user, cart, order },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;
