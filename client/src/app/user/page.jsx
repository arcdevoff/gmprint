import User from '@/components/screens/User';

export const metadata = {
  title: 'Настройки - ' + process.env.SITENAME,
};

const UserPage = () => {
  return <User />;
};

export default UserPage;
