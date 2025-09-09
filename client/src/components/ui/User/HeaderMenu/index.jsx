import Link from 'next/link';
import styles from './UserHeaderMenu.module.scss';
import {
  IconLogout,
  IconMap,
  IconUserSquareRounded,
  IconSettings,
  IconBox,
} from '@tabler/icons-react';

const items = [
  {
    url: '/user/orders',
    name: 'Мои заказы',
    icon: <IconBox />,
  },
  {
    url: '/user/delivery',
    name: 'Адреса доставки',
    icon: <IconMap />,
  },
  {
    url: '/user',
    name: 'Настройки',
    icon: <IconSettings />,
  },
];

const UserHeaderMenu = ({ showUserMenu, user, logout }) => {
  return (
    <div className={styles.root}>
      {user.role === 'admin' && (
        <Link className={styles.item} href="/admin">
          <IconUserSquareRounded />
          Админ-панель
        </Link>
      )}

      {items.map((obj, key) => (
        <Link key={key} className={styles.item} href={obj.url}>
          {obj.icon} {obj.name}
        </Link>
      ))}

      <Link
        className={`${styles.item} ${styles.logout}`}
        onClick={() => {
          logout();
          showUserMenu(false);
        }}
        href="#">
        <IconLogout />
        Выйти
      </Link>
    </div>
  );
};

export default UserHeaderMenu;
