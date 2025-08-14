import { configureStore } from '@reduxjs/toolkit';
import productReducer from './reducers/productReduce';

export const store = configureStore({
  reducer: {
    products: productReducer
  }
});