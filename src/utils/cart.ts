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
export function decrementItem(
  items: CartItem[],
  productId: string,
): CartItem[] {
  return items
    .map((item) =>
      item.product.id === productId ? { ...item, count: item.count - 1 } : item,
    )
    .filter((item) => item.count > 0);
}

export function removeItem(items: CartItem[], productId: string): CartItem[] {
  return items.filter((item) => item.product.id !== productId);
}

// Gives cart rows the latest name, price and image after products are fetched again.
// Returns the same array when nothing changed, so React can skip the update.
export function refreshItems(items: CartItem[], latest: Product[]): CartItem[] {
  let changed = false;

  const refreshed = items.map((item) => {
    const product = latest.find(({ id }) => id === item.product.id);
    if (!product) return item;

    const same =
      product.name === item.product.name &&
      product.price === item.product.price &&
      product.quantity === item.product.quantity &&
      product.image === item.product.image;
    if (same) return item;

    changed = true;
    return { ...item, product };
  });

  return changed ? refreshed : items;
}

export function countOf(items: CartItem[], productId: string): number {
  return items.find((item) => item.product.id === productId)?.count ?? 0;
}

export function totalCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.count, 0);
}

// Adds in paise, because decimals like 0.1 + 0.2 are not exact in JavaScript.
export function totalPrice(items: CartItem[]): number {
  const paise = items.reduce(
    (sum, item) => sum + Math.round(item.product.price * 100) * item.count,
    0,
  );
  return paise / 100;
}
