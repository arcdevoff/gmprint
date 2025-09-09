'use client';
import { changeDesignComment } from '@/redux/reducers/order/asyncActions';
import { setChangeDesignCommentModal } from '@/redux/reducers/order/slice';
import React from 'react';
import ReactModal from 'react-modal';
import { useDispatch, useSelector } from 'react-redux';

const ChangeDesignCommentModal = () => {
  const dispatch = useDispatch();
  const modal = useSelector((state) => state.order.card.changeDesignCommentModal);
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
      onRequestClose={() => dispatch(setChangeDesignCommentModal({ show: false, params: [] }))}>
      <form>
        <h3 className="modalTitle">Комментарий к макету</h3>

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
          onClick={() => dispatch(changeDesignComment({ id: modal.params.id, comment }))}
          style={{ width: '100%' }}
          type="button"
          className="main-button">
          Готово
        </button>
      </form>
    </ReactModal>
  );
};

export default ChangeDesignCommentModal;
