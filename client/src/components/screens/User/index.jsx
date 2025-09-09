'use client';
import styles from './User.module.scss';
import { Field, Form, Formik } from 'formik';
import { useRouter } from 'next/navigation';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import InputMask from 'react-input-mask';
import useMessage from '@/hooks/useMessage';
import Message from '@/components/ui/Message';
import { UserService } from '@/services/user.service';
import getMessage from '@/utils/getMessage';
import { setUserDataRefresh } from '@/redux/reducers/user/slice';

const User = () => {
  const user = useSelector((state) => state.user.data);
  const dispatch = useDispatch();
  const [formLoading, setFormLoading] = React.useState(false);
  const { setMessageData, handleMessageClose, messageData } = useMessage();

  const onSubmit = (values) => {
    let msg;
    setFormLoading(true);
    UserService.updateProfile(values)
      .then((req) => {
        msg = getMessage(req);
        dispatch(setUserDataRefresh(true));
      })
      .catch((error) => {
        if (error.response) msg = getMessage(error.response);
      })
      .finally(() => {
        if (msg) {
          setMessageData(msg);
        }

        setFormLoading(false);
      });
  };

  if (user.status !== 0 && user.name) {
    return (
      <div className={styles.root}>
        <Message message={messageData} onClose={handleMessageClose} />

        <h1 className="title">Настройки</h1>

        <Formik
          initialValues={{ name: user.name, phone_number: user.phone_number }}
          onSubmit={onSubmit}>
          <Form>
            <div className={styles.grid}>
              <div className="floatingInput">
                <label for="name">Фамилия и имя</label>
                <Field type="text" id="name" name="name" />
              </div>

              <div className="floatingInput">
                <label for="phone_number">Телефон</label>
                <Field
                  id="phone_number"
                  name="phone_number"
                  render={({ field }) => (
                    <InputMask {...field} type="text" mask="+7 999 999 99 99" maskChar=" " />
                  )}
                />
              </div>
            </div>

            <button disabled={formLoading} className="main-button" type="submit">
              Сохранить
            </button>
          </Form>
        </Formik>
      </div>
    );
  }
};

export default User;
