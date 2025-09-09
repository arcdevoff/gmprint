'use client';
import { uploadDesign } from '@/redux/reducers/order/asyncActions';
import { setAddDesignLinkModal } from '@/redux/reducers/order/slice';
import React from 'react';
import ReactModal from 'react-modal';
import { useDispatch, useSelector } from 'react-redux';

const AddDesignLinkModal = () => {
  const dispatch = useDispatch();
  const modal = useSelector((state) => state.order.card.addDesignLinkModal);
  const [url, setUrl] = React.useState();

  return (
    <ReactModal
      overlayClassName="main-modal-overlay"
      className="main-modal-content"
      isOpen={modal.show}
      ariaHideApp={false}
      onRequestClose={() => dispatch(setAddDesignLinkModal({ show: false, params: [] }))}>
      <form>
        <h3 className="modalTitle">Добавить ссылку на макет</h3>

        <input
          style={{ width: '100%', marginBottom: '1rem' }}
          placeholder="Ссылка"
          type="text"
          onChange={(e) => setUrl(e.target.value)}
        />

        <button
          disabled={!url}
          onClick={() => dispatch(uploadDesign({ ...modal.params, url }))}
          style={{ width: '100%' }}
          type="button"
          className="main-button">
          Готово
        </button>
      </form>
    </ReactModal>
  );
};

export default AddDesignLinkModal;
