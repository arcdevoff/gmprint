'use client';
import React, { useRef } from 'react';
import { addWorkingDays } from '@/utils/addWorkingDays';
import styles from './AddCart.module.scss';
import { memo } from 'react';
import Link from 'next/link';
import useMessage from '@/hooks/useMessage';
import Message from '../../Message';
import { useDispatch, useSelector } from 'react-redux';
import { setProduct } from '@/redux/reducers/cart/slice';
import { OrderService } from '@/services/order.service';
import getMessage from '@/utils/getMessage';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { IconShoppingCartCheck } from '@tabler/icons-react';

const AddCart = ({ calcPrice, count, setCount, params, calc, expressOrder }) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { setMessageData, handleMessageClose, messageData } = useMessage();
  const user = useSelector((state) => state.user.data);
  const readiness = useRef();
  const [price, setPrice] = React.useState();
  const [isAdded, setIsAdded] = React.useState(false);
  const searchParams = useSearchParams();
  const edit = searchParams.get('edit');

  React.useEffect(() => {
    setPrice(calcPrice);
  }, [calcPrice]);

  React.useEffect(() => {
    if (expressOrder) {
      readiness.current = addWorkingDays(new Date(), 1);
    } else {
      readiness.current = addWorkingDays(new Date(), 3);
    }
  }, [expressOrder]);

  React.useEffect(() => {
    if (!count) {
      setCount(1);
      return;
    }

    if (count > 50) {
      setMessageData({ text: 'Максимум 50 заказов', status: false });
      setCount(50);

      return;
    }

    if (count >= 1) {
      setPrice({ value: calcPrice.value, symbol: calcPrice.symbol });
    }
  }, [count]);

  const onClickAddToCart = () => {
    if (Number(params.price.value) > 1) {
      let msg;

      OrderService.createOrder({ count, calc, params })
        .then((req) => {
          setIsAdded(true);
          msg = getMessage(req);
          dispatch(setProduct(req.data.result));
        })
        .catch((error) => {
          msg = getMessage(error.response);
        })
        .finally(() => {
          if (msg) {
            setMessageData(msg);
          }

          setTimeout(() => {
            setIsAdded(false);
          }, 800);
        });
    }
  };

  const updateOrder = () => {
    let msg;

    OrderService.updateOrder({ id: edit, params })
      .then(() => {
        setIsAdded(true);
      })
      .catch((error) => {
        msg = getMessage(error.response);
      })
      .finally(() => {
        if (msg) {
          setMessageData(msg);
        }

        setTimeout(() => {
          setIsAdded(false);
        }, 800);
      });
  };

  if (price?.symbol) {
    return (
      <>
        <Message message={messageData} onClose={handleMessageClose} />
        <div className={styles.root}>
          <div className={styles.flex}>
            <div>
              <span className={styles.readiness}>Готовность: {readiness.current}</span>

              {!edit && (
                <div className={styles.countInput}>
                  <div className={`floatingInput ${styles.count}`}>
                    <label htmlFor="name">Кол-во заказов</label>
                    <input type="text" value={count} id="count" readOnly />
                  </div>

                  <div className={styles.handle}>
                    <button onClick={() => setCount(count + 1)}>+</button>
                    <button onClick={() => setCount(count - 1)}>-</button>
                  </div>
                </div>
              )}
            </div>

            <div>
              <span className={styles.price}>
                {price.value} {price.symbol}
              </span>
              <button
                disabled={isAdded}
                onClick={() =>
                  user.name
                    ? edit
                      ? updateOrder()
                      : user.status
                      ? onClickAddToCart()
                      : router.push('/user/confirm')
                    : router.push('/auth/login')
                }
                className={`main-button ${styles.addToCart}`}>
                {isAdded ? <IconShoppingCartCheck width={28} height={28} /> : 'В корзину'}
              </button>
            </div>
          </div>
        </div>

        {!user.email && (
          <div className={styles.message}>
            Чтобы оформить заказ, <Link href="/auth/login">войдите</Link> в систему или{' '}
            <Link href="/auth/registration">зарегистрируйтесь</Link>.
          </div>
        )}
      </>
    );
  }
};

export default AddCart;
