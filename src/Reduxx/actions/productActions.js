export const ADD_PRODUCT = 'ADD_PRODUCT';
export const RESET_PRODUCTS = 'RESET_PRODUCTS';

export const addProduct = (product) => ({
  type: ADD_PRODUCT,
  payload: product
});

export const resetProducts = () => ({
  type: RESET_PRODUCTS
});