'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import Message from '@/components/ui/Message';
import styles from './AdminDesignStatuses.module.scss';
import useMessage from '@/hooks/useMessage';
import { useQuery } from 'react-query';
import Error from '@/components/ui/Error';
import Loading from '@/components/ui/Loading';
import { AdminDesignService } from '@/services/admin/design.service';
import { IconEdit, IconTrash } from '@tabler/icons-react';
import getMessage from '@/utils/getMessage';

const AdminDesignStatuses = () => {
  const router = useRouter();
  const [formValues, setFormValues] = React.useState({
    name: '',
    status: null,
  });
  const { setMessageData, handleMessageClose, messageData } = useMessage();
  const { data, isError, isLoading, refetch } = useQuery(
    ['adminDesignStatuses'],
    () => AdminDesignService.getStatuses(),
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  );

  const onChangeFormValuesStatus = (status) => {
    setFormValues({
      name: formValues.name,
      status,
    });
  };

  const createStatus = (e) => {
    e.preventDefault();
    let msg;
    AdminDesignService.createStatus(formValues)
      .then((req) => {
        msg = getMessage(req);
        setFormValues({ name: '', status: null });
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
        'При удалении статуса удаляются все заказы, макеты с таким же статусом. Удалить статус?',
      )
    ) {
      let msg;
      AdminDesignService.deleteStatus(id)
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
        <h1 className="admin-title">Статус макета</h1>
        <Message message={messageData} onClose={handleMessageClose} />

        <form onSubmit={createStatus} className={styles.addForm}>
          <div className={styles.flex}>
            <input
              value={formValues.name}
              type="text"
              onChange={(e) =>
                setFormValues({
                  name: e.target.value,
                  status: formValues.status,
                })
              }
              placeholder="Статус"
            />

            <button
              type="button"
              className={formValues.status && styles.active}
              onClick={() => onChangeFormValuesStatus(true)}>
              ✅
            </button>
            <button
              type="button"
              className={!formValues.status && formValues.status !== null && styles.active}
              onClick={() => onChangeFormValuesStatus(false)}>
              ❌
            </button>
          </div>

          <button className="main-button" type="submit">
            Добавить
          </button>
        </form>

        <div className={styles.warn}>
          Не удаляйте активные статусы. При удалении удаляются все заказы, макеты с таким же
          статусом.
        </div>

        <div className={styles.statuses}>
          {data.result.map((obj, key) => (
            <div key={key} className={styles.status}>
              <span className={styles.name}>
                {obj.name} {obj.status ? '✅' : '❌'}
              </span>
              <div className={styles.controls}>
                <button onClick={() => router.push(`/admin/design/statuses/${obj.id}`)}>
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

export default AdminDesignStatuses;
