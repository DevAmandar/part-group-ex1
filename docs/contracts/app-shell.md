# App Shell Contract

## Context

- `src/App.vue` renders the matched route through the root `RouterView`.
- `DefaultLayout.vue` owns the shared `Header` / `Footer` shell for shop and product-detail pages; page views render in its nested `RouterView`.
- Sign-in and sign-up render as standalone pages; a separate `AuthLayout` is intentionally outside the current scope.
- Route access rules are defined by `src/router/index.js`; authentication behavior is detailed in `auth.md`.
- Product cards link to the named `product-detail` route with the product id; this route is protected by the auth guard.
- Cart routes are defined in `src/router/cart/index.js`, registered in `src/router/index.js`, and use `DefaultLayout` like shop and product-detail pages.

| Path                    | Route name             | Layout          | Access                                             |
| ----------------------- | ---------------------- | --------------- | -------------------------------------------------- |
| `/`                     | —                      | —               | Redirects to `/shop`, then the auth guard applies. |
| `/signin`               | `sign-in`              | None            | `guestOnly`                                        |
| `/signup`               | `sign-up`              | None            | `guestOnly`                                        |
| `/shop`                 | `shop`                 | `DefaultLayout` | `requiresAuth`                                     |
| `/products/:id`         | `product-detail`       | `DefaultLayout` | `requiresAuth`                                     |
| `/cart`                 | `cart`                 | `DefaultLayout` | `requiresAuth`                                     |
| `/cart/checkout`        | `cart-checkout`        | `DefaultLayout` | `requiresAuth`                                     |
| `/cart/order-completed` | `cart-order-completed` | `DefaultLayout` | `requiresAuth`                                     |

## Task

- Register the shop and product-detail pages under `DefaultLayout`.
- Route `/` to `/shop`.
- Keep auth pages outside the default site shell.

## Must / Must-Not

### Must

- Keep `App.vue` as the root route outlet; do not duplicate site-wide chrome there.
- Render `Header` and `Footer` once through `DefaultLayout` for `/shop` and `/products/:id`.
- Preserve the route names `sign-in`, `sign-up`, `shop`, and `product-detail`.
- Keep route access policy in router metadata/guards, not in layout components.
- Register the shell-wrapped routes exported by `src/router/cart/index.js` without moving their definitions into the root router.

### Must-Not

- Do not add `Header` or `Footer` separately to individual page views.
- Do not put page-specific fetching or business logic in `DefaultLayout`.

## Inputs

| File                              | TL;DR                                                                  |
| --------------------------------- | ---------------------------------------------------------------------- |
| `src/App.vue`                     | Root outlet for the active route.                                      |
| `src/layouts/DefaultLayout.vue`   | Shared Header, page outlet, and Footer for main pages.                 |
| `src/router/index.js`             | Route definitions, layout nesting, root redirect, and access metadata. |
| `src/components/Header.vue`       | Shared site header.                                                    |
| `src/components/Footer.vue`       | Shared site footer.                                                    |
| `src/views/SignIn.vue`            | Sign-in page; handles post-login redirect.                             |
| `src/views/SignUp.vue`            | Sign-up page.                                                          |
| `src/views/ProductDetailView.vue` | Product detail page.                                                   |
| `src/components/ShopPage.vue`     | Shop page rendered at `/shop`.                                         |

## Acceptance Criteria

- `/` resolves to `/shop`; the auth guard then allows authenticated users through and sends guests to sign-in.
- `/shop` renders `ShopPage` between the shared Header and Footer.
- `/products/:id` renders `ProductDetailView` between the shared Header and Footer.
- `/cart`, `/cart/checkout`, and `/cart/order-completed` render their cart views between the shared Header and Footer.
- A guest visiting any cart route is redirected to sign-in with that route's full path in `redirect`, then returned there after login.
- Activating a Shop product card navigates to `/products/<id>`; guests are redirected to sign-in and returned to that product after login.
- `/signin` and `/signup` render without `DefaultLayout`.
- `npm run build` completes successfully.

## Output File List

- `src/layouts/DefaultLayout.vue` — shared shell for shop and product-detail routes.
- `src/router/index.js` — route definitions and layout nesting.
- `src/router/cart/index.js` — authenticated cart route definitions wrapped in `DefaultLayout`.
- `docs/contracts/app-shell.md` — this contract.

## Anti-Patterns

- Rendering a second Header/Footer from a child page.
- Adding page data fetching to the layout.
- Treating the root `RouterView` in `App.vue` as the child outlet for nested pages; nested content belongs in `DefaultLayout`'s `RouterView`.
- Adding a separate auth layout without a new product requirement.
