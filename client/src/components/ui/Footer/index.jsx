'use client';
import Link from 'next/link';
import styles from './Footer.module.scss';
import { useSelector } from 'react-redux';
import Image from 'next/image';

const menu = [
  {
    url: '/page/contacts',
    name: 'Контакты',
  },
  {
    url: '/page/about',
    name: 'О компании',
  },
  {
    url: '/page/refund',
    name: 'Возврат',
  },
  {
    url: '/page/payment',
    name: 'Оплата и доставка',
  },
  {
    url: '/page/terms-of-use',
    name: 'Пользовательское соглашение',
  },
  {
    url: '/page/privacy',
    name: 'Политика конфиденциальности',
  },
];

const Footer = () => {
  const settings = useSelector((state) => state.settings);

  return (
    <div className={styles.root}>
      <div className={styles.info}>
        <Link
          className={styles.phone_number}
          href={'tel:' + settings.phone_number.replace(/[-\s]/g, '')}>
          {settings.phone_number}
        </Link>

        <span>{settings.address}</span>

        <Link className={styles.whatsapp} href={settings.whatsapp} target="_blank">
          <Image src="/images/other/whatsapp.png" width={28} height={28} alt="whatsapp" />
          WhatsApp
        </Link>
      </div>

      <div className={styles.menu}>
        {menu.map((obj, index) => (
          <Link scroll={true} key={index} href={obj.url}>
            {obj.name}
          </Link>
        ))}
      </div>

      <div className={styles.text}>
        © 2022-{new Date().getFullYear()} Типография «{settings.sitename}»
      </div>
    </div>
  );
};

export default Footer;
