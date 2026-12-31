import type { Product } from './product';

export type CartItem = {
  product: Product;
  // Units in the cart. Not the same as product.quantity, which is the pack size.
  count: number;
};
