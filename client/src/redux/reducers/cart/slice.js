const { createSlice } = require('@reduxjs/toolkit');

const initialState = {
  totalPrice: 0,
  products: [],
  deliveryAddress: null,
  deliveryPrice: 0,
  paymentMethod: null,
  deliveryMethod: null,
};

const cart = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    deleteAllProducts(state) {
      state.products = [];
    },
    deleteProduct(state, action) {
      state.products = state.products.filter((product) => product.id !== action.payload);
    },
    setProduct(state, action) {
      state.products = [...state.products, ...action.payload];
    },
    setTotalPrice(state, action) {
      state.totalPrice = action.payload;
    },
    setDeliveryAddress(state, action) {
      state.deliveryAddress = action.payload;
    },
    setDeliveryMethod(state, action) {
      state.deliveryMethod = action.payload;
    },
    setPaymentMethod(state, action) {
      state.paymentMethod = action.payload;
    },
    setDeliveryPrice(state, action) {
      state.deliveryPrice = action.payload;
    },
  },
});

export const {
  setProduct,
  setTotalPrice,
  deleteProduct,
  deleteAllProducts,
  setDeliveryAddress,
  setPaymentMethod,
  setDeliveryMethod,
  setDeliveryPrice,
} = cart.actions;
export default cart.reducer;
