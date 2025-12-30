import { configureStore } from '@reduxjs/toolkit';
import userReducer from '../store/modules/user';
import productReducer from '../store/modules/product';
import orderReducer from '../store/modules/order';

export const store = configureStore({
  reducer: {
    user: userReducer,
    product: productReducer,
    order: orderReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch; 