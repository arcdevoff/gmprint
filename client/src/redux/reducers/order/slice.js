const { createSlice } = require('@reduxjs/toolkit');

const initialState = {
  msg: false,
  card: {
    addDesignLinkModal: {
      show: false,
      params: {},
    },
    changeDesignCommentModal: {
      show: false,
      params: {},
    },
    changeOrderCommentModal: {
      show: false,
      params: {},
    },
  },
};

const order = createSlice({
  name: 'order',
  initialState,
  reducers: {
    setMsg(state, action) {
      state.msg = action.payload;
    },
    setAddDesignLinkModal(state, action) {
      state.card.addDesignLinkModal = action.payload;
    },
    setChangeDesignCommentModal(state, action) {
      state.card.changeDesignCommentModal = action.payload;
    },
    setChangeOrderCommentModal(state, action) {
      state.card.changeOrderCommentModal = action.payload;
    },
  },
});

export const {
  setAddDesignLinkModal,
  setChangeDesignCommentModal,
  setChangeOrderCommentModal,
  setMsg,
} = order.actions;
export default order.reducer;
