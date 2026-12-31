# Accounts and sessions

## Flow

```text
Home → Account → profile
                   │ no session
                   ▼
                 signup ── create account or sign in ──► profile
                   ▲                                       │
                   └──────────── sign out ◄────────────────┘
```

Browsing and the cart work without an account.

## How the profile is protected

1. `getSession()` reads the session stored on the device. No session means the guest is sent to `/signup`.
2. `getUser()` asks the server who that session belongs to. Only this answer is shown.
3. If the server refuses the session, it is removed from the device and the page says it has ended. If the server cannot be reached, the page offers a retry. Neither state shows any profile details.

The check runs every time the profile is opened, including after Back and from a direct link.

A **user** is an account. A **session** is proof that someone signed in to it. Sign-up on a project that requires email confirmation returns a user with no session, so the app shows a message and keeps the profile closed.

This check in the app is for convenience. Data is protected by the grants and row policies in the database. The name comes from user metadata, which a user can edit, so it is used for display and never for permissions.

## What is kept, and where

| | Session | Cart |
| --- | --- | --- |
| Stored in | AsyncStorage on phones, localStorage on web, managed by the Supabase SDK | Memory |
| After a restart | Still signed in | Empty |
| After sign-out | Removed | Emptied |

A guest who signs in keeps their cart. When a user signs out, or a different account signs in, the cart is emptied. `CartProvider` listens for that change, so it also covers sessions that end by themselves.

On phones, tokens are refreshed only while the app is in the foreground (`src/hooks/use-token-refresh.ts`).

Sign-out needs a connection. If it fails, the app says the user is still signed in.

## Not production ready

AsyncStorage is not encrypted. That is acceptable for this course project, but a real store should keep tokens in secure device storage. Email confirmation should also be on, with password reset available.
