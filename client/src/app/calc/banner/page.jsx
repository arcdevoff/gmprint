import BannerCalc from '@/components/screens/Calc/Banner';

export const metadata = {
  title: `Калькулятор расчета стоимости печати баннеров, онлайн заказ - ${process.env.SITENAME}`,
  description: `Онлайн расчет стоимости печати баннера. Быстрый заказ онлайн. Доставк. Изготовление.`,
  openGraph: {},
};

const BannerCalcPage = () => {
  return <BannerCalc />;
};

export default BannerCalcPage;
