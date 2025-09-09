import { DesignService } from '@/services/design.service';
import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  setAddDesignLinkModal,
  setChangeDesignCommentModal,
  setChangeOrderCommentModal,
  setMsg,
} from './slice';
import getMessage from '@/utils/getMessage';
import { queryClient } from '@/components/providers/MainProvider';
import { OrderService } from '@/services/order.service';
import { deleteProduct } from '../cart/slice';

export const uploadDesign = createAsyncThunk(
  'order/uploadDesign',
  async ({ event, order_id, setDesign, setUploadDesignLoading, url }, thunkAPI) => {
    setUploadDesignLoading(true);
    const formData = new FormData();

    if (!url) {
      const file = event.target.files[0];
      formData.append('design', file);
    } else {
      formData.append('url', url);
    }

    formData.append('order_id', order_id);

    DesignService.uploadDesign(formData)
      .then(({ data }) => {
        setDesign(data);
        if (url) thunkAPI.dispatch(setAddDesignLinkModal({ show: false, params: [] }));
        queryClient.refetchQueries('orders');
      })
      .catch((error) => {
        const msg = getMessage(error.response);
        thunkAPI.dispatch(setMsg(msg));
      })
      .finally(() => {
        setUploadDesignLoading(false);
      });
  },
);

export const deleteDesign = createAsyncThunk('order/deleteDesign', async (id, thunkAPI) => {
  DesignService.deleteDesign(id)
    .then(() => {
      return true;
    })
    .catch((error) => {
      const msg = getMessage(error.response);
      if (msg) {
        thunkAPI.dispatch(setMsg(msg));
      }

      return false;
    });
});

export const changeDesignComment = createAsyncThunk(
  'order/changeDesignComment',
  async ({ id, comment }, thunkAPI) => {
    let msg;
    OrderService.changeDesignComment({ id, comment })
      .then((req) => {
        msg = getMessage(req);
        thunkAPI.dispatch(setChangeDesignCommentModal({ show: false, params: [] }));
        queryClient.invalidateQueries('orders');
      })
      .catch((error) => {
        msg = getMessage(error.response);
      })
      .finally(() => {
        if (msg) {
          thunkAPI.dispatch(setMsg(msg));
        }
      });
  },
);

export const changeOrderComment = createAsyncThunk(
  'order/changeOrderComment',
  async ({ id, comment }, thunkAPI) => {
    let msg;
    OrderService.changeOrderComment({ id, comment })
      .then((req) => {
        msg = getMessage(req);
        thunkAPI.dispatch(setChangeOrderCommentModal({ show: false, params: [] }));
        queryClient.invalidateQueries('orders');
      })
      .catch((error) => {
        msg = getMessage(error.response);
      })
      .finally(() => {
        if (msg) {
          thunkAPI.dispatch(setMsg(msg));
        }
      });
  },
);

export const deleteOrder = createAsyncThunk('order/delete', async (id, thunkAPI) => {
  let msg;
  OrderService.deleteOrder(id)
    .then((req) => {
      thunkAPI.dispatch(deleteProduct(id));
      msg = getMessage(req);
      queryClient.invalidateQueries('orders');
    })
    .catch((error) => {
      msg = getMessage(error.response);
    })
    .finally(() => {
      setMsg(msg);
    });
});
