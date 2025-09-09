'use client';
import React from 'react';
import styles from './Cart.module.scss';
import OrdersLayout from '@/components/layouts/Orders';
import {
  IconArrowLeft,
  IconArrowNarrowRight,
  IconShoppingCart,
  IconTruckDelivery,
  IconWallet,
} from '@tabler/icons-react';
import { useDispatch, useSelector } from 'react-redux';
import CartStep from './steps/Cart';
import DeliveryStep from './steps/Delivery';
import PaymentStep from './steps/Payment';
import { PaymentService } from '@/services/payment.service';
import { setMsg } from '@/redux/reducers/order/slice';
import { useRouter } from 'next/navigation';
import { deleteAllProducts, setTotalPrice } from '@/redux/reducers/cart/slice';
import getMessage from '@/utils/getMessage';

const Cart = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [step, setStep] = React.useState(1);
  const [paymentLoading, setPaymentLoading] = React.useState(false);
  const { totalPrice, paymentMethod, deliveryMethod, deliveryAddress, products, deliveryPrice } =
    useSelector((state) => state.cart);

  const createPayment = () => {
    setPaymentLoading(true);
    const values = {
      amount: totalPrice,
      deliveryPrice,
      paymentMethod,
      deliveryMethod,
      deliveryAddress,
      orders: products,
    };

    PaymentService.createPayment(values)
      .then(({ data }) => {
        router.push(data.redirect);
        dispatch(deleteAllProducts());
        dispatch(setTotalPrice(0));
      })
      .catch((error) => {
        const msg = getMessage(error.response);
        dispatch(setMsg(msg));
      })
      .finally(() => {
        setPaymentLoading(false);
      });
  };

  return (
    <div className={styles.root}>
      <OrdersLayout>
        <h1 className="title">
          {step === 1 && 'Корзина'} {step === 2 && 'Доставка'} {step === 3 && 'Оплата'}
        </h1>

        <div className={styles.steps}>
          <div className={`${styles.step} ${step === 1 && styles.active}`}>
            <IconShoppingCart /> <span>Корзина</span>
          </div>

          <div className={`${styles.step} ${step === 2 && styles.active}`}>
            <IconTruckDelivery /> <span>Доставка</span>
          </div>

          <div className={`${styles.step} ${step === 3 && styles.active}`}>
            <IconWallet /> <span>Оплата</span>
          </div>
        </div>

        {step === 1 && <CartStep />}
        {step === 2 && <DeliveryStep />}
        {step === 3 && <PaymentStep />}

        {totalPrice !== 0 && (
          <div className={styles.total}>
            <h2>Итого: {Number(totalPrice) + Number(deliveryPrice)} ₽</h2>
            <span className={styles.text}>
              Доставка: {deliveryPrice ? deliveryPrice + ' ₽' : 'Бесплатно'}
            </span>

            <div className={styles.controls}>
              {step > 1 && (
                <button className={styles.back} onClick={() => setStep(step - 1)}>
                  <IconArrowLeft />
                </button>
              )}
              <button
                disabled={paymentLoading}
                className={`main-button ${styles.next}`}
                onClick={() => (step < 3 ? setStep(step + 1) : createPayment())}>
                Далее <IconArrowNarrowRight />
              </button>
            </div>
          </div>
        )}
      </OrdersLayout>
    </div>
  );
};

export default Cart;
