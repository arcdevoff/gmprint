import TablichkaCalc from '@/components/screens/Calc/Tablichka';

export const metadata = {
  title: `Калькулятор изготовления табличек. Быстрый заказ онлайн, доставк в типографии - ${process.env.SITENAME}`,
  description: `Рассчитать стоимость изготовления табличек самостоятельно. Калькулятор расчета печати табличек. Онлайн расчет стоимости печати. Быстрый заказ онлайн. Доставк. Изготовление.`,
  openGraph: {},
};
const TablichkaCalcPage = () => {
  return <TablichkaCalc />;
};

export default TablichkaCalcPage;
