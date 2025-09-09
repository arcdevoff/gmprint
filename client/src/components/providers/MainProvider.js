'use client';
import React from 'react';
import { Provider } from 'react-redux';
import store from '@/redux/store';
import { QueryClient, QueryClientProvider } from 'react-query';
import { YMaps } from '@pbe/react-yandex-maps';

export const queryClient = new QueryClient();

const MainProvider = ({ children }) => {
  return (
    <Provider store={store}>
      <YMaps query={{ apikey: process.env.NEXT_PUBLIC_YANDEX_MAP_API }}>
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
      </YMaps>
    </Provider>
  );
};

export default MainProvider;
