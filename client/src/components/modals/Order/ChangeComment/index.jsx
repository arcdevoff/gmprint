'use client';
import { changeDesignComment, changeOrderComment } from '@/redux/reducers/order/asyncActions';
import { setChangeOrderCommentModal } from '@/redux/reducers/order/slice';
import React from 'react';
import ReactModal from 'react-modal';
import { useDispatch, useSelector } from 'react-redux';

const ChangeOrderCommentModal = () => {
  const dispatch = useDispatch();
  const modal = useSelector((state) => state.order.card.changeOrderCommentModal);
  const [comment, setComment] = React.useState();

  React.useEffect(() => {
    if (modal.show) {
      if (modal.params.value) {
        setComment(modal.params.value);
      }
    }
  }, [modal]);

  return (
    <ReactModal
      overlayClassName="main-modal-overlay"
      className="main-modal-content"
      isOpen={modal.show}
      ariaHideApp={false}
      onRequestClose={() => dispatch(setChangeOrderCommentModal({ show: false, params: [] }))}>
      <form>
        <h3 className="modalTitle">Комментарий к заказу</h3>

        <div className="floatingInput">
          <label htmlFor="comment">Ваш комментарий</label>
          <input
            id="comment"
            value={comment}
            style={{ width: '100%', marginBottom: '1rem' }}
            type="text"
            onChange={(e) => setComment(e.target.value)}
          />
        </div>

        <button
          onClick={() => dispatch(changeOrderComment({ id: modal.params.id, comment }))}
          style={{ width: '100%' }}
          type="button"
          className="main-button">
          Готово
        </button>
      </form>
    </ReactModal>
  );
};

export default ChangeOrderCommentModal;
