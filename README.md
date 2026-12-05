# 3legant Storefront

A Vue storefront for browsing DummyJSON products, viewing product details, and managing a locally persisted shopping cart. The app also includes sign-in/sign-up screens and protected routes.

> This is a frontend project/demo. Cart checkout and order confirmation routes currently show placeholder content; no payment or order-submission flow is implemented.

## Requirements

- Node.js `^22.18.0` or `>=24.12.0`
- npm

## Getting started

```sh
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available scripts

| Command           | Description                                                       |
| ----------------- | ----------------------------------------------------------------- |
| `npm run dev`     | Start the Vite development server with hot reload.                |
| `npm run build`   | Create the production build in `dist/`.                           |
| `npm run preview` | Serve the production build locally after running `npm run build`. |
| `npm run format`  | Format files under `src/` with Prettier.                          |

There is currently no `lint` script in `package.json`.

## Application routes

| Route                   | Access               | Purpose                                                                          |
| ----------------------- | -------------------- | -------------------------------------------------------------------------------- |
| `/`                     | Redirects to `/shop` | Entry point.                                                                     |
| `/shop`                 | Sign-in required     | Browse, filter, and incrementally load products.                                 |
| `/products/:id`         | Sign-in required     | View a product and add it to the cart.                                           |
| `/cart`                 | Sign-in required     | Review cart items and adjust quantities.                                         |
| `/cart/checkout`        | Sign-in required     | Placeholder checkout-details step.                                               |
| `/cart/order-completed` | Sign-in required     | Placeholder order-completed step.                                                |
| `/signin`               | Guest-only           | Sign in; successful sign-in returns to the requested protected route when valid. |
| `/signup`               | Guest-only           | Submit a registration request to DummyJSON.                                      |

Guests visiting protected routes are redirected to sign-in with the requested path preserved. The router uses the persisted access-token presence as its client-side authentication signal; it does not validate token expiry by itself.

## Architecture

The app uses Vue 3 Composition API and Vue Router. `src/App.vue` is the root route outlet. Main storefront routes render inside `src/layouts/DefaultLayout.vue`, which provides the shared `Header`, nested `RouterView`, and `Footer`. Sign-in and sign-up are standalone pages outside that shell.

```text
src/
├── components/
│   ├── cart/             # Cart shell, tabs, item table, quantity, summary, coupon UI
│   ├── product/          # Product gallery, countdown, and detail tabs
│   ├── Header.vue
│   ├── Footer.vue
│   └── ShopPage.vue
├── composables/          # Reusable Composition API logic (product countdown)
├── layouts/              # Shared route layouts
├── router/
│   ├── index.js           # Main routes and authentication guard
│   └── cart/index.js      # Cart route definitions
├── services/             # Shared Axios client and API functions
├── stores/               # Pinia auth and cart state
└── views/                # Route-level pages, including cart views
```

### Main data flow

- **Products:** `ShopPage.vue` and `ProductDetailView.vue` request product data through the shared Axios client in `src/services/api.js`, configured for `https://dummyjson.com`.
- **Authentication:** `src/stores/auth.js` owns the user and tokens. Pinia persistence stores the auth state in `localStorage`; the API client adds a Bearer token when present. Automatic token refresh is not implemented.
- **Cart:** `src/stores/cart.store.js` owns cart items and the `totalItems`, `totalPrice`, and `isEmpty` computed values. Cart state is persisted in `localStorage`. Items are keyed by product id and selected color; store actions handle adding, updating, removing, and clearing items.
- **Cart navigation:** the Header links to `/cart` and reads the item count from the cart store. Cart routes are defined in `src/router/cart/index.js` and registered by the main router.

## Current limitations

- Product pricing semantics are not yet consistent across the Shop, Product Detail, and Cart. The project contract treats API `price` as the base price and calculates a discounted payable price, but Product Detail and the cart store currently use `product.price` directly. Do not treat cart totals as verified sale totals until this is reconciled.
- The checkout and order-completed pages are UI placeholders; there is no payment, order creation, or confirmation API flow.
- Coupon entry is presentational and does not apply a discount.
- Header navigation still has hard-coded active state and placeholder destinations such as `/product` and `/contact`.
- Product-detail wishlist/color interactions and question content include placeholders; the countdown uses a fixed client-side duration, not an API promotion expiry.
- DummyJSON registration is a demo request and does not provide production account persistence guarantees.

## Feature contracts

The contracts in [`docs/contracts/`](docs/contracts/) are the project’s feature-level architecture and behavior references. They document ownership, route and store boundaries, expected behavior, acceptance criteria, and known gaps:

- [App shell and route layout](docs/contracts/app-shell.md)
- [Authentication and protected routes](docs/contracts/auth.md)
- [Shop page](docs/contracts/shop-page.md)
- [Product detail](docs/contracts/product-detail.md)
- [Cart store](docs/contracts/cart-store.md)
- [Cart page and route steps](docs/contracts/cart-page.md)
- [Website header](docs/contracts/website-header.md)

When a contract and implementation differ, check the contract’s **Context** and known-gap notes; do not assume planned behavior is already implemented.

## Production build

```sh
npm run build
npm run preview
```
