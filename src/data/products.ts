export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

// categoryId matches an id in categories.ts. Prices are in rupees.
export const products: Product[] = [
  {
    id: '1',
    categoryId: '1',
    name: 'Ruled Notebook',
    price: 50,
    quantity: '200 pages',
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=500&h=500&fit=crop',
  },
  {
    id: '2',
    categoryId: '1',
    name: 'Black Gel Pen',
    price: 30,
    quantity: '1 pc',
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=500&h=500&fit=crop',
  },
  {
    id: '3',
    categoryId: '2',
    name: 'Baked Chips',
    price: 20,
    quantity: '40 g',
    image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500&h=500&fit=crop',
  },
  {
    id: '4',
    categoryId: '2',
    name: 'Choco Chip Cookies',
    price: 55,
    quantity: '150 g',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&h=500&fit=crop',
  },
  {
    id: '5',
    categoryId: '3',
    name: 'Desk Lamp',
    price: 649,
    quantity: '1 pc',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=500&fit=crop',
  },
  {
    id: '6',
    categoryId: '3',
    name: 'Basic Calculator',
    price: 295,
    quantity: '1 pc',
    image: 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=500&h=500&fit=crop',
  },
  {
    id: '7',
    categoryId: '4',
    name: 'Insulated Bottle',
    price: 349,
    quantity: '500 ml',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&h=500&fit=crop',
  },
  {
    id: '8',
    categoryId: '4',
    name: 'Coffee Mug',
    price: 199,
    quantity: '330 ml',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&h=500&fit=crop',
  },
  {
    id: '9',
    categoryId: '5',
    name: 'Wall Clock',
    price: 249,
    quantity: '1 pc',
    image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=500&h=500&fit=crop',
  },
  {
    id: '10',
    categoryId: '5',
    name: 'Laundry Basket',
    price: 299,
    quantity: '45 L',
    image: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=500&h=500&fit=crop',
  },
];
