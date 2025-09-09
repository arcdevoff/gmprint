import styles from './OrderCardDesc.module.scss';

const directions = ['left', 'right', 'top', 'bottom'];

const OrderCardDescPlenka = ({ params }) => {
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
        <dd>{params.printMaterial.label}</dd>
      </dl>
      <dl>
        <dt>Разрешение печати:</dt>
        <dd>{params.printResolution.label}</dd>
      </dl>

      {params.contourReska && (
        <dl>
          <dt>Контурная резка:</dt>
          <dd>✅</dd>
        </dl>
      )}
      {params.viborka && (
        <dl>
          <dt>Выборка:</dt>
          <dd>✅</dd>
        </dl>
      )}
      {params.montage && (
        <dl>
          <dt>Монтажка:</dt>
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
    </div>
  );
};

export default OrderCardDescPlenka;
