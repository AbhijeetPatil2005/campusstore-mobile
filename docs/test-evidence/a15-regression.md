# Assignment 15 regression results

Run in Chrome at 390 × 844 with a local Supabase. `npx tsc --noEmit` reported no errors and all 12 unit tests passed.

| Case | Observed | Result |
| --- | --- | --- |
| 2 notebooks and 1 pen from Stationery, 1 bananas from Snacks | Category bar, Home bar, product card and cart screen all agree: 4 items, ₹175.00 | Pass |
| Remove Bananas in the cart, go back | Cart and Home both show 3 items, ₹130.00 | Pass |
| Clear the cart | Empty message, no bar on Home | Pass |
| Add again after clearing | 1 item, ₹45.00 | Pass |
| Cancel the clear dialog | Cart unchanged | Pass |
| Five fast taps on plus after ADD | Count is 6 | Pass |
| Double tap a category or View Cart | One page opens | Pass |
| Stationery (5) and Study Gear (3) | All cards 173 px wide, correct counts | Pass |
| Scroll Stationery to the end with the bar visible | Last ADD button is fully above the bar | Pass |
| Stepper on a 320 px wide phone | Fits inside the card | Pass |
| Campus Merch, no products | "Nothing here yet" | Pass |
| `/category/999` and `/category/abc` | "Category not found" | Pass |
| Category opened offline | "Products did not load", retry works | Pass |
| Slow response from a category that was closed | Ignored, the new category stays on screen | Pass |
| Price changed in the database while in the cart | Failed at first (₹219.00 on the card, ₹199.00 in the cart), passes after the fix in [cart.md](../cart.md) | Fixed |
| Reload the app | Cart is empty | Pass |
| Product rows before and after all cart actions | Identical checksum | Pass |
