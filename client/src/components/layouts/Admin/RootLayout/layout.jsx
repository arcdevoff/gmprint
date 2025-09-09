'use client';
import { useSelector } from 'react-redux';
import React from 'react';
import { notFound, usePathname } from 'next/navigation';
import styles from './AdminLayout.module.scss';
import Link from 'next/link';

const menuItems = [
  {
    name: 'Настройки',
    url: '/admin',
  },
  {
    name: 'Пользователи',
    url: '/admin/users',
  },
  {
    name: 'Заказы',
    url: '/admin/orders',
  },
  {
    name: 'Статус доставки',
    url: '/admin/delivery/statuses',
  },
  {
    name: 'Статус макета',
    url: '/admin/design/statuses',
  },
];

const AdminLayout = ({ children }) => {
  const user = useSelector((state) => state.user.data);
  const pathname = usePathname();

  React.useEffect(() => {
    if (user.role) {
      if (user.role !== 'admin') {
        notFound();
      }
    }
  }, [user]);

  if (user.role === 'admin') {
    return (
      <div className={styles.root}>
        <div className={styles.menu}>
          {menuItems.map((obj, key) => (
            <Link key={key} href={obj.url} className={styles.item}>
              <span className={pathname === obj.url && styles.active}>{obj.name}</span>
            </Link>
          ))}
        </div>
        <div className={styles.content}>{children}</div>
      </div>
    );
  }
};

export default AdminLayout;
