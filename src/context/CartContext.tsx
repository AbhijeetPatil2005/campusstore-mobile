import { createContext, useContext, useState, type ReactNode } from 'react';

import type { CartItem } from '@/types/cart';
import type { Product } from '@/types/product';
import {
  addItem,
  countOf,
  decrementItem,
  totalCount,
  totalPrice,
} from '@/utils/cart';

type CartContextValue = {
  cartItems: CartItem[];
  totalItems: number;
  totalAmount: number;
  addToCart: (product: Product) => void;
  decrementQuantity: (productId: string) => void;
  getProductCount: (productId: string) => number;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // The updater form reads the latest cart, so quick taps are all counted.
  const addToCart = (product: Product) => {
    setCartItems((items) => addItem(items, product));
  };

  const decrementQuantity = (productId: string) => {
    setCartItems((items) => decrementItem(items, productId));
  };

  const getProductCount = (productId: string) => countOf(cartItems, productId);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        // Worked out from cartItems on each render, never stored separately.
        totalItems: totalCount(cartItems),
        totalAmount: totalPrice(cartItems),
        addToCart,
        decrementQuantity,
        getProductCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) {
    throw new Error('useCart must be used inside CartProvider');
  }
  return cart;
}
