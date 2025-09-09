import { setDeliveryAddress, setProduct } from '@/redux/reducers/cart/slice';
import { setAccessToken, setUserData, setUserDataRefresh } from '@/redux/reducers/user/slice';
import { AuthService } from '@/services/auth.service';
import { UserService } from '@/services/user.service';
import { usePathname, useRouter } from 'next/navigation';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

const useUser = () => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = React.useState();
  const { data, userDataRefresh } = useSelector((state) => state.user);
  const router = useRouter();
  const pathname = usePathname();

  const getUser = () => {
    setIsLoading(true);

    UserService.getUser().then(({ data }) => {
      dispatch(setUserData(data));
      dispatch(setUserDataRefresh(false));

      if (data.addresses[0].id) {
        dispatch(
          setDeliveryAddress(
            `${data.addresses[0].address}; ${data.addresses[0].phone_number}; ${data.addresses[0].person}; ${data.addresses[0].comment}`,
          ),
        );
      }

      setIsLoading(false);
    });

    UserService.getCart(true).then((data) => {
      dispatch(setProduct(data.result));
      setIsLoading(false);
    });
  };

  const logout = async () => {
    const res = await AuthService.logout();

    if (res.status === 200) {
      dispatch(setAccessToken(''));
      dispatch(setUserData(''));
      router.push('/');
      router.refresh('/');
    }
  };

  React.useEffect(() => {
    getUser();
  }, []);

  React.useEffect(() => {
    if (userDataRefresh) {
      getUser();
    }
  }, [userDataRefresh]);

  React.useEffect(() => {
    if (data.name && !data.status) {
      if (
        pathname.startsWith('/cart') ||
        pathname.endsWith('orders') ||
        pathname.endsWith('delivery') ||
        pathname.endsWith('user')
      ) {
        if (!pathname.startsWith('/admin')) router.push('/user/confirm');
      }
    }
  }, [data, pathname]);

  return { user: data, isLoading, logout };
};

export default useUser;
