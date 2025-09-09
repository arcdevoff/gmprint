import { addWorkingDays } from '@/utils/addWorkingDays';
import styles from './DeliveryStep.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import React from 'react';
import UserAddressAddModal from '@/components/modals/User/Address/Add';
import {
  setDeliveryAddress,
  setDeliveryMethod,
  setDeliveryPrice,
} from '@/redux/reducers/cart/slice';
import { Map, useYMaps } from '@pbe/react-yandex-maps';

const DeliveryStep = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.data);
  const settings = useSelector((state) => state.settings);
  const cart = useSelector((state) => state.cart);
  const { deliveryAddress, deliveryPrice, deliveryMethod } = useSelector((state) => state.cart);
  const [isOpenAddAddressModel, setIsOpenAddAddressModel] = React.useState(false);
  const mapRef = React.useRef(null);
  const ymaps = useYMaps(['Map']);

  const changeDeliveryAddress = (obj) => {
    dispatch(
      setDeliveryAddress(`${obj.address}; ${obj.phone_number}; ${obj.person}; ${obj.comment}`),
    );
  };

  React.useEffect(() => {
    dispatch(setDeliveryMethod('courier'));
  }, []);

  React.useEffect(() => {
    if (deliveryMethod !== 'courier' || !ymaps || !mapRef.current) {
      dispatch(setDeliveryPrice(0));
      return;
    }

    const mkadPoints = [
      [55.774558, 37.842762],
      [55.76522, 37.842789],
      [55.755723, 37.842627],
      [55.747399, 37.841828],
      [55.739103, 37.841217],
      [55.730482, 37.840175],
      [55.721939, 37.83916],
      [55.712203, 37.837121],
      [55.703048, 37.83262],
      [55.694287, 37.829512],
      [55.68529, 37.831353],
      [55.675945, 37.834605],
      [55.667752, 37.837597],
      [55.658667, 37.839348],
      [55.650053, 37.833842],
      [55.643713, 37.824787],
      [55.637347, 37.814564],
      [55.62913, 37.802473],
      [55.623758, 37.794235],
      [55.617713, 37.781928],
      [55.611755, 37.771139],
      [55.604956, 37.758725],
      [55.599677, 37.747945],
      [55.594143, 37.734785],
      [55.589234, 37.723062],
      [55.583983, 37.709425],
      [55.578834, 37.696256],
      [55.574019, 37.683167],
      [55.571999, 37.668911],
      [55.573093, 37.647765],
      [55.573928, 37.633419],
      [55.574732, 37.616719],
      [55.575816, 37.60107],
      [55.5778, 37.586536],
      [55.581271, 37.571938],
      [55.585143, 37.555732],
      [55.587509, 37.545132],
      [55.5922, 37.526366],
      [55.594728, 37.516108],
      [55.60249, 37.502274],
      [55.609685, 37.49391],
      [55.617424, 37.484846],
      [55.625801, 37.474668],
      [55.630207, 37.469925],
      [55.641041, 37.456864],
      [55.648794, 37.448195],
      [55.654675, 37.441125],
      [55.660424, 37.434424],
      [55.670701, 37.42598],
      [55.67994, 37.418712],
      [55.686873, 37.414868],
      [55.695697, 37.407528],
      [55.702805, 37.397952],
      [55.709657, 37.388969],
      [55.718273, 37.383283],
      [55.728581, 37.378369],
      [55.735201, 37.374991],
      [55.744789, 37.370248],
      [55.75435, 37.369188],
      [55.762936, 37.369053],
      [55.771444, 37.369619],
      [55.779722, 37.369853],
      [55.789542, 37.372943],
      [55.79723, 37.379824],
      [55.805796, 37.386876],
      [55.814629, 37.390397],
      [55.823606, 37.393236],
      [55.83251, 37.395275],
      [55.840376, 37.394709],
      [55.850141, 37.393056],
      [55.858801, 37.397314],
      [55.867051, 37.405588],
      [55.872703, 37.416601],
      [55.877041, 37.429429],
      [55.881091, 37.443596],
      [55.882828, 37.459065],
      [55.884625, 37.473096],
      [55.888897, 37.48861],
      [55.894232, 37.5016],
      [55.899578, 37.513206],
      [55.90526, 37.527597],
      [55.907687, 37.543443],
      [55.909388, 37.559577],
      [55.910907, 37.575531],
      [55.909257, 37.590344],
      [55.905472, 37.604637],
      [55.901637, 37.619603],
      [55.898533, 37.635961],
      [55.896973, 37.647648],
      [55.895449, 37.667878],
      [55.894868, 37.681721],
      [55.893884, 37.698807],
      [55.889094, 37.712363],
      [55.883555, 37.723636],
      [55.877501, 37.735791],
      [55.874698, 37.741261],
      [55.862464, 37.764519],
      [55.861979, 37.765992],
      [55.850257, 37.788216],
      [55.850383, 37.788522],
      [55.844167, 37.800586],
      [55.832707, 37.822819],
      [55.828789, 37.829754],
      [55.821072, 37.837148],
      [55.811599, 37.838926],
      [55.802781, 37.840004],
      [55.793991, 37.840965],
      [55.785017, 37.841576],
      [55.780825, 37.842095],
    ];

    function distSquared(pt1, pt2) {
      return (pt1[0] - pt2[0]) * (pt1[0] - pt2[0]) + (pt1[1] - pt2[1]) * (pt1[1] - pt2[1]);
    }

    function closestPoint(point, poly) {
      let closestPoint = poly[0];
      let shortestDistance = distSquared(point, poly[0]);

      for (let i = 0; i < poly.length; i++) {
        let d = distSquared(point, poly[i]);
        if (d < shortestDistance) {
          closestPoint = poly[i];
          shortestDistance = d;
        }
      }
      return closestPoint;
    }

    function inPoly(point, poly) {
      const x = point[0],
        y = point[1];

      let inside = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        let xi = poly[i][0],
          yi = poly[i][1];
        let xj = poly[j][0],
          yj = poly[j][1];

        let intersect = yi > y != yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;

        if (intersect) {
          inside = !inside;
        }
      }

      return inside;
    }

    ymaps.geocode(deliveryAddress.split(';')[0]).then(
      function (res) {
        const coordinates = res.geoObjects.get(0).geometry.getCoordinates();
        const mkadClosest = closestPoint(coordinates, mkadPoints);

        if (inPoly(coordinates, mkadPoints)) {
          dispatch(setDeliveryPrice(1000));
        } else {
          // точка за пределами МКАД
          mapRef.current.geoObjects.removeAll();

          // создаём машрут
          const multiRoute = new ymaps.multiRouter.MultiRoute({
            referencePoints: [coordinates, mkadClosest], // точка А, точка Б(МКАД)
            params: { results: 1 },
          });

          // Расстояние до ближайшей точки МКАД:
          multiRoute.model.events.add('requestsuccess', function () {
            const activeRoute = multiRoute.getActiveRoute();
            const distance = activeRoute.properties.get('distance').value * 0.001;
            const price = distance * 30;
            dispatch(setDeliveryPrice(price.toFixed()));
          });
        }
      },
      function (err) {
        alert('Ошибка');
      },
    );
  }, [ymaps, deliveryAddress, deliveryMethod]);

  return (
    <div className={styles.root}>
      <Map
        modules={['multiRouter.MultiRoute', 'geocode']}
        instanceRef={mapRef}
        defaultState={{ center: [55.76, 37.64], zoom: 9 }}
        width={0}
        height={0}
      />
      <div className={styles.methods}>
        <button
          onClick={() => dispatch(setDeliveryMethod('courier'))}
          className={`${styles.method} ${cart.deliveryMethod === 'courier' ? styles.active : ''}`}>
          Доставка курьером{' '}
          <span className={styles.price}>{deliveryPrice ? deliveryPrice + ' ₽' : ''} </span>
          <span className={styles.date}>
            {addWorkingDays(new Date(), 3, false)} с 10:00 до 18:00
          </span>
        </button>

        <button
          onClick={() => {
            dispatch(setDeliveryMethod('pickup'));
          }}
          className={`${styles.method} ${cart.deliveryMethod === 'pickup' ? styles.active : ''}`}>
          Самовывоз{' '}
          <span className={styles.price}>
            Бесплатно{' '}
            <span className={styles.storage}>
              Хранение заказа до - {addWorkingDays(new Date(), 14, false)}
            </span>
          </span>
          <span className={styles.date} style={{ marginTop: 10 }}>
            {settings.address} | {settings.schedule}
          </span>
        </button>
      </div>
      <button onClick={() => setIsOpenAddAddressModel(true)} className={styles.addAddress}>
        Новый адрес
      </button>
      {user?.addresses[0]?.address && (
        <div className={styles.addressChange}>
          {user.addresses.map((obj, key) => (
            <button
              className={
                deliveryAddress?.length > 5 && deliveryAddress.split(';')[0] === obj.address
                  ? styles.active
                  : ''
              }
              onClick={() => changeDeliveryAddress(obj)}
              key={key}>
              {obj.address}
              <span className={styles.info}>
                {obj.phone_number}, {obj.person}
              </span>
            </button>
          ))}
        </div>
      )}
      <UserAddressAddModal
        user={user}
        isOpen={isOpenAddAddressModel}
        onRequestClose={setIsOpenAddAddressModel}
      />
    </div>
  );
};
export default DeliveryStep;
