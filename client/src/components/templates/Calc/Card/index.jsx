import Image from 'next/image';
import styles from './CalcCard.module.scss';

const CalcCard = ({ data, router }) => {
  return (
    <div onClick={() => router.push('/calc/' + data.url)} className={styles.root}>
      <Image src={`/images/calc/${data.image}`} width={250} height={250} alt={data.name} />
      <span className={styles.name}>{data.name}</span>
    </div>
  );
};

export default CalcCard;
