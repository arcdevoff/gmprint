'use client';
import React from 'react';
import OrderCardDescBanner from './Desc/Banner';
import styles from './OrderCard.module.scss';
import { IconUpload, IconLink, IconTrash, IconEdit } from '@tabler/icons-react';
import Link from 'next/link';
import { deleteDesign, deleteOrder, uploadDesign } from '@/redux/reducers/order/asyncActions';
import {
  setAddDesignLinkModal,
  setChangeDesignCommentModal,
  setChangeOrderCommentModal,
} from '@/redux/reducers/order/slice';
import { unixConvert } from '@/utils/unixConvert';
import OrderCardDescPlotter from './Desc/Plotter';
import OrderCardDescPlenka from './Desc/Plenka';
import OrderCardDescPoster from './Desc/Poster';
import OrderCardDescTablichka from './Desc/Tablichka';
import { queryClient } from '@/components/providers/MainProvider';
import Image from 'next/image';
import { addWorkingDays } from '@/utils/addWorkingDays';

const OrderCard = ({ data, dispatch, admin, deleteOrderAdmin, settings }) => {
  const uploadDesignInputRef = React.useRef();
  const [designs, setDesigns] = React.useState(data.designs[0].url ? [...data.designs] : []);
  const [uploadDesignLoading, setUploadDesignLoading] = React.useState(false);

  const setDesign = (design) => {
    setDesigns([...designs, design]);
  };

  const onClickDeleteDesign = (id) => {
    dispatch(deleteDesign(id)).then(() => {
      const result = designs.filter((design) => design.id !== id);
      setDesigns(result);
      queryClient.refetchQueries('orders');
    });
  };

  const onClickAddDesignLink = () => {
    dispatch(
      setAddDesignLinkModal({
        show: true,
        params: { order_id: data.id, setDesign, setUploadDesignLoading },
      }),
    );
  };

  const onClickChangeDesignComment = () => {
    dispatch(
      setChangeDesignCommentModal({
        show: true,
        params: { id: data.id, value: data.design_comment },
      }),
    );
  };

  const onClickChangeOrderComment = () => {
    dispatch(
      setChangeOrderCommentModal({
        show: true,
        params: { id: data.id, value: data.comment },
      }),
    );
  };

  return (
    <div className={styles.root}>
      {data.status >= 1 && (
        <div className={styles.header}>
          <div>
            <h2>Заказ №{data.id}</h2>

            <div className={styles.status}>
              {!data.designs[0].id && <span className={styles.error}>Ожидание макета</span>}

              {data.designs[0].id && !data.design_status.id && (
                <span className={styles.success}>Макет на проверке</span>
              )}

              {data.designs[0].id && data.design_status.id && !data.design_status.status && (
                <>
                  <span className={styles.error}>{data.design_status.name}</span>

                  {data.design_error_message && (
                    <span className={styles.message}>{data.design_error_message}</span>
                  )}
                </>
              )}

              {data.designs[0].id &&
                data.design_status.id &&
                data.design_status.status &&
                data.delivery_status.name && (
                  <span className={styles.success}>{data.delivery_status.name}</span>
                )}
            </div>
          </div>

          {data.address && data.delivery_method === 'courier' && (
            <div className={styles.info}>
              <span className={styles.address}>{data.address.split(';')[0]}</span>

              <span className={styles.deliveryTime}>
                Оплата: {data.pay_method} ~ {unixConvert(data.delivery_time)} {settings.schedule}
              </span>
            </div>
          )}

          {data.delivery_method === 'pickup' && (
            <div className={styles.info}>
              <span className={styles.address}>Самовывоз ~ {settings.address}</span>

              <span className={styles.deliveryTime}>
                Оплата: {data.pay_method} ~ {unixConvert(data.delivery_time)} до{' '}
                {addWorkingDays(new Date(data.delivery_time) * 1000, 11)} {settings.schedule}
              </span>
            </div>
          )}
        </div>
      )}

      <div
        className={
          !data.designs[0].id || data.design_status === null || !data.design_status.status
            ? admin
              ? styles.adminGrid
              : styles.grid
            : styles.flex
        }>
        {!admin &&
          (!data.designs[0].id || data.design_status === null || !data.design_status.status) && (
            <div className={styles.design}>
              {!uploadDesignLoading ? (
                <button className={styles.uploadDesign}>
                  <IconUpload />
                  <input
                    type="file"
                    ref={uploadDesignInputRef}
                    onChange={(event) =>
                      dispatch(
                        uploadDesign({
                          event,
                          order_id: data.id,
                          setDesign,
                          setUploadDesignLoading,
                        }),
                      )
                    }
                    accept="image/png, image/jpeg, image/webp, application/pdf, application/zip,
                application/gzip, image/tiff,
                application/x-rar-compressed,
                application/x-zip-compressed,
                application/x-7z-compressed"
                  />
                  Загрузить макет
                </button>
              ) : (
                <Image
                  src="/images/other/loading.gif"
                  width={100}
                  height={100}
                  alt={'loading'}
                  style={{ display: 'block', margin: '0 auto' }}
                />
              )}

              <button onClick={onClickAddDesignLink} className={`main-button ${styles.designLink}`}>
                <IconLink />
                Ссылка на макет
              </button>

              {!admin && (
                <button
                  onClick={onClickChangeOrderComment}
                  className={`${styles.changeOrderCommentButton} ${
                    data.comment ? styles.active : ''
                  }`}>
                  Комментарий к заказу
                </button>
              )}
            </div>
          )}

        {data.calc === 'banner' && (
          <div>
            <h2 className={styles.calcTitle}>Баннер</h2>
            <OrderCardDescBanner params={data.params} />
          </div>
        )}

        {data.calc === 'plotter' && (
          <div>
            <h2 className={styles.calcTitle}>Плоттерная резка</h2>
            <OrderCardDescPlotter params={data.params} />
          </div>
        )}

        {data.calc === 'plenka' && (
          <div>
            <h2 className={styles.calcTitle}>Пленка</h2>
            <OrderCardDescPlenka params={data.params} />
          </div>
        )}

        {data.calc === 'poster' && (
          <div>
            <h2 className={styles.calcTitle}>Постер</h2>
            <OrderCardDescPoster params={data.params} />
          </div>
        )}

        {data.calc === 'tablichka' && (
          <div>
            <h2 className={styles.calcTitle}>Табличка</h2>
            <OrderCardDescTablichka params={data.params} />
          </div>
        )}

        <div>
          <span className={styles.price}>{data.price} ₽</span>
          {data.status === 0 && (
            <div className={styles.controls}>
              <Link href={`/calc/${data.calc}?edit=${data.id}`}>
                <IconEdit />
                Редактировать
              </Link>

              <button onClick={() => dispatch(deleteOrder(data.id))}>
                <IconTrash color="#FF5353" />
              </button>
            </div>
          )}

          {designs && designs.length > 0 && (
            <div className={styles.designs}>
              {designs.map((obj, key) => (
                <div key={key} className={styles.design}>
                  <Link href={obj.url} target="_blank">
                    {obj.url}
                  </Link>

                  {(!data.designs[0].id ||
                    data.design_status === null ||
                    (!data.design_status.status && !admin)) && (
                    <button onClick={() => onClickDeleteDesign(obj.id)}>
                      <IconTrash color="#FF5353" />
                    </button>
                  )}
                </div>
              ))}

              {(!data.designs[0].id ||
                data.design_status === null ||
                (!data.design_status.status && !admin)) && (
                <button
                  onClick={onClickChangeDesignComment}
                  className={`${styles.changeDesignCommentButton} ${
                    data.design_comment ? styles.active : ''
                  }`}>
                  Комментарий к макетам
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {admin && (
        <div className={styles.adminActions}>
          <button onClick={() => deleteOrderAdmin(data.id)} className={styles.delete}>
            Удалить
          </button>
          <Link className={styles.edit} href={`/admin/orders/${data.id}`}>
            Редактировать
          </Link>
        </div>
      )}
    </div>
  );
};

export default OrderCard;
