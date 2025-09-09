'use client';
import Image from 'next/image';
import styles from './UserDelivery.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import { IconEdit, IconTrash } from '@tabler/icons-react';
import React from 'react';
import UserAddressEditModal from '@/components/modals/User/Address/Edit';
import { UserService } from '@/services/user.service';
import { setUserData, setUserDataRefresh } from '@/redux/reducers/user/slice';

const UserDelivery = () => {
  const user = useSelector((state) => state.user.data);
  const dispatch = useDispatch();
  const [addressModalOpen, setAddressModalOpen] = React.useState(false);
  const [updatedAddress, setUpdatedAddress] = React.useState();

  const onClickEdit = (data) => {
    setUpdatedAddress(data);
    setAddressModalOpen(true);
  };

  const onClickDelete = (id) => {
    UserService.deleteAddress(id).then((req) => {
      if (req.status === 200) {
        const addresses = user.addresses.filter((address) => address.id !== id);
        const updatedUser = {
          ...user,
          addresses: addresses,
        };
        dispatch(setUserData(updatedUser));
      }
    });
  };

  if (user.name) {
    return (
      <div className={styles.root}>
        <UserAddressEditModal
          data={updatedAddress}
          isOpen={addressModalOpen}
          onRequestClose={setAddressModalOpen}
        />

        <h1 className="title">Адреса доставки</h1>

        {!user.addresses[0]?.address ? (
          <div className={styles.notAddresses}>
            <h3 className={styles.title}>У вас нет сохраненных адресов</h3>
            <span className={styles.text}>
              Сохраняйте ваши адреса доставок, при оформлении следующих заказов вам не придется
              повторно вводить все данные.
            </span>
            <Image
              src="/images/other/location-pin.svg"
              width={270}
              height={270}
              alt="location pin"
            />
          </div>
        ) : (
          <div className={styles.addresses}>
            {user.addresses.map((obj, key) => (
              <div key={key} className={styles.item}>
                <div>
                  <span className={styles.address}>{obj.address}</span>
                  <span className={styles.info}>
                    {obj.phone_number}, {obj.person}
                  </span>
                </div>

                <div className={styles.controls}>
                  <button onClick={() => onClickEdit(obj)}>
                    <IconEdit color="#434f61" />
                  </button>

                  <button onClick={() => onClickDelete(obj.id)}>
                    <IconTrash color="#FF5353" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }
};

export default UserDelivery;
