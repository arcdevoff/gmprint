import React from 'react';
import { Field, Form, Formik } from 'formik';
import InputMask from 'react-input-mask';
import ReactModal from 'react-modal';
import styles from './UserAddressAddModal.module.scss';
import { AddressSuggestions } from 'react-dadata';
import { useDispatch } from 'react-redux';
import { setMsg } from '@/redux/reducers/order/slice';
import { UserService } from '@/services/user.service';
import getMessage from '@/utils/getMessage';
import { setUserAddress } from '@/redux/reducers/user/slice';

const UserAddressAddModal = ({ isOpen, onRequestClose, user }) => {
  const dispatch = useDispatch();
  const [address, setAddress] = React.useState();

  const onSubmit = (values) => {
    const hasHouse = /, д \d+/.test(address?.value);

    if (!hasHouse) {
      return dispatch(
        setMsg({ text: 'Выберите адрес из списка. Обязательно укажите номер дома', status: false }),
      );
    }

    values.address = address.value;
    values.address += values.door ? `, подъезд ${values.door}` : '';
    values.address += values.office ? `, офис ${values.office}` : '';

    values = {
      address: values.address,
      phone_number: values.phone_number,
      comment: values.comment,
      person: values.person,
    };

    UserService.addAddress(values)
      .then(({ data }) => {
        dispatch(setUserAddress(data));
        dispatch(setMsg({ text: 'Успешно!', status: true }));
        onRequestClose(false);
      })
      .catch((error) => {
        const msg = getMessage(error.response);
        if (msg) {
          dispatch(setMsg(msg));
        }
      });
  };

  return (
    <ReactModal
      ariaHideApp={false}
      overlayClassName="main-modal-overlay"
      className={`main-modal-content ${styles.content}`}
      isOpen={isOpen}
      onRequestClose={() => onRequestClose(false)}>
      <div className={styles.root}>
        <h3 className="modalTitle">Адрес доставки</h3>
        <Formik
          initialValues={{
            office: '',
            door: '',
            person: user.name,
            phone_number: user.phone_number,
            comment: '',
          }}
          onSubmit={onSubmit}>
          <Form>
            <div className="floatingInput">
              <label htmlFor="address">Введите улицу, дом, корпус или строение</label>
              <AddressSuggestions
                id="address"
                type="text"
                name="address"
                suggestionsClassName={styles.addressSuggestions}
                suggestionClassName={styles.addressSuggestion}
                onChange={setAddress}
                filterLocations={[
                  {
                    region_fias_id: '0c5b2444-70a0-4932-980c-b4dc0d3f02b5',
                  },
                  {
                    region_fias_id: '29251dcf-00a1-4e34-98d4-5c47484a36d4',
                  },
                ]}
                filterLocationsBoost={[{ kladr_id: '7700000000000' }]}
                token={process.env.NEXT_PUBLIC_DADATA_API}
              />
            </div>

            <div className="floatingInput">
              <label htmlFor="office">Офис / кв.</label>
              <Field type="text" id="office" name="office" />
            </div>

            <div className="floatingInput">
              <label htmlFor="door">Подъезд</label>
              <Field type="text" id="door" name="door" />
            </div>

            <div className="floatingInput">
              <label htmlFor="person">Получатель</label>
              <Field type="text" id="person" name="person" />
            </div>

            <div className="floatingInput">
              <label htmlFor="phone_number">Телефон</label>
              <Field
                id="phone_number"
                name="phone_number"
                render={({ field }) => (
                  <InputMask {...field} type="text" mask="+7 999 999 99 99" maskChar=" " />
                )}
              />
            </div>

            <div className="floatingInput">
              <label htmlFor="comment">Комментарий к адресу</label>
              <Field as="textarea" name="comment" id="comment" />
            </div>

            <button type="submit" className="main-button">
              Сохранить
            </button>
          </Form>
        </Formik>
      </div>
    </ReactModal>
  );
};

export default UserAddressAddModal;
