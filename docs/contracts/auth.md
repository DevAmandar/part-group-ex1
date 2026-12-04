# Authentication Contract

## Context

- Authentication state is held in the Pinia setup store `src/stores/auth.js` and persisted with `pinia-plugin-persistedstate` (`persist: true`, localStorage in this setup).
- `isAuthenticated` currently means that an access token exists; it does not validate expiry with the API.
- `logout()` clears the user and both tokens from the store. A refresh-token service exists, but automatic token refresh is not implemented.
- The shared Axios instance adds the access token as `Authorization: Bearer ...` when present.
- Shop, product-detail, and cart routes (`/cart`, `/cart/checkout`, `/cart/order-completed`) require authentication. Sign-in and sign-up are guest-only.
- The project intentionally keeps token persistence in localStorage; switching to an HttpOnly-cookie session is out of scope.
- The route/layout/access matrix is documented in `app-shell.md`.

## Task

- Protect authenticated routes with router metadata and a global navigation guard.
- Redirect unauthenticated users to sign-in while preserving their requested internal URL.
- After sign-in, return to that URL, or fall back to the shop page.
- Redirect authenticated users away from sign-in/sign-up to the shop page.

## Must / Must-Not

### Must

- Set `meta.requiresAuth` on each authenticated route and `meta.guestOnly` on sign-in/sign-up.
- Use `useAuthStore().isAuthenticated` as the client-side route access signal.
- For unauthenticated protected-route navigation, redirect to `sign-in` with `query.redirect = to.fullPath`.
- After successful sign-in, accept only a same-app path beginning with one `/`; reject values beginning with `//` and fall back to `shop`.
- Keep token reads/writes in the auth store and API service, not in page components via direct localStorage access.
- Keep Pinia installed before router navigation starts (`src/main.js` installs Pinia before the router).

### Must-Not

- Do not mark sign-in or sign-up as `requiresAuth`; this would prevent users from authenticating.
- Do not treat route metadata as enforcement without a guard that checks it.
- Do not allow an external URL in `query.redirect` (open redirect).
- Do not claim the guard verifies token validity; it checks only the persisted token's presence.
- Do not move token storage to cookies or change the persistence strategy without an explicit decision.

## Inputs

| File                       | TL;DR                                                                         |
| -------------------------- | ----------------------------------------------------------------------------- |
| `src/stores/auth.js`       | Pinia auth state, token persistence, login/logout, and `isAuthenticated`.     |
| `src/services/api.js`      | Login/current-user requests and Bearer-token request interceptor.             |
| `src/router/index.js`      | `requiresAuth` / `guestOnly` metadata and global guard.                       |
| `src/router/cart/index.js` | Cart route definitions, `DefaultLayout` nesting, and `requiresAuth` metadata. |
| `src/views/SignIn.vue`     | Login flow, store update, and safe post-login redirect.                       |
| `src/views/SignUp.vue`     | Guest-only registration route and navigation back to sign-in.                 |
| `src/main.js`              | Installs persisted-state plugin, Pinia, then router.                          |

## Acceptance Criteria

- A guest visiting `/shop` is redirected to `/signin` with the original path in `redirect`.
- A guest visiting `/products/1` is redirected to sign-in and, after successful login, returns to `/products/1`.
- A guest visiting `/cart` is redirected to sign-in with `redirect=/cart` and, after successful login, returns to `/cart`.
- Successful login without a valid internal redirect navigates to `/shop`.
- A redirect value such as `//example.com` is rejected and navigates to `/shop`.
- An authenticated user visiting `/signin` or `/signup` is redirected to `/shop`.
- Refreshing while authenticated retains route access through the persisted auth store.
- `npm run build` completes successfully.

## Output File List

- `src/router/index.js` — route access metadata and navigation guard.
- `src/views/SignIn.vue` — post-login redirect handling.
- `docs/contracts/auth.md` — this contract.

## Anti-Patterns

- Checking only whether `localStorage` has a key in the router instead of using the auth store.
- Forgetting to preserve `to.fullPath` and always sending users to the shop after login.
- Redirecting authenticated users from guest-only routes to sign-in again.
- Trusting arbitrary redirect query values.
- Assuming localStorage persistence proves the JWT is valid or unexpired.
