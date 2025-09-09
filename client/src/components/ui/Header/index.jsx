'use client';
import React from 'react';
import Image from 'next/image';
import styles from './Header.module.scss';
import { IconShoppingCartFilled, IconUserFilled } from '@tabler/icons-react';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { SettingService } from '@/services/setting.service';
import { setSettings } from '@/redux/reducers/settings/slice';
import useUser from '@/hooks/useUser';
import UserHeaderMenu from '../User/HeaderMenu';
import { usePathname } from 'next/navigation';
import { AppProgressBar as ProgressBar } from 'next-nprogress-bar';
import Menu from './Menu';

const Header = () => {
  const dispatch = useDispatch();
  const { user, logout } = useUser();
  const pathname = usePathname();
  const settings = useSelector((state) => state.settings);
  const [showUserMenu, setShowUserMenu] = React.useState(false);
  const products = useSelector((state) => state.cart.products);

  React.useEffect(() => {
    if (!settings.sitename) {
      SettingService.getSettings().then((res) => {
        dispatch(setSettings(res));
      });
    }
  }, [dispatch, settings.sitename]);

  React.useEffect(() => {
    setShowUserMenu(false);
  }, [pathname]);

  return (
    <>
      <header style={{ position: 'relative' }}>
        <ProgressBar
          height="4px"
          color="#00b67a"
          startPosition={0.3}
          stopDelayMs={200}
          options={{ easing: 'ease', speed: 500 }}
        />

        <div className={styles.root}>
          <Link href="/">
            <Image src="/images/logo.svg" width={90} height={24} alt="logo" />
          </Link>

          <div className={styles.callback}>
            <Link
              href={`tel:${settings.phone_number.replace(/[-\s]/g, '')}`}
              className={styles.phone}>
              {settings.phone_number}
            </Link>

            <span className={styles.schedule}>{settings.schedule}</span>
          </div>

          <div className={styles.menu}>
            <Link className={styles.whatsapp} href={settings.whatsapp} target="_blank">
              <Image src="/images/other/whatsapp.png" alt="whatsapp" width={30} height={30} />
              WhatsApp
            </Link>

            <Link href="/cart" className={styles.cart}>
              <span className={styles.count}>{products.length}</span>
              <IconShoppingCartFilled />
              <span className={styles.text}>Корзина</span>
            </Link>

            {user.email ? (
              <>
                <Link
                  onClick={(e) => {
                    e.preventDefault();
                    setShowUserMenu(!showUserMenu);
                  }}
                  href="">
                  <IconUserFilled />
                  Кабинет
                </Link>
              </>
            ) : (
              <Link href={'/auth/login'}>
                <IconUserFilled />
                Войти
              </Link>
            )}
          </div>
        </div>
        {showUserMenu && (
          <UserHeaderMenu user={user} showUserMenu={setShowUserMenu} logout={logout} />
        )}
      </header>

      <Menu />
    </>
  );
};

export default Header;
