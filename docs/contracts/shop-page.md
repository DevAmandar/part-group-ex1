# Shop Page Contract

## Context

- The Shop Page displays products from the existing DummyJSON products API.
- `src/services/api.js` provides the Axios instance with `https://dummyjson.com` as its base URL.
- Product rating and discount values come from the API. Under this project's pricing contract, `price` is the original/base price and the sale price is `price * (1 - discountPercentage / 100)`.
- The Product Detail and Cart contracts document a known implementation gap for this pricing rule; this contract defines the intended Shop behavior.
- Products are loaded in pages of nine; the "Show more" button appends the next page instead of replacing the list.
- Each product detail route is `/products/:id` (route name `product-detail`) and requires authentication.

## Task

Build the Shop Page with a hero section, category and price filters, product layout controls, and product cards populated from the API. Product cards show the thumbnail, title, discount percentage when available, rating, review count, discounted price, and original price when discounted. Each complete card links to that product's detail route using its API id. Products load nine at a time; a "Show more" button appends the next page until the API list is exhausted. The page also provides loading, error/retry, and empty-result states.

## Must / Must-Not

### Must

- Load products through the shared API service, not a separate `fetch` or direct Axios instance.
- Derive category options from the loaded product data and filter products by selected category and price range.
- Display ratings and discounts from API data; do not substitute hard-coded product values.
- Keep loading, error, and empty-result feedback visible as appropriate.
- Request nine products per page from the API using `limit` and the current offset through `skip`, and append the response to the existing list.
- Hide "Show more" when the loaded product count reaches the API's total, and disable it while a page is loading.
- Make each product card a semantic link to the named `product-detail` route with `product.id` as the `id` param.
- Preserve the product card's grid/list presentation and its content while making the entire card navigable.

### Must-Not

- Do not treat `price` as already discounted; under this project's pricing contract it is the original/base price.
- Do not show a sale badge or strike-through price for products without a discount.
- Do not add mock product records to the live product list.
- Do not replace already loaded products with the next page when "Show more" is activated.
- Do not implement numeric pagination; the intended pattern is incremental loading.

## Inputs

| File                              | TL;DR                                                                                         |
| --------------------------------- | --------------------------------------------------------------------------------------------- |
| `src/services/api.js`             | Shared Axios instance targeting DummyJSON.                                                    |
| `src/components/ShopPage.vue`     | Fetches and filters products; renders page controls and product cards.                        |
| `src/router/index.js`             | Defines the authenticated `product-detail` route and redirects guests through the auth guard. |
| `src/views/ProductDetailView.vue` | Loads and displays product details based on `route.params.id`.                                |

## Acceptance Criteria

- On mount, the page requests `GET /products` through the shared API service.
- Successful responses render product cards from `data.products`.
- The initial request asks for at most nine products; each activation of "Show more" fetches and appends the next nine.
- When fewer than nine products remain, the final request returns the remainder, and when the total is reached the "Show more" button disappears.
- Each applicable card displays a discount badge, computed sale price, and original price; each card displays the API rating and number of reviews.
- Category and price selections update the visible products; changing layout controls changes the product presentation.
- Activating any part of a product card navigates to `/products/<that-product-id>`.
- A guest following a product card is sent through sign-in and returned to the same product detail URL after successful login.
- Loading, request failure with retry, and no matching products each have a user-visible state.
- The project production build completes successfully.

## Output File List

- `src/components/ShopPage.vue` — Shop Page UI, API loading/filtering, and product card rendering.
- `docs/contracts/shop-page.md` — feature contract.

## Anti-Patterns

- Hard-coding ratings, discounts, or product content instead of using API response fields.
- Calculating the discounted price by adding the discount percentage to the original price.
- Calling the endpoint from the component with a second HTTP client instead of the configured service.
- Leaving failed or empty requests indistinguishable from a page that is still loading.
- Fetching every product at once or resetting the list on "Show more".
- Using a clickable generic container or a hard-coded product URL instead of a semantic router link with the current product id.
