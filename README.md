# CampusStore

A mobile store for campus essentials: stationery, snacks, study gear, bottles and hostel room items. Built with Expo SDK 58, React Native, TypeScript and Expo Router.

## Run it

```bash
npm install
cp .env.example .env   # then fill in both values
npx expo start
```

`EXPO_PUBLIC_SUPABASE_URL` is your project URL and `EXPO_PUBLIC_SUPABASE_KEY` is your publishable key, both from the Supabase dashboard under Connect. Restart Expo after editing `.env`. Set up the tables first, see [Database](#database).

To sign up without a confirmation email, turn off **Confirm email** under Authentication → Sign In / Providers. Do this on a development project only.

Open it on a phone or emulator, or press `w` for the browser. Type check with `npm run typecheck`, run the unit tests with `npm test`.

## Navigation

```text
Root Stack
├── (tabs)
│   ├── Home      search preview, category grid
│   └── Explore   store location and hours
├── category/[id] opened from a category card on Home
├── cart          opened from the cart bar on Home and category pages
├── profile       opened from Account on Home, sends guests to signup
└── signup        create account or sign in
```

## How data flows

```text
Screen → Supabase SDK → HTTPS Data API → grants and row policies → PostgreSQL
```

Home loads all categories. A category page takes `id` from the route and runs two requests at once with `Promise.all`: the category itself (`maybeSingle`) and its products (`eq('category_id', id)`). Database ids are numbers and are converted to strings, because route params are strings.

Each screen separates four outcomes: loading, request failed (with a retry), nothing found, and an empty list. If a page closes or its id changes before a response arrives, that response is ignored.

## Folders

```text
database/                SQL: schema, seed, permissions, queries, constraint checks
docs/                    screenshots, security notes, test output
postman/                 Data API collection
utils/supabase.ts        Supabase client
src/
  app/
    _layout.tsx          root Stack
    (tabs)/              Home and Explore
    category/[id].tsx    product list for one category
    cart.tsx             cart
    profile.tsx          signed-in user, checked with the server
    signup.tsx           create account and sign-in form
  components/            cards, status message, tab bars
  constants/theme.ts     colours
  context/CartContext.tsx  shared cart
  hooks/                 token refresh while the app is open
  types/                 Category, Product, CartItem
  utils/                 row conversion, error text, cart updates, form checks, profile text, confirm dialog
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

## Test scenarios

| Scenario | Expected |
| --- | --- |
| Add 2 notebooks (₹50) and 1 pen (₹30) | Bar shows 3 items and ₹130.00 on Home and category pages |
| Cart with 2 × ₹80 and 3 × ₹25 | 2 rows, 5 items, ₹235.00. Removing the ₹80 row leaves ₹75.00 |
| Clear cart, then Cancel or Clear | Cancel changes nothing, Clear shows the empty cart and hides the bar |
| Submit the account form blank, with a bad email, a short password or a mismatch | A message names the problem and nothing is sent |
| Switch between create account and sign in | Passwords and errors are cleared |
| Create an account, or sign in with the right password | Profile opens |
| Wrong password, or offline | Error on the form, no navigation |
| Tap Create account several times quickly | One request |
| Sign up on a project that requires email confirmation | Message about the confirmation link, profile stays closed |
| Tap Account as a guest | Create account form opens, no profile content appears |
| Open the profile when signed in | That account's name, email, initials and join date |
| Open the profile offline | "Your profile did not load" with a retry |
| Open the profile after the account was deleted | "Your session has ended", no old details |
| Restart the app while signed in | Still signed in, cart is empty |
| Sign out, then press Back or open `/profile` | Create account form, old details never appear, cart is empty |
| Sign out offline | "You are still signed in" |
| Sign in with a second account | Only that account's details |
| Start without `.env` | "Supabase is not configured", no crash |
| Open each category | Only its products from the database, two per row |
| Open Stationery or Study Gear (odd count) | Last card stays half width, count is correct |
| Add a product or change a price in Supabase, reopen the category | Change is visible without a code edit |
| Open Campus Merch | "Nothing here yet" |
| Open `/category/999` or `/category/abc` | "Category not found" |
| Go offline and open a category | "Products did not load" with a retry |
| Tap ADD, plus, minus, minus | 1, 2, 1, then ADD again |
| Add items, change category, come back | Counts are unchanged |

See [docs/auth.md](docs/auth.md) for sign-in and sessions.

See [docs/cart.md](docs/cart.md) for how the cart works and [the A15 results](docs/test-evidence/a15-regression.md) for what was tested.

## Known limits

- The cart is in memory only and resets when the app restarts.
- Product photos are hosted on Unsplash and placehold.co. If a host is down or an address changes, the card shows a plain grey box and the rest still works.
- When offline, the SDK retries for about 7 seconds before the error appears.

## Screenshots

Taken in Chrome at phone size, using a local Supabase.

| Home | Category | Odd count, small phone | Empty category | Unknown ID | Offline |
| --- | --- | --- | --- | --- | --- |
| ![Home](docs/screenshots/home.png) | ![Category](docs/screenshots/category.png) | ![Odd](docs/screenshots/category-odd-count.png) | ![Empty](docs/screenshots/category-empty.png) | ![Unknown](docs/screenshots/category-not-found.png) | ![Offline](docs/screenshots/category-offline.png) |

| Quantity controls | Cart summary | Cart | Empty cart |
| --- | --- | --- | --- |
| ![Controls](docs/screenshots/quantity-controls.png) | ![Summary](docs/screenshots/home-with-cart.png) | ![Cart](docs/screenshots/cart.png) | ![Empty cart](docs/screenshots/cart-empty.png) |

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
