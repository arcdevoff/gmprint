'use client';
import React from 'react';
import styles from './UserOrders.module.scss';
import Error from '@/components/ui/Error';
import Loading from '@/components/ui/Loading';
import { OrderService } from '@/services/order.service';
import OrdersLayout from '@/components/layouts/Orders';
import OrderCard from '@/components/templates/Order/Card';
import { useDispatch, useSelector } from 'react-redux';
import { useQuery } from 'react-query';
import Pagination from '@/components/ui/Pagination';
import Image from 'next/image';

const UserOrders = () => {
  const dispatch = useDispatch();
  const [page, setPage] = React.useState(1);
  const [search, setSearch] = React.useState('');
  const [status, setStatus] = React.useState(1);
  const settings = useSelector((state) => state.settings);
  const { data, isError, isLoading } = useQuery(
    ['orders', page, search, status],
    () => OrderService.getOrders({ page, search, status }),
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  );

  if (isError) {
    return <Error />;
  }

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div className={styles.root}>
      <OrdersLayout>
        <h1 className="title">Мои заказы</h1>

        <input
          className={styles.search}
          value={search}
          placeholder="Введите номер заказа"
          type="text"
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className={styles.filter}>
          <button onClick={() => setStatus(1)} className={status === 1 && styles.active}>
            Активные заказы
          </button>
          <button onClick={() => setStatus(2)} className={status === 2 && styles.active}>
            История заказов
          </button>
        </div>

        {data.result.length === 0 ? (
          <div className={styles.noResult}>
            <h2>Ничего не найдено</h2>
            <Image src="/images/other/cactus.png" width={140} height={140} alt="no results" />
          </div>
        ) : (
          data.result.map((obj, key) => (
            <OrderCard settings={settings} dispatch={dispatch} data={obj} key={key} />
          ))
        )}

        {data.pages > 0 && <Pagination pages={data.pages} page={page} setPage={setPage} />}
      </OrdersLayout>
    </div>
  );
};

export default UserOrders;
