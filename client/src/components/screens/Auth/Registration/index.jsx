'use client';
import React from 'react';
import { Field, Form, Formik } from 'formik';
import Link from 'next/link';
import InputMask from 'react-input-mask';
import styles from '../Auth.module.scss';
import { AuthService } from '@/services/auth.service';
import getMessage from '@/utils/getMessage';
import useMessage from '@/hooks/useMessage';
import Message from '@/components/ui/Message';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { setAccessToken, setUserDataRefresh } from '@/redux/reducers/user/slice';

const Registration = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [formLoading, setFormLoading] = React.useState(false);
  const { setMessageData, handleMessageClose, messageData } = useMessage();

  const onSubmit = (values) => {
    setFormLoading(true);
    AuthService.register(values)
      .then((res) => {
        dispatch(setAccessToken(res.data.accessToken));
        dispatch(setUserDataRefresh(true));
        router.push('/user/confirm');
        router.refresh('/user/confirm');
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

      <h1 className="title">Регистрация</h1>
      <small>
        Есть аккаунт? <Link href="/auth/login">Войдите</Link>
      </small>

      <Formik
        initialValues={{ name: '', phone_number: '', email: '', password: '' }}
        onSubmit={onSubmit}>
        <Form>
          <Field type="text" name="name" placeholder="Фамилия и имя" />

          <Field
            name="phone_number"
            render={({ field }) => (
              <InputMask
                {...field}
                type="text"
                placeholder="Телефон"
                mask="+7 999 999 99 99"
                maskChar=" "
              />
            )}
          />
          <small className={styles.remark}>Потребуется при оформлении заказа</small>

          <Field name="email" type="email" placeholder="Эл. почта" />
          <Field name="password" type="password" placeholder="Пароль" />

          <button disabled={formLoading} className="main-button" type="submit">
            Зарегистрироваться
          </button>

          <small className={styles.rules}>
            Нажав на кнопку регистрации, вы даете согласие на обработку персональных данных и
            принимаете <Link href="/page/terms-of-use">пользовательское соглашение</Link>
          </small>
        </Form>
      </Formik>
    </div>
  );
};

export default Registration;
