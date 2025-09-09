'use client';
import ReactModal from 'react-modal';
import styles from './UserAddressEditModal.module.scss';
import { Field, Formik, Form } from 'formik';
import InputMask from 'react-input-mask';
import { UserService } from '@/services/user.service';
import Message from '@/components/ui/Message';
import useMessage from '@/hooks/useMessage';
import getMessage from '@/utils/getMessage';
import { useDispatch, useSelector } from 'react-redux';
import { setUserData } from '@/redux/reducers/user/slice';

const UserAddressEditModal = ({ isOpen, onRequestClose, data }) => {
  const dispatch = useDispatch();
  const { setMessageData, handleMessageClose, messageData } = useMessage();
  const user = useSelector((state) => state.user.data);

  const onSubmit = (values) => {
    let msg;
    UserService.updateAddress({ id: data.id, values })
      .then((req) => {
        msg = getMessage(req);

        const updatedAddresses = user.addresses.map((address) => {
          if (address.id === data.id) {
            return {
              ...address,
              phone_number: values.phone_number,
              person: values.person,
              comment: values.comment,
            };
          }
          return address;
        });

        const updatedUser = {
          ...user,
          addresses: updatedAddresses,
        };

        dispatch(setUserData(updatedUser));
      })
      .catch((error) => {
        msg = getMessage(error.response);
      })
      .finally(() => {
        if (msg) {
          setMessageData(msg);
        }
      });
  };

  if (data?.address) {
    return (
      <ReactModal
        ariaHideApp={false}
        overlayClassName="main-modal-overlay"
        className="main-modal-content"
        isOpen={isOpen}
        onRequestClose={() => onRequestClose(false)}>
        <Message message={messageData} onClose={handleMessageClose} />
        <div className={styles.root}>
          <h3 className="modalTitle">Адрес доставки</h3>

          <span className={styles.address}>{data.address}</span>

          <Formik
            initialValues={{
              person: data.person,
              phone_number: data.phone_number,
              comment: data.comment,
            }}
            onSubmit={onSubmit}>
            <Form>
              <div className="floatingInput">
                <label htmlFor="person">Фамилия и имя</label>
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
  }
};

export default UserAddressEditModal;
