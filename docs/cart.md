# Cart design

## State

The whole cart is one array in `CartProvider`, mounted once above the root Stack. It has to sit above the routes: a provider inside a category page would be thrown away on Back.

```ts
type CartItem = { product: Product; count: number };
```

`product.quantity` is the pack size printed on the card, such as `12 pcs`. `count` is how many of those packs the shopper wants. Two packs of `12 pcs` pencils have `count: 2`.

## Actions

| Function | Effect |
| --- | --- |
| `addToCart(product)` | Adds a row with count 1, or raises the count of the existing row |
| `decrementQuantity(id)` | Lowers the count by 1 and removes the row at zero. Unknown ids change nothing |
| `removeFromCart(id)` | Removes one row |
| `clearCart()` | Empties the cart |
| `refreshCartProducts(products)` | Copies the latest name, price and image into matching rows |
| `getProductCount(id)` | Returns the count, or 0 |

Rows are matched by product id, so two products with the same name stay separate. The updates are plain functions in `src/utils/cart.ts` that return new arrays. The provider calls them through `setCartItems((items) => ...)`, which always sees the latest cart, so fast taps are not lost.

## Totals

`totalItems` and `totalAmount` are calculated from the array on every render. Storing them in their own `useState` would create a second copy that could fall out of step with the rows. Amounts are added in paise to avoid decimal errors.

## Lifetime

The cart is kept in memory only. Closing or reloading the app empties it. Cart actions never write to the database.

## Bug fixed in assignment 15

**Problem:** add a Coffee Mug at ₹199, change its price to ₹219 in Supabase, reopen Bottles & Mugs. The card showed ₹219.00 but the cart still charged ₹199.00.

**Cause:** the cart keeps the product object from the moment it was added.

**Fix:** when a category loads, `refreshCartProducts` updates matching cart rows. Two unit tests in `tests/cart.test.mjs` cover it.

**Still open:** a row is refreshed only when its category is loaded again. A product that is withdrawn from sale stays in the cart until the shopper removes it.
