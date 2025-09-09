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

const directions = ['left', 'right', 'top', 'bottom'];

const printMaterials = [
  { value: 'bumaga200gr', label: 'Бумага 200 гр' },
  { value: 'bumaga150gr', label: 'Бумага 150 гр' },
  { value: 'pet400', label: 'Пэт 400' },
  { value: 'pet200', label: 'Пэт 200' },
];

const printResolutions = [
  { value: '720', label: '720 dpi' },
  { value: '1440', label: '1440 dpi' },
];

const mainTempBorder = {
  show: false,
  params: { left: false, top: false, right: false, bottom: false },
};

const PosterCalc = () => {
  const { setMessageData, handleMessageClose, messageData } = useMessage();
  const [width, setWidth] = useState();
  const [height, setHeight] = useState();
  const [printResolution, setPrintResolution] = useState(printResolutions[0]);
  const [printMaterial, setPrintMaterial] = useState(printMaterials[0]);
  const [addToCart, setAddToCart] = useState(true);
  const [reska, setReska] = useState(mainTempBorder);
  const [lamination, setLamination] = useState(false);
  const [price, setPrice] = useState(0);
  const [params, setParams] = useState();
  const [count, setCount] = useState(1);
  const [expressOrder, setExpressOrder] = useState(false);
  const [colorProof, setColorProof] = useState(false);
  const searchParams = useSearchParams();
  const edit = searchParams.get('edit');

  React.useState(() => {
    if (edit) {
      OrderService.getOrder(edit).then(({ data }) => {
        const {
          width,
          height,
          printMaterial,
          printResolution,
          reska,
          lamination,
          price,
          colorProof,
          expressOrder,
        } = data.params;

        setWidth(width);
        setHeight(height);
        setReska(reska);
        setPrice(price);
        setPrintMaterial(printMaterial);
        setPrintResolution(printResolution);
        setLamination(lamination);
        setColorProof(colorProof);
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

  const reskaBorderClick = (border) => {
    setReska({ show: true, params: { ...reska.params, ...border } });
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

    let totalCost = 0;
    let printPrice;
    let reskaPrice = 0;
    let laminationPrice = lamination ? 400 : 0;

    if (printResolution.value === '720') {
      switch (printMaterial.value) {
        case 'bumaga200gr':
          printPrice = 350;
          break;
        case 'bumaga150gr':
          printPrice = 450;
          break;
        case 'pet400':
          printPrice = 500;
          break;
        case 'pet200':
          printPrice = 350;
          break;
      }
    } else if (printResolution.value === '1440') {
      switch (printMaterial.value) {
        case 'bumaga200gr':
          printPrice = 450;
          break;
        case 'bumaga150gr':
          printPrice = 550;
          break;
        case 'pet400':
          printPrice = 600;
          break;
        case 'pet200':
          printPrice = 450;
          break;
      }
    }

    directions.forEach((direction) => {
      if (reska.params[direction]) {
        reskaPrice += 10 * (direction === 'top' || direction === 'bottom' ? calcWidth : calcHeight);
      }
    });

    if (colorProof) {
      totalCost = 200 * count + totalCost;
    }

    totalCost +=
      calcWidth * calcHeight * (printPrice + laminationPrice + reskaPrice) * count +
      calcWidth * count;

    if (expressOrder) {
      totalCost *= 2;
    }

    setPrice(totalCost ? { value: totalCost.toFixed(0), symbol: '₽' } : { value: 0, symbol: '₽' });
  }, [
    width,
    height,
    printMaterial,
    printResolution,
    reska,
    lamination,
    count,
    colorProof,
    expressOrder,
  ]);

  React.useEffect(() => {
    setParams({
      width,
      height,
      printMaterial,
      printResolution,
      reska,
      lamination,
      price,
      colorProof,
      expressOrder,
    });
  }, [
    width,
    height,
    printMaterial,
    printResolution,
    reska,
    lamination,
    count,
    price,
    colorProof,
    expressOrder,
  ]);

  return (
    <div className={styles.root}>
      <Message message={messageData} onClose={handleMessageClose} />

      <h1 className="title">Постеры</h1>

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
              options={printMaterials}
              value={printMaterial}
              onChange={(value) => setPrintMaterial(value)}
              floating={true}
              label="Материал:"
            />

            <MainSelect
              options={printResolutions}
              value={printResolution}
              onChange={(value) => setPrintResolution(value)}
              floating={true}
              label="Разрешение печати:"
            />
          </div>

          <div className={styles.additionalOptions}>
            <div className={`inputCheckbox ${styles.inputCheckbox}`}>
              <input
                id="reska"
                type="checkbox"
                checked={reska.show}
                onChange={(e) =>
                  e.target.checked
                    ? setReska({ show: e.target.checked, params: reska.params })
                    : setReska(mainTempBorder)
                }
              />
              <label htmlFor="reska">Резка</label>

              {reska.show && (
                <div className={styles.selectBorder}>
                  <span className={styles.text}>
                    Укажите стороны, которые <br /> необходимо обработать
                    <button
                      className={styles.selectAll}
                      onClick={() =>
                        reskaBorderClick({
                          left: true,
                          right: true,
                          top: true,
                          bottom: true,
                        })
                      }>
                      Выбрать все
                    </button>
                  </span>
                  {directions.map((border, index) => (
                    <span
                      key={index}
                      onClick={() =>
                        reskaBorderClick({
                          [border]: !reska.params[border],
                        })
                      }
                      className={`${styles.border} ${styles[border]} ${
                        reska.params[border] && styles.active
                      }`}></span>
                  ))}
                </div>
              )}
            </div>

            <div className={`inputCheckbox ${styles.inputCheckbox}`}>
              <input
                id="lamination"
                type="checkbox"
                checked={lamination}
                onChange={(e) => setLamination(e.target.checked)}
              />
              <label htmlFor="lamination">Ламинация</label>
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

              <div className={`inputCheckbox ${styles.inputCheckbox}`}>
                <input
                  id="colorProof"
                  type="checkbox"
                  checked={colorProof}
                  onChange={(e) => setColorProof(e.target.checked)}
                />
                <label htmlFor="colorProof">Цветопроба</label>
              </div>
            </div>
          </div>

          {colorProof && (
            <div className={styles.info}>
              <div className={styles.text}>
                Готовность основного заказа + 3 дня с момента согласования цветопробы. Согласованной
                цветопробой является образец печати на выбранном материале с подписью и датой
                согласования заказчиком.
              </div>
            </div>
          )}

          {addToCart && (
            <AddCart
              count={count}
              setCount={setCount}
              calc="poster"
              params={params}
              calcPrice={price}
              expressOrder={expressOrder}
            />
          )}
        </div>

        <Image
          className={styles.calcImage}
          src={'/images/calc/poster.jpg'}
          width={300}
          height={300}
          alt="calc image"
        />
      </div>
    </div>
  );
};

export default PosterCalc;
