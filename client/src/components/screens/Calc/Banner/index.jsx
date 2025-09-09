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

const materialTypes = [
  { value: '440', label: '440 гр' },
  { value: '460', label: '460 гр' },
  { value: '460_bw', label: '460 гр ч/б' },
  { value: 'steka', label: 'Стека' },
];

const printResolutions = [
  { value: '360', label: '360 dpi' },
  { value: '720', label: '720 dpi' },
];

const packageTypes = [
  { value: 'konvert', label: 'Конверт' },
  { value: 'rulonvstrejch', label: 'Рулон в стрейч' },
  { value: 'tuba', label: 'Туба (до 3 метров)' },
];

const directions = ['left', 'right', 'top', 'bottom'];

const mainTempBorder = {
  show: false,
  params: { left: false, top: false, right: false, bottom: false },
};

const borderError = {
  text: 'Нельзя использовать вместе данные обработки края на одной стороне',
  status: false,
};

const lyuversiTemp = {
  show: false,
  params: {
    left: { selected: false, value: '20' },
    top: { selected: false, value: '20' },
    right: { selected: false, value: '20' },
    bottom: { selected: false, value: '20' },
  },
};

const tehnicheskiePolyaTemp = {
  show: false,
  params: {
    left: { selected: false, value: '5' },
    top: { selected: false, value: '5' },
    right: { selected: false, value: '5' },
    bottom: { selected: false, value: '5' },
  },
};

