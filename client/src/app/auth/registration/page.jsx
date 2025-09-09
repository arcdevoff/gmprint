import Registration from '@/components/screens/Auth/Registration';

export const metadata = {
  title: 'Регистрация - ' + process.env.SITENAME,
};
const RegistrationPage = () => {
  return <Registration />;
};

export default RegistrationPage;
