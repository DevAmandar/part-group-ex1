# Website Header Contract

## Context

- The site header uses the existing Tailwind design tokens for neutral colors and typography.
- The desktop header presents the brand, primary navigation, and utility icons in one horizontal row.
- On mobile, the navigation is collapsed behind a hamburger control; search and account controls are hidden while the cart remains visible.
- The cart control is a `RouterLink` to the named `cart` route (`/cart`) and derives its accessible item count from `useCartStore().totalItems`.
- The cart image's built-in count badge is cropped out; a separate reactive badge displays `totalItems` (capped visually at `99+`) while the accessible label keeps the exact count.
- Known limitation: the current implementation uses hard-coded navigation state and plain anchors. Some destinations (`/product`, `/contact`) are not registered routes, and the active Shop state does not follow the current route. Navigation routing is tracked as follow-up work.

## Task

Create a semantic, responsive website header with a brand link, primary navigation, utility actions, and an accessible mobile menu toggle.

## Must / Must-Not

### Must

- Use a `<header>` landmark and a labeled `<nav>` for primary navigation.
- Keep the logo, navigation, and utility actions aligned in one row on desktop.
- Use `neutral-07` for the active navigation item and `neutral-04` for inactive items; use the small body typography token.
- On mobile, show the hamburger beside the logo and the cart on the opposite side; hide search and account icons.
- Keep navigation links hidden while the mobile menu is closed and reveal them when the menu is opened.
- Keep the hamburger state accessible with `aria-expanded`, `aria-controls`, and a meaningful accessible label.
- Link the cart control to `/cart` without a full-page reload and keep its accessible count synchronized with the cart store.
- Display the live item count in a badge independent of the static cart image.
- Keep desktop navigation visible regardless of the mobile menu state.

### Must-Not

- Do not use non-semantic generic containers in place of the header or navigation landmarks.
- Do not show the search or account actions in the mobile layout.
- Do not hide desktop navigation based on the mobile menu toggle.
- Do not add another icon dependency or duplicate available project icon assets.

## Inputs

| File                               | TL;DR                                                                    |
| ---------------------------------- | ------------------------------------------------------------------------ |
| `src/components/Header.vue`        | Header markup, navigation data, responsive behavior, and icon rendering. |
| `src/assets/main.css`              | Tailwind setup and project color/typography design tokens.               |
| `src/assets/icons/search 02.svg`   | Search action icon.                                                      |
| `src/assets/icons/user-circle.svg` | Account action icon.                                                     |
| `src/assets/icons/Cart Button.svg` | Cart icon with its item-count badge.                                     |

## Acceptance Criteria

- The header contains semantic header and navigation landmarks.
- At desktop widths, the brand, navigation links, search, account, and cart appear in a single horizontally aligned row.
- The active Shop link uses `neutral-07`; inactive links use `neutral-04` and change to `neutral-07` on hover.
- At mobile widths, the hamburger appears beside the logo, the cart remains visible, and search and account controls are hidden.
- The mobile navigation is initially collapsed; activating the hamburger reveals the links and updates `aria-expanded`; activating it again collapses them.
- At desktop widths, all navigation links remain visible whether or not the mobile toggle state is set.
- The cart link points to `/cart` and its accessible label reports the current total item count.

## Output File List

- `src/components/Header.vue` — responsive semantic website header and mobile navigation behavior.
- `docs/contracts/website-header.md` — contract for the website header feature.

## Anti-Patterns

- Copying a visual skeleton without semantic landmarks or accessible controls.
- Using a clickable `<div>` or `<span>` for the hamburger instead of a button.
- Relying on visual state alone without updating `aria-expanded`.
- Applying mobile-only visibility rules to desktop navigation or utility icons.
- Hard-coding unrelated styling instead of using the established design tokens.
- Handling cart navigation with a plain button that does not navigate, or hard-coding the cart item count.
