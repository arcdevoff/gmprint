import styles from './OrderCardDesc.module.scss';

const directions = ['left', 'right', 'top', 'bottom'];

const OrderCardDescTablichka = ({ params }) => {
  return (
    <div className={styles.root}>
      <dl>
        <dt>Ширина (см):</dt>
        <dd>{params.width}</dd>
      </dl>
      <dl>
        <dt>Высота (см):</dt>
        <dd>{params.height}</dd>
      </dl>
      <dl>
        <dt>Материал:</dt>
        <dd>{params.material.label}</dd>
      </dl>
      <dl>
        <dt>Разрешение печати:</dt>
        <dd>{params.printResolution.label}</dd>
      </dl>

      {params.lamination && (
        <dl>
          <dt>Ламинация:</dt>
          <dd>✅</dd>
        </dl>
      )}

      {params.pastingRotation && (
        <dl>
          <dt>Оклейка с подворотом:</dt>
          <dd>✅</dd>
        </dl>
      )}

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
          <dt>Резка в размер:</dt>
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

      {params.scotch.show && (
        <dl>
          <dt>Скотч двусторонний вспененный:</dt>
          <dd>
            <div className={styles.selectBorder}>
              {directions.map((border, index) => (
                <span
                  key={index}
                  className={`${styles.border} ${styles[border]} ${
                    params.scotch.params[border] && styles.active
                  }`}></span>
              ))}
            </div>
          </dd>
        </dl>
      )}
    </div>
  );
};

export default OrderCardDescTablichka;
