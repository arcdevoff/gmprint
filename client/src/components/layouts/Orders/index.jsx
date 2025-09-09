'use client';
import ChangeOrderCommentModal from '@/components/modals/Order/ChangeComment';
import AddDesignLinkModal from '@/components/modals/Order/Design/AddLink';
import ChangeDesignCommentModal from '@/components/modals/Order/Design/ChangeComment';
import Message from '@/components/ui/Message';
import useMessage from '@/hooks/useMessage';
import { setMsg } from '@/redux/reducers/order/slice';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

const OrdersLayout = ({ children }) => {
  const msg = useSelector((state) => state.order.msg);
  const dispatch = useDispatch();
  const { setMessageData, handleMessageClose, messageData } = useMessage();

  React.useEffect(() => {
    if (msg) {
      setMessageData(msg);
      dispatch(setMsg(false));
    }
  }, [msg, dispatch, setMessageData]);

  return (
    <div>
      <Message message={messageData} onClose={handleMessageClose} />

      {children}

      <AddDesignLinkModal />
      <ChangeDesignCommentModal />
      <ChangeOrderCommentModal />
    </div>
  );
};

export default OrdersLayout;
