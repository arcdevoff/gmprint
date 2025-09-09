'use client';
import React, { useState } from 'react';
import MainSelect from '@/components/ui/Select';
import styles from '../Calc.module.scss';
import Image from 'next/image';
import useMessage from '@/hooks/useMessage';
import Message from '@/components/ui/Message';
import AddCart from '@/components/ui/Calc/AddCart';
import { useSearchParams } from 'next/navigation';
import { OrderService } from '@/services/order.service';
import { IconTruckDelivery } from '@tabler/icons-react';

const colors = [
  { number: '10', color: 'rgb(231, 234, 238)' },
  { number: '20', color: 'rgb(252, 166, 0)' },
  { number: '19', color: 'rgb(232, 167, 0)' },
  { number: '21', color: 'rgb(254, 198, 0)' },
  { number: '22', color: 'rgb(242, 203, 0)' },
  { number: '25', color: 'rgb(241, 225, 14)' },
  { number: '312', color: 'rgb(116, 2, 16)' },
  { number: '30', color: 'rgb(145, 8, 20)' },
  { number: '31', color: 'rgb(175, 0, 11)' },
  { number: '32', color: 'rgb(199, 12, 0)' },
  { number: '47', color: 'rgb(211, 48, 0)' },
  { number: '34', color: 'rgb(221, 68, 0)' },
  { number: '36', color: 'rgb(236, 102, 0)' },
  { number: '35', color: 'rgb(255, 109, 0)' },
  { number: '404', color: 'rgb(65, 40, 114)' },
  { number: '40', color: 'rgb(93, 43, 104)' },
  { number: '43', color: 'rgb(120, 95, 162)' },
  { number: '42', color: 'rgb(186, 148, 188)' },
  { number: '41', color: 'rgb(195, 40, 106)' },
  { number: '45', color: 'rgb(239, 135, 184)' },
  { number: '562', color: 'rgb(19, 29, 57)' },
  { number: '518', color: 'rgb(15, 17, 58)' },
  { number: '50', color: 'rgb(28, 47, 94)' },
  { number: '65', color: 'rgb(13, 31, 106)' },
  { number: '49', color: 'rgb(23, 43, 121)' },
  { number: '86', color: 'rgb(27, 47, 170)' },
  { number: '67', color: 'rgb(0, 58, 120)' },
  { number: '57', color: 'rgb(0, 65, 142)' },
  { number: '51', color: 'rgb(0, 69, 131)' },
  { number: '98', color: 'rgb(0, 79, 159)' },
  { number: '52', color: 'rgb(0, 94, 173)' },
  { number: '84', color: 'rgb(0, 116, 187)' },
  { number: '53', color: 'rgb(0, 136, 195)' },
  { number: '56', color: 'rgb(67, 162, 211)' },
  { number: '66', color: 'rgb(0, 131, 142)' },
  { number: '54', color: 'rgb(0, 155, 151)' },
  { number: '55', color: 'rgb(95, 206, 183)' },
  { number: '60', color: 'rgb(0, 60, 36)' },
  { number: '613', color: 'rgb(0, 82, 54)' },
  { number: '61', color: 'rgb(0, 122, 77)' },
  { number: '68', color: 'rgb(0, 120, 63)' },
  { number: '62', color: 'rgb(0, 137, 58)' },
  { number: '64', color: 'rgb(35, 155, 17)' },
  { number: '63', color: 'rgb(106, 167, 47)' },
  { number: '800', color: 'rgb(85, 51, 28)' },
  { number: '83', color: 'rgb(175, 89, 30)' },
  { number: '81', color: 'rgb(168, 135, 90)' },
  { number: '82', color: 'rgb(205, 192, 158)' },
  { number: '23', color: 'rgb(231, 210, 147)' },
  { number: '70', color: 'rgb(6, 6, 7)' },
  { number: '73', color: 'rgb(75, 76, 76)' },
  { number: '71', color: 'rgb(117, 125, 124)' },
  { number: '76', color: 'rgb(128, 133, 136)' },
  { number: '74', color: 'rgb(138, 143, 140)' },
  { number: '72', color: 'rgb(192, 195, 195)' },
  { number: '90', color: 'rgb(161,162,156)' },
  { number: '91', color: 'rgb(171,141,50)' },
  { number: '92', color: 'rgb(145,101,38)' },
];

const materials = colors.map((obj) => ({
  value: obj.number,
  label: (
    <span>
      <span
        style={{
          background: obj.color,
          padding: '1px 10px',
          borderRadius: 5,
          width: '100%',
          marginRight: 5,
        }}></span>{' '}
      {obj.number}
    </span>
  ),
}));

