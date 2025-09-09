import Image from 'next/image';
import styles from './Loading.module.scss';

const Loading = () => {
  return (
    <div className={styles.root}>
      <Image src="/images/other/loading.gif" width={120} height={120} alt="Loading..." />
    </div>
  );
};

export default Loading;
