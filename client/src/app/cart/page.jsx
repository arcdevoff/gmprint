import Cart from '@/components/screens/Cart';

export const metadata = {
  title: 'Корзина - ' + process.env.SITENAME,
};

const CartPage = () => {
  return <Cart />;
};

export default CartPage;