const BannerCalc = () => {
  const { setMessageData, handleMessageClose, messageData } = useMessage();
  const [bannerWidth, setBannerWidth] = useState();
  const [bannerHeight, setBannerHeight] = useState();
  const [materialType, setMaterialType] = useState(materialTypes[0]);
  const [printResolution, setPrintResolution] = useState(printResolutions[0]);
  const [price, setPrice] = useState({ value: 0, symbol: '₽' });
  const [reska, setReska] = useState(mainTempBorder);
  const [lyuversi, setLyuversi] = useState(lyuversiTemp);
  const [tehnicheskiePolya, setTehnicheskiePolya] = useState(tehnicheskiePolyaTemp);
  const [showLyuversi, setShowLyuversi] = useState(lyuversiTemp);
  const [provarkaKraya, setProvarkaKraya] = useState(mainTempBorder);
  const [provarkaKarmana, setProvarkaKarmana] = useState(mainTempBorder);
  const [verevka, setVerevka] = useState(mainTempBorder);
  const [packageType, setPackage] = useState(packageTypes[0]);
  const [params, setParams] = useState();
  const [count, setCount] = useState(1);
  const [addToCart, setAddToCart] = useState(true);
  const [expressOrder, setExpressOrder] = useState(false);
  const [colorProof, setColorProof] = useState(false);
  const searchParams = useSearchParams();
  const edit = searchParams.get('edit');

  // edit
  React.useState(() => {
    if (edit) {
      OrderService.getOrder(edit).then(({ data }) => {
        const {
          bannerWidth,
          bannerHeight,
          materialType,
          printResolution,
          reska,
          lyuversi,
          provarkaKraya,
          provarkaKarmana,
          showLyuversi,
          colorProof,
          expressOrder,
          verevka,
          packageType,
          tehnicheskiePolya,
          price,
        } = data.params;

        setBannerWidth(bannerWidth);
        setBannerHeight(bannerHeight);
        setMaterialType(materialType);
        setPrintResolution(printResolution);
        setReska(reska);
        setTehnicheskiePolya(tehnicheskiePolya);
        setLyuversi(lyuversi);
        setProvarkaKraya(provarkaKraya);
        setProvarkaKarmana(provarkaKarmana);
        setShowLyuversi(showLyuversi);
        setVerevka(verevka);
        setPackage(packageType);
        setPrice(price);
        setColorProof(colorProof);
        setExpressOrder(expressOrder);
      });
    }
  }, [edit]);

  // Calc
  React.useEffect(() => {
    const calcWidth = bannerWidth * 0.01;
    const calcHeight = bannerHeight * 0.01;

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

    let materialCost,
      printCost,
      totalCost,
      rollerHeight,
      remainderPrint = 0;

    let lyuversiPrice = 0;
    let provarkaKrayaPrice = 0;
    let provarkaKarmanaPrice = 0;
    let reskaPrice = 0;
    let verevkaPrice = 0;
    let packagePrice = 0;

    const getLyuversiWidth = (width) => {
      let lyuversiWidth;

      switch (width) {
        case '20':
          lyuversiWidth = 100;
          break;
        case '30':
          lyuversiWidth = 70;
          break;
        case '40':
          lyuversiWidth = 50;
          break;
        case '50':
          lyuversiWidth = 40;
          break;
      }

      return lyuversiWidth;
    };

    switch (materialType.value) {
      case '440':
        materialCost = 100;
        break;
      case '460':
        materialCost = 140;
        break;
      case '460_bw':
        materialCost = 150;
        break;
      case 'steka':
        materialCost = 120;
        break;
    }

    switch (packageType.value) {
      case 'konvert':
        packagePrice = 0;
        break;
      case 'rulonvstrejch':
        packagePrice = 100;
        break;
      case 'tuba':
        packagePrice = 300;
        break;
    }

    if (materialType.value === '440') {
      switch (printResolution.value) {
        case '360':
          printCost = 300;
          break;
        case '720':
          printCost = 350;
          break;
      }
    } else if (materialType.value === '460') {
      switch (printResolution.value) {
        case '360':
          printCost = 400;
          break;
        case '720':
          printCost = 450;
          break;
      }
    } else if (materialType.value === '460_bw') {
      switch (printResolution.value) {
        case '360':
          printCost = 450;
          break;
        case '720':
          printCost = 500;
          break;
      }
    } else if (materialType.value === 'steka') {
      switch (printResolution.value) {
        case '360':
          printCost = 300;
          break;
        case '720':
          printCost = 350;
          break;
      }
    }

    if (1.27 >= calcHeight) {
      rollerHeight = 1.27;
    } else if (1.6 >= calcHeight) {
      rollerHeight = 1.6;
    } else if (2.2 >= calcHeight) {
      rollerHeight = 2.2;
    } else {
      rollerHeight = 3.2;
    }

    totalCost = calcWidth * calcHeight * printCost;
    remainderPrint = rollerHeight - calcWidth;

    if (remainderPrint > 10 * (1 / 100) * rollerHeight) {
      totalCost += remainderPrint * calcHeight * materialCost;
    }

    if (colorProof) {
      totalCost = 200 + totalCost;
    }

    directions.forEach((direction) => {
      if (reska.params[direction]) {
        reskaPrice += 10 * (direction === 'top' || direction === 'bottom' ? calcWidth : calcHeight);
      }
    });

    directions.forEach((direction) => {
      if (provarkaKraya.params[direction]) {
        provarkaKrayaPrice +=
          50 * (direction === 'top' || direction === 'bottom' ? calcWidth : calcHeight);
      }
    });

    directions.forEach((direction) => {
      if (provarkaKarmana.params[direction]) {
        provarkaKarmanaPrice +=
          50 * (direction === 'top' || direction === 'bottom' ? calcWidth : calcHeight);
      }
    });

    directions.forEach((direction) => {
      if (verevka.params[direction]) {
        verevkaPrice +=
          50 * (direction === 'top' || direction === 'bottom' ? calcWidth : calcHeight);
      }
    });

    directions.forEach((direction) => {
      if (lyuversi.params[direction].selected) {
        let lyuversiWidth = getLyuversiWidth(lyuversi.params[direction].value);

        lyuversiPrice +=
          lyuversiWidth * (direction === 'top' || direction === 'bottom' ? calcWidth : calcHeight);
      }
    });

    totalCost +=
      lyuversiPrice +
      reskaPrice +
      provarkaKrayaPrice +
      provarkaKarmanaPrice +
      verevkaPrice +
      packagePrice;

    if (expressOrder) {
      totalCost *= 2;
    }

    totalCost = totalCost * count;

    setPrice(totalCost ? { value: totalCost.toFixed(0), symbol: '₽' } : { value: 0, symbol: '₽' });
  }, [
    bannerWidth,
    bannerHeight,
    materialType,
    printResolution,
    reska,
    lyuversi,
    showLyuversi,
    provarkaKraya,
    provarkaKarmana,
    colorProof,
    expressOrder,
    count,
    verevka,
    packageType,
    tehnicheskiePolya,
  ]);

  React.useEffect(() => {
    setParams({
      bannerWidth,
      bannerHeight,
      materialType,
      printResolution,
      reska,
      lyuversi,
      provarkaKraya,
      provarkaKarmana,
      showLyuversi,
      colorProof,
      expressOrder,
      price,
      verevka,
      packageType,
      tehnicheskiePolya,
    });
  }, [
    bannerWidth,
    bannerHeight,
    materialType,
    printResolution,
    reska,
    lyuversi,
    provarkaKraya,
    provarkaKarmana,
    packageType,
    showLyuversi,
    colorProof,
    expressOrder,
    price,
    count,
    verevka,
    tehnicheskiePolya,
  ]);

  const reskaBorderClick = (border, selectAll = false) => {
    let error;

    if (selectAll) {
      Object.entries(border).map((b) => {
        const index = b[0];

        if (provarkaKraya.params[index] || provarkaKarmana.params[index]) {
          setMessageData(borderError);
          error = true;
        }
      });
    } else {
      const index = Object.keys(border)[0];

      if (border[index]) {
        if (provarkaKraya.params[index] || provarkaKarmana.params[index]) {
          setMessageData(borderError);
          error = true;
        }
      }
    }

    if (!error) setReska({ show: true, params: { ...reska.params, ...border } });
  };

  const provarkaKrayaBorderClick = (border, selectAll = false) => {
    let error;

    if (selectAll) {
      Object.entries(border).map((b) => {
        const index = b[0];

        if (reska.params[index] || provarkaKarmana.params[index]) {
          setMessageData(borderError);
          error = true;
        }
      });
    } else {
      const index = Object.keys(border)[0];

      if (border[index]) {
        if (reska.params[index] || provarkaKarmana.params[index]) {
          setMessageData(borderError);
          error = true;
        }
      }
    }

    if (!error) setProvarkaKraya({ show: true, params: { ...provarkaKraya.params, ...border } });
  };

  const provarkaKarmanaBorderClick = (border, selectAll = false) => {
    let error;

    if (selectAll) {
      Object.entries(border).map((b) => {
        const index = b[0];

        if (reska.params[index] || lyuversi.params[index].selected || provarkaKraya.params[index]) {
          setMessageData(borderError);
          error = true;
        }
      });
    } else {
      const index = Object.keys(border)[0];

      if (border[index]) {
        if (reska.params[index] || lyuversi.params[index].selected || provarkaKraya.params[index]) {
          setMessageData(borderError);
          error = true;
        }
      }
    }

    if (!error)
      setProvarkaKarmana({ show: true, params: { ...provarkaKarmana.params, ...border } });
  };

  const lyuversiBorderClick = (border) => {
    const index = Object.keys(border)[0];

    if (border[index]) {
      if (provarkaKarmana.params[index]) {
        setMessageData(borderError);
        return;
      }
    }

    setLyuversi({ show: true, params: { ...lyuversi.params, ...border } });
  };

  const verevkaBorderClick = (border) => {
    setVerevka({ show: true, params: { ...verevka.params, ...border } });
  };

  const lyuversiBorderValueChange = (border) => {
    setLyuversi({ show: true, params: { ...lyuversi.params, ...border } });
  };

  const tehnicheskiePolyaBorderClick = (border) => {
    setTehnicheskiePolya({ show: true, params: { ...tehnicheskiePolya.params, ...border } });
  };

  const tehnicheskiePolyaBorderValueChange = (border) => {
    setTehnicheskiePolya({ show: true, params: { ...tehnicheskiePolya.params, ...border } });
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

  return (
    <div className={styles.root}>
      <Message message={messageData} onClose={handleMessageClose} />

      <h1 className="title">Баннеры</h1>

      <div className={styles.grid}>
        <div>
          <div className={styles.inputs}>
            <div className="floatingInput">
              <label>Ширина баннера (см):</label>
              <input
                value={bannerWidth}
                type="number"
                step="0.01"
                onChange={(e) => setBannerWidth(Number(e.target.value))}
              />
            </div>

            <div className="floatingInput">
              <label>Высота баннера (см):</label>
              <input
                value={bannerHeight}
                type="number"
                step="0.01"
                onChange={(e) => setBannerHeight(Number(e.target.value))}
              />
            </div>

            <MainSelect
              options={materialTypes}
              value={materialType}
              onChange={(value) => setMaterialType(value)}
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
                        reskaBorderClick(
                          {
                            left: true,
                            right: true,
                            top: true,
                            bottom: true,
                          },
                          true,
                        )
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
                id="provarkaKraya"
                type="checkbox"
                checked={provarkaKraya.show}
                onChange={(e) =>
                  e.target.checked
                    ? setProvarkaKraya({ show: e.target.checked, params: provarkaKraya.params })
                    : setProvarkaKraya(mainTempBorder)
                }
              />
              <label htmlFor="provarkaKraya">Проварка края</label>

              {provarkaKraya.show && (
                <div className={styles.selectBorder}>
                  <span className={styles.text}>
                    Укажите стороны, которые <br /> необходимо обработать
                    <button
                      className={styles.selectAll}
                      onClick={() =>
                        provarkaKrayaBorderClick(
                          {
                            left: true,
                            right: true,
                            top: true,
                            bottom: true,
                          },
                          true,
                        )
                      }>
                      Выбрать все
                    </button>
                  </span>

                  {directions.map((border, index) => (
                    <span
                      key={index}
                      onClick={() =>
                        provarkaKrayaBorderClick({
                          [border]: !provarkaKraya.params[border],
                        })
                      }
                      className={`${styles.border} ${styles[border]} ${
                        provarkaKraya.params[border] && styles.active
                      }`}></span>
                  ))}
                </div>
              )}
            </div>

            <div className={`inputCheckbox ${styles.inputCheckbox}`}>
              <input
                id="provarkaKarmana"
                type="checkbox"
                checked={provarkaKarmana.show}
                onChange={(e) =>
                  e.target.checked
                    ? setProvarkaKarmana({ show: e.target.checked, params: provarkaKarmana.params })
                    : setProvarkaKarmana(mainTempBorder)
                }
              />
              <label htmlFor="provarkaKarmana">Проварка кармана</label>

              {provarkaKarmana.show && (
                <div className={styles.selectBorder}>
                  <span className={styles.text}>
                    Укажите стороны, которые <br /> необходимо обработать
                    <button
                      className={styles.selectAll}
                      onClick={() =>
                        provarkaKarmanaBorderClick(
                          {
                            left: true,
                            right: true,
                            top: true,
                            bottom: true,
                          },
                          true,
                        )
                      }>
                      Выбрать все
                    </button>
                  </span>
                  {directions.map((border, index) => (
                    <span
                      key={index}
                      onClick={() =>
                        provarkaKarmanaBorderClick({
                          [border]: !provarkaKarmana.params[border],
                        })
                      }
                      className={`${styles.border} ${styles[border]} ${
                        provarkaKarmana.params[border] && styles.active
                      }`}></span>
                  ))}
                </div>
              )}
            </div>

            <div className={`inputCheckbox ${styles.inputCheckbox}`}>
              <input
                id="verevka"
                type="checkbox"
                checked={verevka.show}
                onChange={(e) =>
                  e.target.checked
                    ? setVerevka({ show: e.target.checked, params: verevka.params })
                    : setVerevka(mainTempBorder)
                }
              />
              <label htmlFor="verevka">Веревка</label>

              {verevka.show && (
                <div className={styles.selectBorder}>
                  <span className={styles.text}>
                    Укажите стороны, которые <br /> необходимо обработать
                    <button
                      className={styles.selectAll}
                      onClick={() =>
                        verevkaBorderClick({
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
                        verevkaBorderClick({
                          [border]: !verevka.params[border],
                        })
                      }
                      className={`${styles.border} ${styles[border]} ${
                        verevka.params[border] && styles.active
                      }`}></span>
                  ))}
                </div>
              )}
            </div>

            <div className={`inputCheckbox ${styles.inputCheckbox}`}>
              <input
                id="tehnicheskiePolya"
                checked={tehnicheskiePolya.show}
                type="checkbox"
                onChange={(e) =>
                  e.target.checked
                    ? setTehnicheskiePolya({
                        show: e.target.checked,
                        params: tehnicheskiePolya.params,
                      })
                    : setTehnicheskiePolya(tehnicheskiePolyaTemp)
                }
              />
              <label htmlFor="tehnicheskiePolya">Технические поля</label>

              {tehnicheskiePolya.show && (
                <div className={styles.selectBorder}>
                  <span className={styles.text}>
                    Укажите стороны, которые <br /> необходимо обработать
                  </span>
                  {directions.map((border, index) => (
                    <span
                      key={index}
                      onClick={() =>
                        tehnicheskiePolyaBorderClick({
                          [border]: {
                            selected: !tehnicheskiePolya.params[border].selected,
                            value: tehnicheskiePolya.params[border].value,
                          },
                        })
                      }
                      className={`${styles.border} ${styles[border]} ${
                        tehnicheskiePolya.params[border].selected && styles.active
                      }`}>
                      <div className={styles.select}>
                        <span className={styles.text}>Через см.</span>
                        <select
                          value={tehnicheskiePolya.params[border].value}
                          onChange={(e) =>
                            tehnicheskiePolyaBorderValueChange({
                              [border]: {
                                selected: true,
                                value: e.target.value,
                              },
                            })
                          }>
                          <option>5</option>
                          <option>10</option>
                          <option>15</option>
                        </select>
                      </div>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className={`inputCheckbox ${styles.inputCheckbox}`}>
              <input
                id="lyuversi"
                checked={lyuversi.show}
                type="checkbox"
                onChange={(e) =>
                  e.target.checked
                    ? setLyuversi({ show: e.target.checked, params: lyuversi.params })
                    : setLyuversi(lyuversiTemp)
                }
              />
              <label htmlFor="lyuversi">Люверсы</label>

              {lyuversi.show && (
                <div className={styles.selectBorder}>
                  <span className={styles.text}>
                    Укажите стороны, которые <br /> необходимо обработать
                  </span>
                  {directions.map((border, index) => (
                    <span
                      key={index}
                      onClick={() =>
                        lyuversiBorderClick({
                          [border]: {
                            selected: !lyuversi.params[border].selected,
                            value: lyuversi.params[border].value,
                          },
                        })
                      }
                      className={`${styles.border} ${styles[border]} ${
                        lyuversi.params[border].selected && styles.active
                      }`}>
                      <div className={styles.select}>
                        <span className={styles.text}>Через</span>
                        <select
                          value={lyuversi.params[border].value}
                          onChange={(e) =>
                            lyuversiBorderValueChange({
                              [border]: {
                                selected: true,
                                value: e.target.value,
                              },
                            })
                          }>
                          <option>20</option>
                          <option>30</option>
                          <option>40</option>
                          <option>50</option>
                        </select>
                      </div>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className={styles.deliveryOptions}>
            <h3 className={styles.title}>
              <IconTruckDelivery /> Доставка
            </h3>

            <div className={styles.additionalOptions} style={{ alignItems: 'center' }}>
              <MainSelect
                options={packageTypes}
                value={packageType}
                onChange={(value) => setPackage(value)}
                floating={true}
                label="Упаковка:"
              />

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
              calc="banner"
              params={params}
              calcPrice={price}
              expressOrder={expressOrder}
            />
          )}
        </div>

        <Image
          className={styles.calcImage}
          src={'/images/calc/banner.jpg'}
          width={300}
          height={300}
          alt="calc image"
        />
      </div>
    </div>
  );
};

export default BannerCalc;
