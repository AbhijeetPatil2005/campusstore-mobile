# Assignment 20 test matrix

**Setup:** Chrome at 390 × 844, local Supabase, throwaway accounts at example.com. Network failures and slow responses were produced by blocking or delaying requests in the browser. Type check and lint are clean, and all 22 unit tests pass.

**Not covered here:** a physical phone or emulator, and a hosted Supabase project.

| Area | Case | Observed | Result |
| --- | --- | --- | --- |
| Setup | No `.env` | "Supabase is not configured" on Home, no crash | Pass |
| Catalogue | All 6 categories compared with the database | Same products and counts | Pass |
| Catalogue | New product and new price added in the database | Visible when the category is reopened | Pass |
| Catalogue | Offline | "Could not reach the store" with a working retry | Pass |
| Catalogue | `/category/999`, `/category/abc`, a number too large for an id | "Category not found" | Pass |
| Permissions | Guest and signed-in reads | 200 | Pass |
| Permissions | Guest insert, update, delete | 401, product unchanged | Pass |
| Permissions | Signed-in insert, update, delete | 403, product unchanged | Pass |
| Cart | Totals on card, bar, Home and cart screen | All agree | Pass |
| Cart | Guest adds an item, then creates an account | Item is still in the cart | Pass |
| Form | Blank, bad email, short or mismatched password | Blocked with a message | Pass |
| Form | Four fast taps on Create account | One request sent | Pass |
| Auth | Wrong password | "The email or password is not correct", stays on the form | Pass |
| Auth | Offline sign-up | Error, stays on the form | Pass |
| Auth | Sign-up answered with a user and no session (simulated response) | Confirmation message, profile stays closed | Pass |
| Profile | Guest taps Account | Create account form, no profile content | Pass |
| Profile | Account deleted on the server while signed in | "Your session has ended", no details shown | Pass |
| Profile | Offline | Retry shown, no details shown | Pass |
| Session | Page restarted while signed in | Still signed in, cart empty | Pass |
| Session | Sign out offline | "You are still signed in", stays on the profile | Pass |
| Session | Sign out, then Back, then `/profile` directly | Old details never appear, cart empty | Pass |
| Session | Second account signs in after the first signs out | Only the second account's details | Pass |
| Build | Android bundle with `npx expo export` | Builds | Pass |

API status codes are in [a20-roles.txt](a20-roles.txt).

## Improvement made in this milestone

ESLint flagged an unneeded dependency that the profile page used to force a retry. The check is now one function that the page and the Try again button both call. A counter discards the answer of any older check, so a slow response cannot replace a newer one. The profile and session cases above were run again after the change.
