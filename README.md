# CampusStore

A mobile store for campus essentials: stationery, snacks, study gear, bottles and hostel room items. Anyone can browse and fill a cart. Signing in adds a profile.

Built with Expo SDK 58, React Native, TypeScript, Expo Router and Supabase. There is no checkout and no payment.

## Set up

You need Node.js 22.13 or newer and your own Supabase project.

1. Install the packages:

   ```bash
   npm install
   ```

2. In the Supabase SQL Editor of a new project, run these files in order:

   1. `database/schema.sql`, once
   2. `database/seed.sql`, which adds 6 categories and 18 products
   3. `database/permissions.sql`, which makes both tables read-only for the app

3. Copy `.env.example` to `.env` and fill in both values. They are in the Supabase dashboard under Connect.

   | Variable | Value |
   | --- | --- |
   | `EXPO_PUBLIC_SUPABASE_URL` | Project URL |
   | `EXPO_PUBLIC_SUPABASE_KEY` | Publishable key. Never use the secret key |

4. To sign up without a confirmation email, turn off **Confirm email** under Authentication → Sign In / Providers. Do this on a development project only.

5. Start the app and open it on a phone or emulator, or press `w` for the browser. Restart after any change to `.env`.

   ```bash
   npx expo start
   ```

| Command | Purpose |
| --- | --- |
| `npm run typecheck` | TypeScript check |
| `npm test` | Unit tests for the cart, form checks and profile text |
| `npm run lint` | ESLint |

## Screens

```text
Root Stack
├── (tabs)
│   ├── Home      search preview, live categories, cart bar
│   └── Explore   store location and hours
├── category/[id] products in one category, cart bar
├── cart          quantities, totals, remove, clear
├── profile       signed-in user, sends guests to signup
└── signup        create account or sign in
```

The search box shows a preview of the text. It does not filter products.

## How it works

```text
Screen → Supabase SDK → HTTPS Data API → grants and row policies → PostgreSQL
Screen → useCart() → CartProvider (memory only)
Screen → Supabase Auth → session in device storage
```

- **Catalogue.** Home loads all categories. A category page loads the category and its products together, filtered on the server. Loading, failed, not found and empty are separate states, and late responses are ignored.
- **Cart.** One array in React Context above all routes. Totals are calculated from it. See [docs/cart.md](docs/cart.md).
- **Accounts.** The profile is shown only after the server confirms the session. See [docs/auth.md](docs/auth.md).
- **Security.** Guests and signed-in users can read the catalogue and cannot change it. See [docs/data-api-security.md](docs/data-api-security.md).

## Database

```text
category (1) ────< (many) products
  id  ◄──────────────  category_id
```

| Table | Columns |
| --- | --- |
| `category` | `id`, `name` (unique), `image`, `created_at` |
| `products` | `id`, `category_id`, `name`, `quantity` (pack size), `price`, `image`, `is_available`, `created_at` |

One category holds many products and each product belongs to exactly one. The foreign key rejects unknown categories and blocks deleting a category that still has products. Prices cannot be negative. Row Level Security is on for both tables.

`database/queries.sql` has the stock-listing queries. `database/constraints_test.sql` checks the rules and rolls back its own data, but it uses up some generated IDs, so run it after the seed.

Campus Merch has no products on purpose, to show the empty state.

## Folders

```text
database/        SQL files
docs/            cart, auth and security notes, screenshots, test output
postman/         Data API collection
tests/           unit tests
utils/supabase.ts
src/
  app/           screens
  components/    cards, cart bar, form field, status message, tab bars
  context/       shared cart
  hooks/         token refresh while the app is open
  types/         Category, Product, CartItem
  utils/         plain functions used by the screens
```

## Testing

Results are in [docs/test-evidence](docs/test-evidence). The [final test matrix](docs/test-evidence/a20-test-matrix.md) covers the full flow, failures and account switching. Tests ran in Chrome at phone size against a local Supabase.

## Known limits

- Not yet run on a physical phone or emulator. The Android bundle builds, but native tabs, the keyboard and safe areas still need a check on a device.
- The cart is in memory only and resets when the app restarts.
- A price change reaches the cart when that product's category is opened again. A product withdrawn from sale stays in the cart until removed.
- Photos are hosted on Unsplash and placehold.co. If one fails to load, the card shows a grey box. Yellow Highlighter and Extension Board use temporary placeholders.
- When offline, the SDK retries for about 7 seconds before the error appears.
- Sessions are kept in unencrypted app storage, which is fine for this course but not for a real store.

## Screenshots

| Home | Category | Cart | Profile |
| --- | --- | --- | --- |
| ![Home](docs/screenshots/home-with-cart.png) | ![Category](docs/screenshots/quantity-controls.png) | ![Cart](docs/screenshots/cart.png) | ![Profile](docs/screenshots/profile.png) |

| Empty category | Offline | Form error | Failed sign-out |
| --- | --- | --- | --- |
| ![Empty category](docs/screenshots/category-empty.png) | ![Offline](docs/screenshots/category-offline.png) | ![Form error](docs/screenshots/signup-error.png) | ![Failed sign-out](docs/screenshots/sign-out-failed.png) |

More states are in [docs/screenshots](docs/screenshots).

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
| `assignment-10` | Category products from Supabase, local data removed |
| `assignment-11` | Shared cart in React Context, ADD puts a product in the cart |
| `assignment-12` | Quantity controls on product cards |
| `assignment-13` | Floating cart summary with derived totals |
| `assignment-14` | Cart screen with quantity, remove, clear and empty state |
| `assignment-15` | Cart prices follow the live catalogue, regression results |
| `assignment-16` | Account form with create and sign-in modes and validation |
| `assignment-17` | Sign-up and sign-in with Supabase Auth |
| `assignment-18` | Profile page behind a session check |
| `assignment-19` | Session kept after restart, sign-out, cart cleared between accounts |
| `assignment-20` | Role checks, lint, full test matrix and setup guide |
