'use client';
import { useParams, useRouter } from 'next/navigation';
import styles from './AdminOrderEdit.module.scss';
import React, { useState } from 'react';
import { AdminOrderService } from '@/services/admin/order.service';
import useMessage from '@/hooks/useMessage';
import Message from '@/components/ui/Message';
import getMessage from '@/utils/getMessage';
import MainSelect from '@/components/ui/Select';
import AdminBackButton from '@/components/ui/Admin/BackButton';
import { IconTrash } from '@tabler/icons-react';

const AdminOrderEdit = () => {
  const params = useParams();
  const router = useRouter();
  const [order, setOrder] = useState();
  const [deliveryStatuses, setDeliveryStatuses] = useState();
  const [designStatuses, setDesignStatuses] = useState();
  const { setMessageData, handleMessageClose, messageData } = useMessage();
  const [delivery, setDelivery] = useState([]);
  const [design, setDesign] = useState([]);
  const [status, setStatus] = useState();
  const [designErrorMessage, setDesignErrorMessage] = useState();

  if (!params.id) {
    router.push('/admin/orders');
  }

  React.useEffect(() => {
    AdminOrderService.getOrder(params.id)
      .then(({ data }) => {
        setOrder(data.order);
        setStatus(data.order.status);
        setDesignErrorMessage(data.order.design_error_message);
        setDeliveryStatuses(
          data.delivery_statuses.map((obj) => ({ value: obj.id, label: obj.name })),
        );
        setDesignStatuses(data.design_statuses.map((obj) => ({ value: obj.id, label: obj.name })));

        const selectedDesignIndex = data.design_statuses.findIndex(
          (status) => status.id === data.order.design_status,
        );

        const selectedDeliveyIndex = data.delivery_statuses.findIndex(
          (status) => status.id === data.order.delivery_status,
        );

        setDesign({
          value: data.design_statuses[selectedDesignIndex].id,
          label: data.design_statuses[selectedDesignIndex].name,
        });
        setDelivery({
          value: data.delivery_statuses[selectedDeliveyIndex].id,
          label: data.delivery_statuses[selectedDeliveyIndex].name,
        });
      })
      .catch((error) => {
        const msg = getMessage(error.response);

        if (msg) {
          setMessageData(msg);
        }
      });
  }, [params.id, setMessageData]);

  const onSubmit = (e) => {
    e.preventDefault();

    let msg;
    AdminOrderService.updateOrder({
      id: order.id,
      values: {
        status,
        delivery_status: delivery.value,
        design_status: design.value,
        design_error_message: designErrorMessage,
      },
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
    <div className={styles.root}>
      <Message message={messageData} onClose={handleMessageClose} />

      {order && (
        <form onSubmit={onSubmit}>
          <h1 className="admin-title">Заказ №{order.id}</h1>
          <AdminBackButton />

          <div className={styles.clearSelect}>
            <MainSelect
              value={design}
              options={designStatuses}
              onChange={(selected) => setDesign(selected)}
              floating={true}
              label="Статус макета"
            />
            <button onClick={() => setDesign([])} type="button">
              <IconTrash color="#FF5353" />
            </button>
          </div>
          <div className={styles.mb1}></div>

          <div className={styles.clearSelect}>
            <MainSelect
              value={delivery}
              options={deliveryStatuses}
              onChange={(selected) => setDelivery(selected)}
              floating={true}
              label="Статус доставки"
            />
            <button onClick={() => setDelivery([])} type="button">
              <IconTrash color="#FF5353" />
            </button>
          </div>

          <div className={styles.mb1}></div>

          <div className="floatingInput">
            <label htmlFor="design_error_message">Сообщение об ошибке макета</label>
            <textarea
              value={designErrorMessage}
              type="text"
              onChange={(e) => setDesignErrorMessage(e.target.value)}
              id="design_error_message"
              name="design_error_message"
            />
          </div>
          <div className={styles.mb1}></div>

          <div className="inputCheckbox">
            <input
              id="status"
              type="checkbox"
              checked={status === 2 && true}
              onChange={(e) => (e.target.checked ? setStatus(2) : setStatus(1))}
            />
            <label htmlFor="status">Заказ доставлен</label>
          </div>

          <button type="submit" className="main-button">
            Сохранить
          </button>
        </form>
      )}
    </div>
  );
};

export default AdminOrderEdit;
