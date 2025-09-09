'use client';
import { useRouter, useSearchParams } from 'next/navigation';
import styles from './UserConfirm.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import { UserService } from '@/services/user.service';
import { AuthService } from '@/services/auth.service';
import { setAccessToken, setUserData, setUserDataRefresh } from '@/redux/reducers/user/slice';

const UserConfirm = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const user = useSelector((state) => state.user.data);

  if (user.status > -1) {
    if (!token) {
      if (user.status === 1) {
        router.push('/user');
        return '';
      } else {
        return (
          <div className={styles.root}>
            <h1 className="title">Регистрация</h1>
            <span>
              Подтвердите свой адрес электронной почты, перейдя по ссылке, которую мы отправили на{' '}
              <span className={styles.email}>{user.email}</span>
            </span>
          </div>
        );
      }
    }

    UserService.confirm(token)
      .then((res) => {
        if (res.status === 200) {
          dispatch(setUserDataRefresh(true));
          router.push('/user');
        }
      })
      .catch(async () => {
        await AuthService.logout();
        dispatch(setUserData(''));
        router.push('/');
      });

    return;
  }
};

export default UserConfirm;
