'use client';
import { AdminUserService } from '@/services/admin/user.service';
import React from 'react';
import { useQuery } from 'react-query';
import styles from './AdminUsers.module.scss';
import Pagination from '@/components/ui/Pagination';
import Loading from '@/components/ui/Loading';
import Error from '@/components/ui/Error';
import AdminUserCard from '@/components/templates/Admin/User/Card';

const Users = () => {
  const [page, setPage] = React.useState(1);
  const [search, setSearch] = React.useState('');
  const { data, isError, isLoading, refetch } = useQuery(
    ['adminUsers', page, search],
    () => AdminUserService.getUsers({ page, search }),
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

  const deleteUser = (id) => {
    if (window.confirm('Удалить пользователя?')) {
      AdminUserService.deleteUser(id).then((req) => {
        if (req.status === 200) {
          refetch();
        }
      });
    }
  };

  return (
    <div className={styles.root}>
      <h1 className="admin-title">Пользователи</h1>
      <input type="text" placeholder="Поиск" onChange={(e) => setSearch(e.target.value)} />

      <div className={styles.items}>
        {data.result.map((obj, key) => (
          <AdminUserCard key={key} data={obj} deleteUser={deleteUser} />
        ))}
      </div>

      <Pagination pages={data.pages} page={page} setPage={setPage} />
    </div>
  );
};

export default Users;
