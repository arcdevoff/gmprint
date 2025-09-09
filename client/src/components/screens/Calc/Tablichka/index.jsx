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

const materials = [
  { value: 'pvh3mm', label: 'ПВХ 3 мм' },
  { value: 'pvh5mm', label: 'ПВХ 5 мм' },
  { value: 'penokarton5mm', label: 'Пенокартон  5 мм' },
  { value: 'kompozit3mm', label: 'Композит 3 мм ' },
];

const printResolutions = [
  { value: '720', label: '720 dpi' },
  { value: '1440', label: '1440 dpi' },
];

const printResolutionsPrice = {
  720: {
    pvh3mm: 1437,
    pvh5mm: 1632,
    penokarton5mm: 1294,
    kompozit3mm: 3140,
  },
  1440: {
    pvh3mm: 1587,
    pvh5mm: 1782,
    penokarton5mm: 1444,
    kompozit3mm: 3290,
  },
};

const reskaMaterialPrice = {
  pvh3mm: 20,
  pvh5mm: 40,
  penokarton5mm: 20,
};

const mainTempBorder = {
  show: false,
  params: { left: false, top: false, right: false, bottom: false },
};

const TablichkaCalc = () => {
  const { setMessageData, handleMessageClose, messageData } = useMessage();
  const [width, setWidth] = useState();
  const [height, setHeight] = useState();
  const [addToCart, setAddToCart] = useState(true);
  const [price, setPrice] = useState(0);
  const [params, setParams] = useState();
  const [count, setCount] = useState(1);
  const [lamination, setLamination] = useState(false);
  const [printResolution, setPrintResolution] = useState(printResolutions[0]);
  const [material, setMaterial] = useState(materials[0]);
  const [pastingRotation, setPastingRotation] = useState(false);
  const [reska, setReska] = useState(mainTempBorder);
  const [scotch, setScotch] = useState(mainTempBorder);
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
          material,
          pastingRotation,
          lamination,
          scotch,
          printResolution,
          reska,
          price,
          colorProof,
          expressOrder,
        } = data.params;

        setWidth(width);
        setHeight(height);
        setReska(reska);
        setPrice(price);
        setLamination(lamination);
        setMaterial(material);
        setPastingRotation(pastingRotation);
        setScotch(scotch);
        setPrintResolution(printResolution);
        setColorProof(colorProof);
        setExpressOrder(expressOrder);
      });
    }
  }, [edit]);

  const scotchBorderClick = (border) => {
    setScotch({ show: true, params: { ...scotch.params, ...border } });
  };

  const reskaBorderClick = (border) => {
    setReska({ show: true, params: { ...reska.params, ...border } });
  };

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

    let totalCost = 0;
    let laminationPrice = lamination ? 400 : 0;
    let scotchPrice = 0;
    let reskaPrice = 0;

    totalCost =
      calcWidth *
      calcHeight *
      (printResolutionsPrice[printResolution.value][material.value] + laminationPrice) *
      count;

    if (pastingRotation) {
      let percent = (totalCost / 100) * 20;
      totalCost += percent;
    }

    totalCost += calcWidth * count;

    if (material.value !== 'kompozit3mm') {
      directions.forEach((direction) => {
        if (reska.params[direction]) {
          reskaPrice +=
            reskaMaterialPrice[material.value] *
            (direction === 'top' || direction === 'bottom' ? calcWidth : calcHeight);
        }
      });

      totalCost += reskaPrice;
    } else {
      if (reska.show) {
        if (
          calcWidth * calcHeight * printResolutionsPrice[printResolution.value][material.value] >
          500
        ) {
          let percent = (totalCost / 100) * 20;
          totalCost += percent;
        } else {
          totalCost += 500;
        }
      }
    }

    if (colorProof) {
      totalCost = 200 * count + totalCost;
    }

    totalCost += calcWidth * count;

    directions.forEach((direction) => {
      if (scotch.params[direction]) {
        scotchPrice +=
          100 * (direction === 'top' || direction === 'bottom' ? calcWidth : calcHeight);
      }
    });

    totalCost += scotchPrice;

    if (expressOrder) {
      totalCost *= 2;
    }

    setPrice(totalCost ? { value: totalCost.toFixed(0), symbol: '₽' } : { value: 0, symbol: '₽' });
  }, [
    width,
    height,
    material,
    pastingRotation,
    lamination,
    scotch,
    printResolution,
    count,
    reska,
    colorProof,
    expressOrder,
  ]);

  React.useEffect(() => {
    setParams({
      width,
      height,
      material,
      pastingRotation,
      lamination,
      scotch,
      printResolution,
      count,
      reska,
      price,
      colorProof,
      expressOrder,
    });
  }, [
    width,
    height,
    material,
    pastingRotation,
    lamination,
    scotch,
    printResolution,
    count,
    reska,
    price,
    expressOrder,
    colorProof,
  ]);

  return (
    <div className={styles.root}>
      <Message message={messageData} onClose={handleMessageClose} />

      <h1 className="title">Таблички</h1>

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
                id="lamination"
                type="checkbox"
                checked={lamination}
                onChange={(e) => setLamination(e.target.checked)}
              />
              <label htmlFor="lamination">Ламинация</label>
            </div>

            <div className={`inputCheckbox ${styles.inputCheckbox}`}>
              <input
                id="pastingRotation"
                type="checkbox"
                checked={pastingRotation}
                onChange={(e) => setPastingRotation(e.target.checked)}
              />
              <label htmlFor="pastingRotation">Оклейка с подворотом</label>
            </div>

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
              <label htmlFor="reska">Резка в размер</label>

              {reska.show && material.value !== 'kompozit3mm' && (
                <div className={styles.selectBorder}>
                  <span className={styles.text}>
                    Укажите стороны, которые <br /> необходимо обработать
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
                id="scotch"
                type="checkbox"
                checked={scotch.show}
                onChange={(e) =>
                  e.target.checked
                    ? setScotch({ show: e.target.checked, params: scotch.params })
                    : setScotch(mainTempBorder)
                }
              />
              <label htmlFor="scotch">Скотч двусторонний вспененный</label>

              {scotch.show && (
                <div className={styles.selectBorder}>
                  <span className={styles.text}>
                    Укажите стороны, которые <br /> необходимо обработать
                  </span>
                  {directions.map((border, index) => (
                    <span
                      key={index}
                      onClick={() =>
                        scotchBorderClick({
                          [border]: !scotch.params[border],
                        })
                      }
                      className={`${styles.border} ${styles[border]} ${
                        scotch.params[border] && styles.active
                      }`}></span>
                  ))}
                </div>
              )}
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
              calc="tablichka"
              params={params}
              calcPrice={price}
              expressOrder={expressOrder}
            />
          )}
        </div>

        <Image
          className={styles.calcImage}
          src={'/images/calc/tablichka.jpg'}
          width={300}
          height={300}
          alt="calc image"
        />
      </div>
    </div>
  );
};

export default TablichkaCalc;
