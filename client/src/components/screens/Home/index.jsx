'use client';
import { useSelector } from 'react-redux';
import styles from './Home.module.scss';
import CalcsLayout from '@/components/layouts/CalcsLayout';
import CalcCard from '@/components/templates/Calc/Card';
import { useRouter } from 'next/navigation';

const calcs = [
  {
    name: 'Постеры',
    image: 'poster.jpg',
    url: 'poster',
  },
  {
    name: 'Баннеры',
    image: 'banner.jpg',
    url: 'banner',
  },
  {
    name: 'Пленки',
    image: 'plenka.jpg',
    url: 'plenka',
  },
  {
    name: 'Таблички',
    image: 'tablichka.jpg',
    url: 'tablichka',
  },
  {
    name: 'Плоттерная резка',
    image: 'plotter.jpg',
    url: 'plotter',
  },
];

const Home = () => {
  const router = useRouter();
  const sitename = useSelector((state) => state.settings.sitename);

  return (
    <div className={styles.root}>
      <h1 className="title">Типография {sitename && `«${sitename}»`}</h1>
      <p>Вы можете оформить заказ на полиграфическую продукцию с доставкой в любой город России.</p>

      <CalcsLayout>
        {calcs.map((obj, key) => (
          <CalcCard router={router} data={obj} key={key} />
        ))}
      </CalcsLayout>
    </div>
  );
};

export default Home;
