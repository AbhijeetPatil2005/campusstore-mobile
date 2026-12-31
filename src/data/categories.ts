import type { Category } from '@/types/category';

// Only the category screen still uses this list. The ids match a freshly seeded
// database, so live categories from Home open the right local products.
export const categories: Category[] = [
  {
    id: '1',
    name: 'Stationery',
    image: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=500&h=500&fit=crop',
  },
  {
    id: '2',
    name: 'Snacks',
    image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500&h=500&fit=crop',
  },
  {
    id: '3',
    name: 'Study Gear',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=500&h=500&fit=crop',
  },
  {
    id: '4',
    name: 'Bottles & Mugs',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&h=500&fit=crop',
  },
  {
    id: '5',
    name: 'Room Essentials',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=500&h=500&fit=crop',
  },
  {
    id: '6',
    name: 'Campus Merch',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=500&fit=crop',
  },
];
