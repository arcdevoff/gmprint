'use client';
import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { AdminDeliveryService } from '@/services/admin/delivery.service';
import { Field, Form, Formik } from 'formik';
import AdminBackButton from '@/components/ui/Admin/BackButton';
import Message from '@/components/ui/Message';
import useMessage from '@/hooks/useMessage';
import getMessage from '@/utils/getMessage';

const AdminDeliveryStatusEdit = () => {
  const params = useParams();
  const router = useRouter();
  const [status, setStatus] = React.useState();
  const { setMessageData, handleMessageClose, messageData } = useMessage();

  if (!params.id) {
    router.push('/admin/delivery/statuses');
  }

  React.useEffect(() => {
    AdminDeliveryService.getStatus(params.id)
      .then(({ data }) => {
        setStatus(data);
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
    AdminDeliveryService.updateStatus({ id: status.id, values })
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
      });
  };

  return (
    <div className="main-form">
      <Message message={messageData} onClose={handleMessageClose} />
      <h1 className="admin-title">Статус доставки</h1>
      <AdminBackButton />

      {status?.name && (
        <Formik onSubmit={onSubmit} initialValues={{ name: status.name }}>
          <Form>
            <div className="floatingInput">
              <label for="name">Статус</label>
              <Field type="text" id="name" name="name" />
            </div>

            <button style={{ marginTop: '1rem' }} type="submit" className="main-button">
              Сохранить
            </button>
          </Form>
        </Formik>
      )}
    </div>
  );
};

export default AdminDeliveryStatusEdit;
