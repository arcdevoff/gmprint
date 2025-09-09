'use client';
import React from 'react';
import styles from './AdminUserCard.module.scss';
import Link from 'next/link';

const AdminUserCard = ({ data, deleteUser }) => {
  return (
    <div className={styles.root}>
      <span>{data.name}</span>
      <span>{data.email}</span>
      <span>
        Статус:{' '}
        <small style={data.status ? { color: 'green' } : { color: 'red' }}>
          {data.status ? 'Электронная почта подтверждена' : 'Электронная почта не подтверждена'}
        </small>
      </span>
      <span>
        Роль: <small>{data.role}</small>
      </span>

      <div className={styles.actions}>
        <button onClick={() => deleteUser(data.id)} className={styles.delete}>
          Удалить
        </button>
        <Link className={styles.edit} href={`/admin/users/${data.id}`}>
          Редактировать
        </Link>
      </div>
    </div>
  );
};

export default AdminUserCard;
