import { ADD_PRODUCT, RESET_PRODUCTS } from '../types';

const initialState = {
  products: []
};

export default function productReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_PRODUCT:
      return {
        ...state,
        products: [...state.products, action.payload]
      };
    case RESET_PRODUCTS:
      return {
        ...state,
        products: []
      };
    default:
      return state;
  }
}