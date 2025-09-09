import PlotterCalc from '@/components/screens/Calc/Plotter';

export const metadata = {
  title: `Плоттерная резка - быстрый заказ онлайн, доставк в типографии - ${process.env.SITENAME}`,
  description: `Онлайн расчет стоимости плоттерная резка. Быстрый заказ онлайн. Доставк. Изготовление.`,
  openGraph: {},
};

const PlotterCalcPage = () => {
  return <PlotterCalc />;
};

export default PlotterCalcPage;
