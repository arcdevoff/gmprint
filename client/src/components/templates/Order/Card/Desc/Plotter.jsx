import styles from './OrderCardDesc.module.scss';

const OrderCardDescPlotter = ({ params }) => {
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
        <dt>Номер:</dt>
        <dd>{params.material.value}</dd>
      </dl>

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
    </div>
  );
};

export default OrderCardDescPlotter;
