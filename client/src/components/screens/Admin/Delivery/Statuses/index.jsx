'use client';
import React from 'react';
import Error from '@/components/ui/Error';
import { AdminDeliveryService } from '@/services/admin/delivery.service';
import styles from './AdminDeliveryStatuses.module.scss';
import { useQuery } from 'react-query';
import Loading from '@/components/ui/Loading';
import { IconEdit, IconTrash } from '@tabler/icons-react';
import { Form, Formik, Field } from 'formik';
import useMessage from '@/hooks/useMessage';
import Message from '@/components/ui/Message';
import getMessage from '@/utils/getMessage';
import { useRouter } from 'next/navigation';

const AdminDeliveryStatuses = () => {
  const router = useRouter();
  const { setMessageData, handleMessageClose, messageData } = useMessage();
  const { data, isError, isLoading, refetch } = useQuery(
    ['adminDeliveryStatuses'],
    () => AdminDeliveryService.getStatuses(),
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  );

  const createStatus = (values, resetForm) => {
    let msg;
    AdminDeliveryService.createStatus(values)
      .then((req) => {
        msg = getMessage(req);
        resetForm();
        refetch();
      })
      .catch((error) => {
        msg = getMessage(error.response);
      })
      .finally(() => {
        setMessageData(msg);
      });
  };

  const deleteStatus = (id) => {
    if (
      window.confirm(
        'При удалении статуса удаляются все заказы с таким же статусом. Удалить статус?',
      )
    ) {
      let msg;
      AdminDeliveryService.deleteStatus(id)
        .then((req) => {
          msg = getMessage(req);
          refetch();
        })
        .catch((error) => {
          msg = getMessage(error.response);
        })
        .finally(() => {
          setMessageData(msg);
        });
    }
  };

  if (isError) {
    return <Error />;
  }

  if (isLoading) {
    return <Loading />;
  }

  if (data) {
    return (
      <div className={styles.root}>
        <h1 className="admin-title">Статус доставки</h1>
        <Message message={messageData} onClose={handleMessageClose} />

        <Formik
          initialValues={{ name: '' }}
          onSubmit={(values, { resetForm }) => createStatus(values, resetForm)}>
          <Form className={styles.addForm}>
            <Field placeholder="Статус" type="text" name="name" />
            <button className="main-button" type="submit">
              Добавить
            </button>
          </Form>
        </Formik>

        <div className={styles.warn}>
          Не удаляйте активные статусы. При удалении удаляются все заказы с таким же статусом.
        </div>

        <div className={styles.statuses}>
          {data.result.map((obj, key) => (
            <div key={key} className={styles.status}>
              <span className={styles.name}>{obj.name}</span>
              <div className={styles.controls}>
                <button onClick={() => router.push(`/admin/delivery/statuses/${obj.id}`)}>
                  <IconEdit color="#434f61" />
                </button>

                <button onClick={() => deleteStatus(obj.id)}>
                  <IconTrash color="#FF5353" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
};

export default AdminDeliveryStatuses;