const PlotterCalc = () => {
  const { setMessageData, handleMessageClose, messageData } = useMessage();
  const [width, setWidth] = useState();
  const [height, setHeight] = useState();
  const [viborka, setViborka] = useState(false);
  const [material, setMaterial] = useState(materials[0]);
  const [montage, setMontage] = useState(false);
  const [addToCart, setAddToCart] = useState(true);
  const [price, setPrice] = useState({ value: 0, symbol: '₽' });
  const [params, setParams] = useState();
  const [count, setCount] = useState(1);
  const [expressOrder, setExpressOrder] = useState(false);
  const searchParams = useSearchParams();
  const edit = searchParams.get('edit');

  React.useState(() => {
    if (edit) {
      OrderService.getOrder(edit).then(({ data }) => {
        const { width, height, viborka, montage, material, price, expressOrder } = data.params;

        setWidth(width);
        setHeight(height);
        setViborka(viborka);
        setMontage(montage);
        setMaterial(material);
        setPrice(price);
        setExpressOrder(expressOrder);
      });
    }
  }, [edit]);

  const onChangeExpressOrder = (e) => {
    let newPrice;
    setExpressOrder(e.target.checked);

    if (e.target.checked) {
      newPrice = price.value * 2;
    } else {
      newPrice = price.value / 2;
    }

    setPrice({ value: newPrice, symbol: '₽' });
  };

  React.useEffect(() => {
    const calcWidth = width * 0.01;
    const calcHeight = height * 0.01;

    if (!addToCart) {
      setAddToCart(true);
    }

    if (calcWidth > 99) {
      setAddToCart(false);
      return setMessageData({ text: 'Максимальная ширина: 99м.', status: false });
    }

    if (calcHeight > 99) {
      setAddToCart(false);
      return setMessageData({ text: 'Максимальная высота: 99м.', status: false });
    }

    if (calcWidth * calcHeight > 100) {
      setAddToCart(false);
      return setMessageData({
        text: 'При заказе более 100 м2 - необходимо связаться с менеджером.',
        status: false,
      });
    }

    let totalCost;
    let materialPrice = 0;
    let montagePrice = 0;
    let viborkaPrice = 0;
    let size = calcWidth + calcHeight;

    if (material.value === '90' || material.value === '91' || material.value === '92') {
      materialPrice = 480;
    } else {
      materialPrice = 360;
    }

    if (viborka) {
      if (size <= 0.03) {
        viborkaPrice = 500;
      }

      if (size <= 0.1) {
        viborkaPrice = 400;
      }

      if (size > 0.1) {
        viborkaPrice = 300;
      }
    }

    if (montage) {
      montagePrice = 500;
    }

    totalCost = calcWidth * calcHeight * (materialPrice + viborkaPrice + montagePrice) * count;

    if (expressOrder) {
      totalCost *= 2;
    }

    setPrice(totalCost ? { value: totalCost.toFixed(0), symbol: '₽' } : { value: 0, symbol: '₽' });
  }, [width, height, viborka, montage, count, material, expressOrder]);

  React.useEffect(() => {
    setParams({
      width,
      height,
      viborka,
      montage,
      count,
      material,
      price,
      expressOrder,
    });
  }, [width, height, viborka, montage, count, material, price, expressOrder]);

  return (
    <div className={styles.root}>
      <Message message={messageData} onClose={handleMessageClose} />

      <h1 className="title">Плоттерная резка</h1>

      <div className={styles.grid}>
        <div>
          <div className={styles.inputs}>
            <div className="floatingInput">
              <label>Ширина (см):</label>
              <input
                value={width}
                type="number"
                step="0.01"
                onChange={(e) => setWidth(Number(e.target.value))}
              />
            </div>

            <div className="floatingInput">
              <label>Высота (см):</label>
              <input
                value={height}
                type="number"
                step="0.01"
                onChange={(e) => setHeight(Number(e.target.value))}
              />
            </div>

            <MainSelect
              options={materials}
              value={material}
              onChange={(value) => setMaterial(value)}
              floating={true}
              label="Номер:"
            />
          </div>

          <div className={styles.additionalOptions}>
            <div className={`inputCheckbox ${styles.inputCheckbox}`}>
              <input
                id="viborka"
                type="checkbox"
                checked={viborka}
                onChange={(e) => setViborka(e.target.checked)}
              />
              <label htmlFor="viborka">Выборка</label>
            </div>

            <div className={`inputCheckbox ${styles.inputCheckbox}`}>
              <input
                id="montage"
                type="checkbox"
                checked={montage}
                onChange={(e) => setMontage(e.target.checked)}
              />
              <label htmlFor="montage">Монтажка</label>
            </div>
          </div>

          <div className={styles.deliveryOptions}>
            <h3 className={styles.title}>
              <IconTruckDelivery /> Доставка
            </h3>

            <div className={styles.additionalOptions}>
              <div className={`inputCheckbox ${styles.inputCheckbox}`}>
                <input
                  id="expressOrder"
                  type="checkbox"
                  checked={expressOrder}
                  onChange={onChangeExpressOrder}
                />
                <label htmlFor="expressOrder">Срочный заказ</label>
              </div>
            </div>
          </div>

          {addToCart && (
            <AddCart
              count={count}
              setCount={setCount}
              calc="plotter"
              params={params}
              calcPrice={price}
              expressOrder={expressOrder}
            />
          )}
        </div>

        <Image
          className={styles.calcImage}
          src={'/images/calc/plotter.jpg'}
          width={300}
          height={300}
          alt="calc image"
        />
      </div>
    </div>
  );
};

export default PlotterCalc;
