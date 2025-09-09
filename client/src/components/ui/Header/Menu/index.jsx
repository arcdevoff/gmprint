import React from 'react';
import styles from './Menu.module.scss';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const items = [
  {
    name: 'Постеры',
    url: '/calc/poster',
  },
  {
    name: 'Баннеры',
    url: '/calc/banner',
  },
  {
    name: 'Пленки',
    url: '/calc/plenka',
  },
  {
    name: 'Таблички',
    url: '/calc/tablichka',
  },
  {
    name: 'Плоттерная резка',
    url: '/calc/plotter',
  },
];

const Menu = () => {
  const pathname = usePathname();

  if (
    !pathname.startsWith('/admin') &&
    !pathname.startsWith('/cart') &&
    !pathname.startsWith('/user')
  ) {
    return (
      <div className={styles.root}>
        {items.map((obj, key) => (
          <Link key={key} className={obj.url === pathname ? styles.active : ''} href={obj.url}>
            {obj.name}
          </Link>
        ))}
      </div>
    );
  }
};

export default Menu;
