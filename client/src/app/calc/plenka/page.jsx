import PlenkaCalc from '@/components/screens/Calc/Plenka';

export const metadata = {
  title: `Пленки недорогая печать и заказ в типографии - ${process.env.SITENAME}`,
  description: `Онлайн расчет стоимости печати, пленки недорогая печать. Быстрый заказ онлайн. Доставк. Изготовление.`,
  openGraph: {},
};

const PlenkaCalcPage = () => {
  return <PlenkaCalc />;
};

export default PlenkaCalcPage;
