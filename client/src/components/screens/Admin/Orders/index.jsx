'use client';
import React from 'react';
import Pagination from '@/components/ui/Pagination';
import OrdersLayout from '@/components/layouts/Orders';
import styles from './AdminOrders.module.scss';
import Loading from '@/components/ui/Loading';
import Error from '@/components/ui/Error';
import { useQuery } from 'react-query';
import { AdminOrderService } from '@/services/admin/order.service';
import getMessage from '@/utils/getMessage';
import { useDispatch, useSelector } from 'react-redux';
import { setMsg } from '@/redux/reducers/order/slice';
import OrderCard from '@/components/templates/Order/Card';

const AdminOrders = () => {
  const dispatch = useDispatch();
  const [page, setPage] = React.useState(1);
  const [search, setSearch] = React.useState('');
  const [status, setStatus] = React.useState(1);
  const settings = useSelector((state) => state.settings);

  const { data, isError, isLoading, refetch } = useQuery(
    ['adminOrders', page, search, status],
    () => AdminOrderService.getOrders({ page, search, status }),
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

  const deleteOrder = (id) => {
    if (window.confirm('Удалить заказ?')) {
      let msg;
      AdminOrderService.deleteOrder(id)
        .then((req) => {
          msg = getMessage(req);
          refetch();
        })
        .catch((error) => {
          msg = getMessage(error.response);
        })
        .finally(() => {
          if (msg) {
            dispatch(setMsg(msg));
          }
        });
    }
  };

  return (
    <div className={styles.root}>
      <h1 className="admin-title">Заказы</h1>
      <OrdersLayout>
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

        {data.result.map((obj, key) => (
          <OrderCard
            settings={settings}
            admin={true}
            data={obj}
            key={key}
            deleteOrderAdmin={deleteOrder}
          />
        ))}

        <Pagination pages={data.pages} page={page} setPage={setPage} />
      </OrdersLayout>
    </div>
  );
};

export default AdminOrders;
