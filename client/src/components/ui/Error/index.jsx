import Image from 'next/image';
import styles from './Error.module.scss';

const Error = () => {
  return (
    <div className={styles.root}>
      <Image src="/images/other/error.gif" width={120} height={120} alt="Error" />
    </div>
  );
};

export default Error;
