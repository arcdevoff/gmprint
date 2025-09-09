import UserDelivery from '@/components/screens/User/Delivery';

export const metadata = {
  title: 'Адреса доставки - ' + process.env.SITENAME,
};

const UserDeliveryPage = () => {
  return <UserDelivery />;
};

export default UserDeliveryPage;
