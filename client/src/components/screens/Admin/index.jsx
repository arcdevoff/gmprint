'use client';
import React from 'react';
import { Field, Form, Formik } from 'formik';
import { useSelector } from 'react-redux';
import InputMask from 'react-input-mask';
import Message from '@/components/ui/Message';
import getMessage from '@/utils/getMessage';
import useMessage from '@/hooks/useMessage';
import { AdminSettingService } from '@/services/admin/settings.service';

const Admin = () => {
  const settings = useSelector((state) => state.settings);
  const [formLoading, setFormLoading] = React.useState(false);
  const { setMessageData, handleMessageClose, messageData } = useMessage();

  const onSubmit = (values) => {
    let msg;
    setFormLoading(true);

    AdminSettingService.updateSettings(values)
      .then((req) => {
        msg = getMessage(req);
      })
      .catch((error) => {
        msg = getMessage(error.response);
      })
      .finally(() => {
        if (msg) {
          setMessageData(msg);
        }

        setFormLoading(false);
      });
  };

  return (
    <div className="main-form">
      <h1 className="admin-title">Настройки</h1>
      <Message message={messageData} onClose={handleMessageClose} />

      <Formik initialValues={{ ...settings }} onSubmit={onSubmit}>
        <Form>
          <div className="floatingInput">
            <label for="sitename">Название сайта</label>
            <Field type="text" id="sitename" name="sitename" />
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

          <div className="floatingInput">
            <label for="whatsapp">WhatsApp</label>
            <Field type="text" id="whatsapp" name="whatsapp" />
          </div>

          <div className="floatingInput">
            <label for="schedule">Режим работы</label>
            <Field type="text" id="schedule" name="schedule" />
          </div>

          <div className="floatingInput">
            <label for="address">Адрес</label>
            <Field type="text" id="address" name="address" />
          </div>

          <button disabled={formLoading} className="main-button" type="submit">
            Сохранить
          </button>
        </Form>
      </Formik>
    </div>
  );
};

export default Admin;
