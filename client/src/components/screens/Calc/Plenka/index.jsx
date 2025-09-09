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
  { value: 'oradzhet640', label: 'Ораджет 640' },
  { value: 'konflex', label: 'Konflex' },
  { value: 'savchb', label: 'SAV blackback' },
  { value: 'perforaciya', label: 'Перфорация' },
];

const printResolutions = [
  { value: '720', label: '720 dpi' },
  { value: '1440', label: '1440 dpi' },
];

const mainTempBorder = {
  show: false,
  params: { left: false, top: false, right: false, bottom: false },
};

const PlenkaCalc = () => {
  const { setMessageData, handleMessageClose, messageData } = useMessage();
  const [width, setWidth] = useState();
  const [height, setHeight] = useState();
  const [printResolution, setPrintResolution] = useState(printResolutions[0]);
  const [printMaterial, setPrintMaterial] = useState(printMaterials[0]);
  const [addToCart, setAddToCart] = useState(true);
  const [reska, setReska] = useState(mainTempBorder);
  const [contourReska, setContourReska] = useState(false);
  const [viborka, setViborka] = useState(false);
  const [montage, setMontage] = useState(false);
  const [price, setPrice] = useState({ value: 0, symbol: '₽' });
  const [count, setCount] = useState(1);
  const [params, setParams] = useState();
  const [expressOrder, setExpressOrder] = useState(false);
  const [colorProof, setColorProof] = useState(false);
  const searchParams = useSearchParams();
  const edit = searchParams.get('edit');

  const reskaBorderClick = (border) => {
    setReska({ show: true, params: { ...reska.params, ...border } });
  };

  React.useState(() => {
    if (edit) {
      OrderService.getOrder(edit).then(({ data }) => {
        const {
          width,
          height,
          printMaterial,
          printResolution,
          reska,
          contourReska,
          viborka,
          montage,
          colorProof,
          expressOrder,
          price,
        } = data.params;

        setWidth(width);
        setHeight(height);
        setPrintMaterial(printMaterial);
        setPrintResolution(printResolution);
        setReska(reska);
        setContourReska(contourReska);
        setViborka(viborka);
        setMontage(montage);
        setPrice(price);
        setColorProof(colorProof);
        setExpressOrder(expressOrder);
      });
    }
  }, [edit]);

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
    let printPrice, laminationPrice, contourReskaPrice, viborkaPrice, montagePrice, rollerHeight;
    let reskaPrice = 0;

    contourReskaPrice = contourReska ? 500 : 0;
    viborkaPrice = viborka ? 300 : 0;
    montagePrice = montage ? 500 : 0;

    if (printResolution.value === '720') {
      switch (printMaterial.value) {
        case 'oradzhet640':
          printPrice = 500;
          break;
        case 'konflex':
          printPrice = 450;
          break;
        case 'savchb':
          printPrice = 500;
          break;
        case 'perforaciya':
          printPrice = 450;
          break;
      }
    } else if (printResolution.value === '1440') {
      switch (printMaterial.value) {
        case 'oradzhet640':
          printPrice = 600;
          break;
        case 'konflex':
          printPrice = 550;
          break;
        case 'savchb':
          printPrice = 600;
          break;
        case 'perforaciya':
          printPrice = 600;
          break;
      }
    }

    switch (printMaterial.value) {
      case 'oradzhet640':
        laminationPrice = 400;
        break;
      case 'konflex':
        laminationPrice = 350;
        break;
      case 'savchb':
        laminationPrice = 500;
        break;
      case 'perforaciya':
        laminationPrice = 0;
        break;
    }

    if (1.05 >= calcHeight) {
      rollerHeight = 1.05;
    } else if (1.26 >= calcHeight) {
      rollerHeight = 1.26;
    } else if (1.37 >= calcHeight) {
      rollerHeight = 1.37;
    } else {
      rollerHeight = 1.52;
    }

    directions.forEach((direction) => {
      if (reska.params[direction]) {
        reskaPrice += 10 * (direction === 'top' || direction === 'bottom' ? calcWidth : calcHeight);
      }
    });

    var rollLength = (calcWidth + 0.01) * (calcHeight + 0.01); // Длина пленки с отступом 1 см
    var rollQuantity = 1 / rollerHeight; // Количество изделий на 1 кв. м пленки
    var requiredLength = rollLength * rollQuantity; // кол-во метров

    totalCost =
      calcWidth *
        calcHeight *
        (printPrice +
          laminationPrice +
          contourReskaPrice +
          viborkaPrice +
          montagePrice +
          reskaPrice) *
        count +
      rollLength * requiredLength;

    if (colorProof) {
      totalCost = 200 * count + totalCost;
    }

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
    contourReska,
    viborka,
    montage,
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
      contourReska,
      viborka,
      montage,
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
    contourReska,
    viborka,
    montage,
    count,
    price,
    expressOrder,
    colorProof,
  ]);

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

  return (
    <div className={styles.root}>
      <Message message={messageData} onClose={handleMessageClose} />

      <h1 className="title">Пленки</h1>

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
                id="contourReska"
                type="checkbox"
                checked={contourReska}
                onChange={(e) => setContourReska(e.target.checked)}
              />
              <label htmlFor="contourReska">Контурная резка</label>
            </div>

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
              calc="plenka"
              params={params}
              calcPrice={price}
              expressOrder={expressOrder}
            />
          )}
        </div>

        <Image
          className={styles.calcImage}
          src={'/images/calc/plenka.jpg'}
          width={300}
          height={300}
          alt="calc image"
        />
      </div>
    </div>
  );
};

export default PlenkaCalc;
