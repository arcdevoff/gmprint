'use client';
import { AdminDesignService } from '@/services/admin/design.service';
import getMessage from '@/utils/getMessage';
import { useParams, useRouter } from 'next/navigation';
import React from 'react';
import AdminBackButton from '@/components/ui/Admin/BackButton';
import Message from '@/components/ui/Message';
import useMessage from '@/hooks/useMessage';
import styles from './AdminDesignStatusEdit.module.scss';

const AdminDesignStatusEdit = () => {
  const params = useParams();
  const router = useRouter();
  const [formValues, setFormValues] = React.useState({ id: '', name: '', status: null });
  const { setMessageData, handleMessageClose, messageData } = useMessage();

  if (!params.id) {
    router.push('/admin/design/statuses');
  }

  React.useState(() => {
    AdminDesignService.getStatus(params.id)
      .then(({ data }) => {
        setFormValues(data);
      })
      .catch((error) => {
        const msg = getMessage(error.response);
        if (msg) {
          setMessageData(msg);
        }
      });
  }, []);

  const onChangeFormValuesStatus = (status) => {
    setFormValues({
      name: formValues.name,
      status,
    });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    let msg;
    AdminDesignService.updateStatus({
      id: params.id,
      values: formValues,
    })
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
      <h1 className="admin-title">Статус макета</h1>
      <AdminBackButton />

      <form onSubmit={onSubmit} className={styles.editForm}>
        <div className="floatingInput">
          <label htmlFor="name">Статус</label>
          <input
            id="name"
            value={formValues.name}
            type="text"
            onChange={(e) =>
              setFormValues({
                name: e.target.value,
                status: formValues.status,
              })
            }
          />
        </div>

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

        <button className="main-button" type="submit">
          Сохранить
        </button>
      </form>
    </div>
  );
};

export default AdminDesignStatusEdit;
