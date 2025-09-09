import Login from '@/components/screens/Auth/Login';

export const metadata = {
  title: 'Вход в кабинет - ' + process.env.SITENAME,
};

const LoginPage = () => {
  return <Login />;
};

export default LoginPage;
