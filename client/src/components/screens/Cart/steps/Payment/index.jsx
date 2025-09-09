'use client';
import React from 'react';
import Image from 'next/image';
import styles from './PaymentStep.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import { setPaymentMethod } from '@/redux/reducers/cart/slice';
import { IconCreditCardPay, IconUserPentagon } from '@tabler/icons-react';

const PaymentStep = () => {
  const dispatch = useDispatch();
  const { paymentMethod } = useSelector((state) => state.cart);

  const changePaymentMethod = (method) => {
    dispatch(setPaymentMethod(method));
  };

  React.useEffect(() => {
    dispatch(setPaymentMethod('yookassa'));
  }, []);

  return (
    <div className={styles.root}>
      <div className={styles.methods}>
        <button
          onClick={() => changePaymentMethod('yookassa')}
          className={`${styles.method} ${paymentMethod === 'yookassa' ? styles.active : ''}`}>
          <Image
            src="/images/other/yookassa-logo-black.svg"
            width={110}
            height={110}
            alt="yookassa logo"
          />
        </button>

        <button
          onClick={() => changePaymentMethod('legal_entity')}
          className={`${styles.method}  ${paymentMethod === 'legal_entity' ? styles.active : ''}`}>
          <IconUserPentagon />
          <span className={styles.title}>Выставить счет для юр. лиц</span>
        </button>

        <button
          onClick={() => changePaymentMethod('pay_on_delivery')}
          className={`${styles.method}  ${
            paymentMethod === 'pay_on_delivery' ? styles.active : ''
          }`}>
          <IconCreditCardPay />
          <span className={styles.title}>Оплата при получении</span>
        </button>
      </div>
    </div>
  );
};

export default PaymentStep;
