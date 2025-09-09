'use client';
import Message from '@/components/ui/Message';
import useMessage from '@/hooks/useMessage';
import { AdminUserService } from '@/services/admin/user.service';
import InputMask from 'react-input-mask';
import { Field, Form, Formik } from 'formik';
import { useParams, useRouter } from 'next/navigation';
import React from 'react';
import getMessage from '@/utils/getMessage';
import AdminBackButton from '@/components/ui/Admin/BackButton';
import MainSelect from '@/components/ui/Select';

const roles = [
  { value: 'user', label: 'Пользователь' },
  { value: 'admin', label: 'Администратор' },
];

const AdminUserEdit = () => {
  const params = useParams();
  const router = useRouter();
  const [user, setUser] = React.useState();
  const [role, setRole] = React.useState();
  const { setMessageData, handleMessageClose, messageData } = useMessage();

  if (!params.id) {
    router.push('/admin/users');
  }

  React.useEffect(() => {
    AdminUserService.getUser(params.id)
      .then(({ data }) => {
        setUser(data);
        setRole(data.role === 'user' ? roles[0] : roles[1]);
      })
      .catch((error) => {
        const msg = getMessage(error.response);

        if (msg) {
          setMessageData(msg);
        }
      });
  }, [params.id, setMessageData]);

  const onSubmit = (values) => {
    let msg;
    values.role = role.value;

    AdminUserService.updateUser({ id: params.id, values })
      .then((res) => {
        msg = getMessage(res);
      })
      .catch((error) => {
        msg = getMessage(error.response);
      })
      .finally(() => {
        if (msg) {
          setMessageData(msg);
        }
      });
  };

  return (
    <div className="main-form">
      <Message message={messageData} onClose={handleMessageClose} />

      {user && (
        <>
          <h1 className="admin-title">{user.email}</h1>
          <AdminBackButton />

          <Formik initialValues={{ ...user }} onSubmit={onSubmit}>
            <Form>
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

              <div className="floatingInput">
                <label for="phone_number">Эл. почта</label>
                <Field name="email" id="email" type="email" />
              </div>

              <MainSelect
                value={role}
                options={roles}
                onChange={(selected) => setRole(selected)}
                floating={true}
                label="Роль"
              />

              <button type="submit" className="main-button">
                Сохранить
              </button>
            </Form>
          </Formik>
        </>
      )}
    </div>
  );
};

export default AdminUserEdit;
