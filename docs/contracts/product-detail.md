# Product Detail Contract

## Context

- The route is `/products/:id`, named `product-detail`, and is nested under `DefaultLayout`.
- The route requires authentication; guests are sent to sign-in and returned to the requested product after successful login. See `auth.md` for the guard contract.
- Product data is loaded from DummyJSON through the shared Axios instance in `src/services/api.js`.
- Project pricing decision (not a DummyJSON API guarantee): treat `price` as the original/base price and `discountPercentage` as the discount percentage. The intended current/sale price is `price * (1 - discountPercentage / 100)`.
- **Known implementation gap:** `ProductDetailView.vue` currently displays `product.price` as the current price and derives a higher original price by dividing by the discount factor. `cart.store.js` also stores `product.price` as the cart unit price. Do not treat this current behavior as the product-price contract; reconcile implementation before relying on sale pricing in checkout/cart totals.
- The cart store contract is in `cart-store.md`.

## Task

- Load a product using the route id and render its product detail view.
- Render product gallery, product information and purchase controls, countdown, specifications, and detail tabs.
- Add the selected product, quantity, and color to the shared cart store.

## Must / Must-Not

### Must

- Read the product id from `route.params.id`; do not hard-code an id.
- Load data through `src/services/api.js`, not a second Axios client or direct `fetch`.
- Keep loading and request-error states visible.
- Use `ProductGallery`, `ProductCountdown`, and `ProductTabs` for their respective UI areas.
- Use the cart store for cart mutations; the view passes product, quantity, and selected color to `addItem`.
- Keep the price semantics consistent with Context and `cart-store.md` when the known pricing gap is resolved.

### Must-Not

- Do not calculate a higher pre-discount price using `price / (1 - discountPercentage / 100)` when the project pricing contract treats `price` as the original/base price.
- Do not duplicate cart state or cart mutation logic in the view.
- Do not claim wishlist, color-collapse, or question-submission behavior is implemented; the current handlers/content are placeholders.
- Do not treat the displayed countdown duration as an API-backed promotion expiry; its duration is currently a fixed client-side constant.

## Inputs

| File                                          | TL;DR                                                                   |
| --------------------------------------------- | ----------------------------------------------------------------------- |
| `src/views/ProductDetailView.vue`             | Fetches product by route id; renders product data and calls cart store. |
| `src/components/product/ProductGallery.vue`   | Main image, thumbnail selection, previous/next controls, and badges.    |
| `src/components/product/ProductCountdown.vue` | Renders countdown values from the countdown composable.                 |
| `src/composables/product/useCountdown.js`     | Client-side countdown timer logic and cleanup.                          |
| `src/components/product/ProductTabs.vue`      | Additional info, static questions placeholder, and API review list.     |
| `src/stores/cart.store.js`                    | Persists cart items and calculates cart totals.                         |
| `src/services/api.js`                         | Shared API client for `/products/:id`.                                  |
| `src/router/index.js`                         | Authenticated product-detail route under `DefaultLayout`.               |

## Acceptance Criteria

- `/products/:id` loads the product matching the route id and is inaccessible to guests until sign-in.
- After a guest signs in, the originally requested product detail URL is restored.
- The page exposes loading and API error states.
- Gallery controls change the main image; discount and new badges follow the current component conditions.
- Product information, measurements, specifications, countdown, and tabs render from their documented data or explicit placeholder behavior.
- Add to Cart sends the product, selected quantity, and selected color to the cart store.
- Current/sale and original prices follow the agreed project pricing semantics once the known implementation gap is resolved.
- The production build succeeds.

## Output File List

- `src/views/ProductDetailView.vue` — product detail route view and cart integration.
- `src/components/product/ProductGallery.vue` — product image gallery.
- `src/components/product/ProductCountdown.vue` — countdown display.
- `src/components/product/ProductTabs.vue` — product information and review tabs.
- `src/composables/product/useCountdown.js` — countdown timer logic.
- `docs/contracts/product-detail.md` — this contract.

## Anti-Patterns

- Hard-coding product ids instead of reading `route.params.id`.
- Duplicating HTTP clients or bypassing the shared API service.
- Assuming `price` is the sale price or inventing a different price interpretation than the project contracts `shop-page.md` and `cart-store.md`.
- Describing static placeholders as functional backend features.
- Keeping the cart total price semantics different from the price shown as payable on the product page.
