'use client';
import React from 'react';
import { Field, Form, Formik } from 'formik';
import Link from 'next/link';
import styles from '../Auth.module.scss';
import { AuthService } from '@/services/auth.service';
import getMessage from '@/utils/getMessage';
import useMessage from '@/hooks/useMessage';
import Message from '@/components/ui/Message';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { setAccessToken, setUserDataRefresh } from '@/redux/reducers/user/slice';

const Login = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [formLoading, setFormLoading] = React.useState(false);
  const { setMessageData, handleMessageClose, messageData } = useMessage();

  const onSubmit = (values) => {
    setFormLoading(true);
    AuthService.login(values)
      .then((res) => {
        dispatch(setAccessToken(res.data.accessToken));
        dispatch(setUserDataRefresh(true));

        router.push('/u/' + res.data.id);
      })
      .catch((error) => {
        const msg = getMessage(error.response);

        if (msg) {
          setMessageData(msg);
        }
      })
      .finally(() => {
        setFormLoading(false);
      });
  };

  return (
    <div className={styles.root}>
      <Message message={messageData} onClose={handleMessageClose} />

      <h1 className="title">Вход в кабинет</h1>
      <small>
        Нет аккаунта? <Link href="/auth/registration">Зарегистрируйтесь</Link>
      </small>

      <Formik
        initialValues={{ email: '', password: '' }}
        onSubmit={(values) => console.log(values)}>
        <Form>
          <Field name="email" type="email" placeholder="Эл. почта" />
          <Field name="password" type="password" placeholder="Пароль" />

          <button disabled={formLoading} className="main-button" type="submit">
            Войти
          </button>
        </Form>
      </Formik>
    </div>
  );
};

export default Login;
