# Product Listing Page

A responsive product listing page (PLP) built with **Next.js 16 (App Router)**, **React 19** and **TypeScript**, using product data from the [Fake Store API](https://fakestoreapi.com/).

Features:

- **Product cards** with image, title, price, customer rating and an "Add to cart" button. The button does nothing yet; cart features are out of scope.
- **Category filter chips.** You can select several categories at once (products matching any of them show). The selection is stored in the URL (`?category=electronics&category=jewelery`), so filtered views can be shared and survive a refresh.
- **Infinite scroll** that loads whole rows at a time. It shows a loading state, then a clear end-of-results message with a "Back to top" button.
- **Configurable full-width components** (section headers and promo banners) placed between product **rows**, not after a fixed number of products. They stay on row boundaries as the number of columns changes with screen width.
- A **responsive grid** with 1 to 5 columns, set in one config file.

---

## Local setup

### Prerequisites

- **Node.js 20.9 or newer** (required by Next.js 16). Developed on Node 24.
- **npm** (comes with Node)
- Internet access: product data and images are loaded from `fakestoreapi.com`.

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Other scripts

| Command         | What it does                                        |
| --------------- | --------------------------------------------------- |
| `npm run dev`   | Development server with hot reload (Turbopack)      |
| `npm run build` | Production build (also runs the TypeScript checks)  |
| `npm start`     | Serves the production build (run `build` first)     |
| `npm run lint`  | ESLint                                              |

No environment variables are needed.

---

## Configuration

All the behaviour you'd want to adjust lives in `src/config/`:

| File            | Controls                                                                                         |
| --------------- | ------------------------------------------------------------------------------------------------ |
| `grid.ts`       | Columns per breakpoint (1 / 2 / 3 / 4 / 5 at 0 / 480 / 768 / 1024 / 1280px). Generates the grid CSS, image `sizes`, and the column count used to place banners. |
| `listing.ts`    | Rows per infinite-scroll batch, fake loading delay, how early the next batch loads.               |
| `fullWidth.ts`  | Full-width section headers and promo banners (see below).                                        |
| `catalog.ts`    | Pads chosen categories up to a target count so infinite scroll has enough products to show.      |
| `categories.ts` | Display labels for categories (e.g. the API's `jewelery` is shown as "Jewelry").                 |

### Full-width components

Each entry in `FULL_WIDTH_COMPONENTS` accepts:

| Field                  | Required | Description                                                                                              |
| ---------------------- | -------- | -------------------------------------------------------------------------------------------------------- |
| `id`                   | yes      | Unique, stable id.                                                                                        |
| `variant`              | yes      | `"sectionHeader"` or `"promoBanner"`. Each variant has its own stylesheet.                                 |
| `afterRows`            | yes      | Number of complete **product** rows above it (other banners don't count). `0` = top of the list.          |
| `title`                | yes      | Heading text.                                                                                             |
| `secondaryText`        | no       | Supporting text.                                                                                          |
| `tertiaryText`         | no       | Small print (e.g. terms).                                                                                 |
| `href`                 | no       | Makes the whole component a link.                                                                         |
| `ctaLabel`             | no       | Button-style label, shown when `href` is set.                                                             |
| `enabled`              | no       | `false` hides it without deleting it. Default `true`.                                                     |
| `showAtEndIfUnreached` | no       | If the filtered list never reaches `afterRows`, show it after the last product. Default `false` (hidden). |

**Example:** `afterRows: 2` renders after 10 products on desktop (5 per row) and after 2 on mobile (1 per row).

**Placement rules** (`src/lib/fullWidthPlacement.ts`):

- A component only renders once the row above it is completely rendered, so it never splits a row.
- The exceptions are the top of the list (`afterRows: 0`) and the end of the list, where the last row may be partial. A component that falls there appears after the last product, once everything has loaded.

---

## Project structure

```
src/
  app/            page.tsx (server: fetches the catalog), layout, global styles
  components/     ProductCard, StarRating, FilterChip, FilterBar, ProductGrid,
                  InfiniteProductList, ListEndIndicator, FullWidthBanner, ProductListing
  config/         the configuration files above
  hooks/          useInfiniteScroll, useColumns
  lib/            API client, catalog padding, filtering, banner placement, formatting
  types/          Product and full-width component types
```

**Data flow:**

1. The server fetches all products once and caches the result for an hour (`"use cache"` plus `cacheLife("hours")`).
2. The server pads the catalog as set in `config/catalog.ts` and renders the page.
3. In the browser, the page filters products, loads more as you scroll, and places banners for the current column count.

---

## AI tools used

This project was built with **[Claude Code](https://claude.com/claude-code)**, Anthropic's coding assistant, running the **Claude Opus 5.5** model.

The project was built step by step, with the developer setting the requirements and reviewing each step. Claude Code was used to:

- scaffold the project with `create-next-app` and read the Next.js 16 docs bundled in `node_modules`, since this version differs from older Next.js releases
- propose and implement the architecture, components, hooks and config schema, including the full-width component fields and the `afterRows` meaning
- check each step with `tsc`, ESLint and production builds, inspect the server-rendered HTML, and run the banner placement logic against edge cases
- write this README

All code should be reviewed like any other contribution before shipping.

---

## Known limitations

### Data

- **The Fake Store API has only 20 products and no real pagination**; it supports `?limit` but no offset. The full catalog is fetched once, and filtering and infinite scroll happen in the browser. A real catalog would need server-side pagination and filtering.
- **The catalog is padded with clones.** Men's Clothing and Jewelry are filled up to 24 products each (60 in total) by repeating their 4 real products. Clones are identical to the originals apart from their id.
- **The loading delay is fake.** A 600ms delay (`loadDelayMs` in `config/listing.ts`) is there only so the loading state is visible. Set it to `0` to turn it off.
- **Product data is cached for 1 hour**, so API changes take up to an hour to appear.
- **No error handling if the API is down.** There's no custom error page or retry, so the page fails to render.
- **Category values in the URL use the API's spelling,** e.g. `jewelery`.

### Server rendering

- **The page is prerendered without knowing the URL or screen width.**
  - **Shared filtered links:** the first HTML lists every product, and the filter applies once the page loads in the browser.
  - **Banner positions:** the server assumes 5 columns (`SERVER_COLUMNS`). On narrower screens, banners can shift once after the page loads. The grid layout itself is pure CSS and is correct from the start.

### Features

- **"Add to cart" does nothing,** as planned.
- **Banner links are placeholders** (`#shopper-club`, `#free-shipping`).
- **The only filter is category.** There's no sort, price range, rating filter or search.
- **Full-width components can't target filters.** They can't be limited to certain categories yet; a `categories` field would be a natural addition.
- **The config isn't checked when the app starts.** Duplicate ids or bad values aren't reported; a negative or fractional `afterRows` is rounded down to a whole number of 0 or more.

### Quality

- **No automated tests yet.** The banner placement logic and the catalog padding are plain functions and would be easy to unit test.
- **Limited browser testing.** Verification so far has been type checks, lint, production builds and inspecting the server-rendered HTML. The page has not been systematically tested across browsers and devices, or with screen readers.
- **Changing filters rebuilds the list.** The whole product list is remounted to reset the scroll batches, which is fine for this catalog size.
