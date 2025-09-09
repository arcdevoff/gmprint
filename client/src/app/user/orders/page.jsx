import UserOrders from '@/components/screens/User/Orders';

export const metadata = {
  title: 'Мои заказы - ' + process.env.SITENAME,
};

const UserOrdersPage = () => {
  return <UserOrders />;
};

export default UserOrdersPage;
