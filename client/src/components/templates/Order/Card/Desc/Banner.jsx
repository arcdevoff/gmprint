import styles from './OrderCardDesc.module.scss';

const directions = ['left', 'right', 'top', 'bottom'];

const OrderCardDescBanner = ({ params }) => {
  return (
    <div className={styles.root}>
      <dl>
        <dt>Ширина баннера (см):</dt>
        <dd>{params.bannerWidth}</dd>
      </dl>
      <dl>
        <dt>Высота баннера (см):</dt>
        <dd>{params.bannerHeight}</dd>
      </dl>
      <dl>
        <dt>Материал:</dt>
        <dd>{params.materialType.label}</dd>
      </dl>
      <dl>
        <dt>Разрешение печати:</dt>
        <dd>{params.printResolution.label}</dd>
      </dl>

      <dl>
        <dt>Упаковка:</dt>
        <dd>{params.packageType.label}</dd>
      </dl>

      {params.expressOrder && (
        <dl>
          <dt>Срочный заказ:</dt>
          <dd>✅</dd>
        </dl>
      )}

      {params.colorProof && (
        <dl>
          <dt>Цветопроба:</dt>
          <dd>✅</dd>
        </dl>
      )}

      {params.reska.show && (
        <dl>
          <dt>Резка:</dt>
          <dd>
            <div className={styles.selectBorder}>
              {directions.map((border, index) => (
                <span
                  key={index}
                  className={`${styles.border} ${styles[border]} ${
                    params.reska.params[border] && styles.active
                  }`}></span>
              ))}
            </div>
          </dd>
        </dl>
      )}

      {params.tehnicheskiePolya.show && (
        <dl>
          <dt>Технические поля:</dt>
          <dd>
            <div className={styles.selectBorder}>
              {directions.map((border, index) => (
                <span
                  key={index}
                  className={`${styles.border} ${styles[border]} ${
                    params.tehnicheskiePolya.params[border].selected && styles.active
                  }`}>
                  <div className={styles.select}>
                    <span className={styles.text}>Через см</span>
                    <select value={params.tehnicheskiePolya.params[border].value} disabled>
                      <option>5</option>
                      <option>10</option>
                      <option>15</option>
                    </select>
                  </div>
                </span>
              ))}
            </div>
          </dd>
        </dl>
      )}

      {params.lyuversi.show && (
        <dl>
          <dt>Люверсы:</dt>
          <dd>
            <div className={styles.selectBorder}>
              {directions.map((border, index) => (
                <span
                  key={index}
                  className={`${styles.border} ${styles[border]} ${
                    params.lyuversi.params[border].selected && styles.active
                  }`}>
                  <div className={styles.select}>
                    <span className={styles.text}>Через</span>
                    <select value={params.lyuversi.params[border].value} disabled>
                      <option selected>1</option>
                      <option>20</option>
                      <option>30</option>
                      <option>40</option>
                      <option>50</option>
                    </select>
                  </div>
                </span>
              ))}
            </div>
          </dd>
        </dl>
      )}

      {params.provarkaKraya.show && (
        <dl>
          <dt>Проварка края:</dt>
          <dd>
            <div className={styles.selectBorder}>
              {directions.map((border, index) => (
                <span
                  key={index}
                  className={`${styles.border} ${styles[border]} ${
                    params.provarkaKraya.params[border] && styles.active
                  }`}></span>
              ))}
            </div>
          </dd>
        </dl>
      )}

      {params.provarkaKarmana.show && (
        <dl>
          <dt>Проварка кармана:</dt>
          <dd>
            <div className={styles.selectBorder}>
              {directions.map((border, index) => (
                <span
                  key={index}
                  className={`${styles.border} ${styles[border]} ${
                    params.provarkaKarmana.params[border] && styles.active
                  }`}></span>
              ))}
            </div>
          </dd>
        </dl>
      )}

      {params.verevka.show && (
        <dl>
          <dt>Веревка:</dt>
          <dd>
            <div className={styles.selectBorder}>
              {directions.map((border, index) => (
                <span
                  key={index}
                  className={`${styles.border} ${styles[border]} ${
                    params.verevka.params[border] && styles.active
                  }`}></span>
              ))}
            </div>
          </dd>
        </dl>
      )}
    </div>
  );
};

export default OrderCardDescBanner;
