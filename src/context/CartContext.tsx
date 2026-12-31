import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';

import type { CartItem } from '@/types/cart';
import type { Product } from '@/types/product';
import {
  addItem,
  countOf,
  decrementItem,
  refreshItems,
  removeItem,
  totalCount,
  totalPrice,
} from '@/utils/cart';

type CartContextValue = {
  cartItems: CartItem[];
  totalItems: number;
  totalAmount: number;
  addToCart: (product: Product) => void;
  decrementQuantity: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  refreshCartProducts: (latest: Product[]) => void;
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

  const removeFromCart = (productId: string) => {
    setCartItems((items) => removeItem(items, productId));
  };

  const clearCart = () => setCartItems([]);

  // useCallback keeps the same function between renders, so the category screen
  // can list it as an effect dependency without fetching again.
  const refreshCartProducts = useCallback((latest: Product[]) => {
    setCartItems((items) => refreshItems(items, latest));
  }, []);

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
        removeFromCart,
        clearCart,
        refreshCartProducts,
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
