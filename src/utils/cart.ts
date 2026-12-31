import type { CartItem } from '@/types/cart';
import type { Product } from '@/types/product';

// Each function returns a new array and leaves the old one unchanged.

export function addItem(items: CartItem[], product: Product): CartItem[] {
  const existing = items.find((item) => item.product.id === product.id);

  if (!existing) {
    return [...items, { product, count: 1 }];
  }

  return items.map((item) =>
    item.product.id === product.id ? { ...item, count: item.count + 1 } : item,
  );
}

// The row is removed when its last unit goes. An unknown id changes nothing.
export function decrementItem(items: CartItem[], productId: string): CartItem[] {
  return items
    .map((item) =>
      item.product.id === productId ? { ...item, count: item.count - 1 } : item,
    )
    .filter((item) => item.count > 0);
}

export function countOf(items: CartItem[], productId: string): number {
  return items.find((item) => item.product.id === productId)?.count ?? 0;
}
