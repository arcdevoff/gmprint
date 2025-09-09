'use client';
import { useRouter } from 'next/navigation';
import styles from './BackButton.module.scss';

const AdminBackButton = () => {
  const router = useRouter();

  return (
    <button type="button" className={styles.root} onClick={() => router.back()}>
      Назад
    </button>
  );
};

export default AdminBackButton;
