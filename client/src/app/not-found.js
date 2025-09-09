'use client';
import Link from 'next/link';
import styles from '@/styles/notFound.module.scss';
import Image from 'next/image';

export default function NotFound() {
  return (
    <div className={styles.root}>
      <h1 className="title">Такой страницы нет</h1>

      <div className={styles.flex}>
        <h1>4</h1>
        <Image src="/images/other/puzzle.gif" width={150} height={150} />
        <h1>4</h1>
      </div>

      <Link href="/" className={styles.homeButton}>
        На главную
      </Link>
    </div>
  );
}
