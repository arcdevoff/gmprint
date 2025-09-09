import PosterCalc from '@/components/screens/Calc/Poster';

export const metadata = {
  title: `Калькулятор расчета печати постеров. Быстрый заказ онлайн, доставк в типографии - ${process.env.SITENAME}`,
  description: `Рассчитать стоимость изготовления постеров самостоятельно. Калькулятор расчета печати постеров. Онлайн расчет стоимости печати. Быстрый заказ онлайн. Доставк. Изготовление.`,
  openGraph: {},
};

const PosterCalcPage = () => {
  return <PosterCalc />;
};

export default PosterCalcPage;
