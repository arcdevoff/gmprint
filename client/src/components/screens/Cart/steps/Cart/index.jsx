import OrderCard from '@/components/templates/Order/Card';
import { setTotalPrice } from '@/redux/reducers/cart/slice';
import { useQuery } from 'react-query';
import { UserService } from '@/services/user.service';
import Error from '@/components/ui/Error';
import Loading from '@/components/ui/Loading';
import { useDispatch, useSelector } from 'react-redux';

const CartStep = () => {
  const dispatch = useDispatch();
  const settings = useSelector((state) => state.settings);
  const { data, isError, isLoading } = useQuery(
    ['orders'],
    () =>
      UserService.getCart().then((data) => {
        let price = 0;

        data.result.forEach((obj) => {
          price += obj.price;
        });

        dispatch(setTotalPrice(price));
        return data;
      }),
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  );

  if (isError) {
    return <Error />;
  }

  if (isLoading) {
    return <Loading />;
  }

  if (!data.result[0]) {
    return <h1 className="title">Ваша корзина пуста</h1>;
  }

  return (
    <div>
      {data.result.map((obj, key) => (
        <OrderCard settings={settings} dispatch={dispatch} data={obj} key={key} />
      ))}
    </div>
  );
};

export default CartStep;
