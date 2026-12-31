# CampusStore

A mobile store for campus essentials: stationery, snacks, study gear, bottles and hostel room items. Built with Expo SDK 58, React Native, TypeScript and Expo Router.

## Run it

```bash
npm install
cp .env.example .env   # then fill in both values
npx expo start
```

`EXPO_PUBLIC_SUPABASE_URL` is your project URL and `EXPO_PUBLIC_SUPABASE_KEY` is your publishable key, both from the Supabase dashboard under Connect. Restart Expo after editing `.env`. Set up the tables first, see [Database](#database).

Open it on a phone or emulator, or press `w` for the browser. Type check with `npm run typecheck`.

## Navigation

```text
Root Stack
├── (tabs)
│   ├── Home      search preview, category grid
│   └── Explore   store location and hours
└── category/[id] opened from a category card on Home
```

## Folders

```text
src/
  app/
    _layout.tsx          root Stack
    (tabs)/
      _layout.tsx        tab bar
      index.tsx          Home
      explore.tsx        Explore
    category/[id].tsx    product list for one category
  components/            CategoryCard, ProductCard, tab bars
  constants/theme.ts     colours
  data/                  categories and products
  utils/show-alert.ts    alert that also works in the browser
```

## Data

```ts
type Category = { id: string; name: string; image: string };

type Product = {
  id: string;
  categoryId: string; // matches Category.id
  name: string;
  price: number;      // rupees, the ₹ sign is added in the UI
  quantity: string;   // pack size, e.g. '3 pcs'
  image: string;
};
```

## Database

The backend is a Supabase project. `database/schema.sql` creates two tables:

```text
category (1) ────< (many) products
  id  ◄──────────────  category_id
```

One category holds many products and each product belongs to exactly one category. The foreign key rejects products with an unknown category and blocks deleting a category that still has products. Prices are `numeric(10,2)` and cannot be negative. Row Level Security is on for both tables.

Set it up in the Supabase SQL Editor on a new project, in this order:

1. `database/schema.sql`, once
2. `database/seed.sql`, which adds 6 categories and 18 products and skips rows that already exist
3. `database/permissions.sql`, which makes both tables read-only for the app
4. `database/constraints_test.sql`, optional. It checks the rules and rolls back its own data, but it uses up some generated IDs, so run it after the seed.

`database/queries.sql` holds the stock-listing queries. Their output is in `docs/test-evidence/a07-queries.txt`. Campus Merch has no products on purpose, and Stationery (5) and Study Gear (3) have odd counts. Two products use temporary placeholder images: Yellow Highlighter and Extension Board.

Guests and signed-in users can read the catalogue but cannot change it. See [docs/data-api-security.md](docs/data-api-security.md).

> Category pages still read products from `src/data/`. Those ids match a freshly seeded database (1 to 6). The next milestone removes the local data.

## Test scenarios

| Scenario | Expected |
| --- | --- |
| Type in the search box, then clear it | Preview appears for real text only, clear button appears for any input |
| Open each category | Header shows its name, list shows only its products, two per row |
| Tap ADD | Alert names that product |
| Open Campus Merch, which has no products | "Nothing here yet" |
| Open `/category/999` | "Category not found" |
| Go back | Returns to Home |

## Screenshots

Taken in Chrome at 390 × 844.

| Home | Category | Empty category | Unknown ID |
| --- | --- | --- | --- |
| ![Home](docs/screenshots/home.png) | ![Category](docs/screenshots/category.png) | ![Empty](docs/screenshots/category-empty.png) | ![Unknown](docs/screenshots/category-not-found.png) |

## Milestones

| Tag | What it adds |
| --- | --- |
| `assignment-1` | Static home screen: header, search box and category section |
| `assignment-2` | Controlled search box with preview, reusable category cards from a typed array |
| `assignment-3` | Stack plus tabs, one dynamic category screen, message for unknown IDs |
| `assignment-4` | Typed product data linked by category, reusable product card |
| `assignment-5` | Two-column FlatList with header, empty state and not-found state |
| `assignment-6` | Supabase schema for categories and products, app still on local data |
| `assignment-7` | Seed data and SQL queries |
| `assignment-8` | Read-only grants, row policies and a Postman collection |
| `assignment-9` | Home loads categories from Supabase with loading, error and empty states |
