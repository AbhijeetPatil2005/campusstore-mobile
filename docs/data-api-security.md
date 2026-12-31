# Data API security

Three separate settings decide what a request can do.

| Layer | Question it answers | CampusStore setting |
| --- | --- | --- |
| Table exposure | Can the API reach this table at all? | `category` and `products` in the `public` schema |
| Grants | Which operations may a role run? | `SELECT` only, for `anon` and `authenticated` |
| Row policies (RLS) | Which rows may that operation see? | All categories, and products where `is_available` is true |

A request must pass all three. A guest `PATCH` fails at the grant, before any row policy is checked. A disabled product passes the grant but is filtered out by the row policy, so the response is an empty list and not an error.

## Keys

The app uses the project URL and the **publishable key**. That key is visible to anyone who unpacks the app, which is fine because it only gives a request the `anon` role. The grants and policies above are the real protection.

The database password and the secret (service-role) key never go in the app, the Postman collection or this repository. The secret key bypasses RLS, so leaking it would let anyone change prices or delete the catalogue.

## Run the checks

1. Run `database/permissions.sql` in the SQL Editor. Its last two queries print the actual privileges and policies.
2. Import `postman/campusstore.postman_collection.json`, set `projectUrl` and `publishableKey` in its variables, and run the requests in order.

The SQL Editor runs as a privileged role, so a query that works there does not prove a guest can read the table. The Postman requests do.
