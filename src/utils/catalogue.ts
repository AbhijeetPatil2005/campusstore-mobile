import type { Category } from '@/types/category';
import type { Product } from '@/types/product';

type CategoryRow = { id: number; name: string; image: string };

type ProductRow = {
  id: number;
  category_id: number;
  name: string;
  price: number | string;
  quantity: string;
  image: string;
};

// Database ids are numbers. Route params are strings, so the app uses string ids.
export function toCategory(row: CategoryRow): Category {
  return { id: String(row.id), name: row.name, image: row.image };
}

export function toProduct(row: ProductRow): Product {
  return {
    id: String(row.id),
    category_id: String(row.category_id),
    name: row.name,
    price: Number(row.price),
    quantity: row.quantity,
    image: row.image,
  };
}

export function catalogueErrorMessage(message: string) {
  if (/fetch|network/i.test(message)) {
    return 'Could not reach the store. Check your connection and try again.';
  }
  return `The store returned an error: ${message}`;
}
