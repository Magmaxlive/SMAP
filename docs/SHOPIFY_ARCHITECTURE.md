# SMAP × Shopify — Headless Commerce Architecture

Brief for implementing Shopify in this repo (`smap_website`). It is modelled on a working
headless Shopify build (the "reference build", a Next.js JS site), adapted for SMAP:
**TypeScript, Next 16.5, cardboard furniture, and one product option: `Color`.**

> Before writing code, read the relevant guides in `node_modules/next/dist/docs/` (see AGENTS.md).
> Next 16 caching APIs (`'use cache'`, `cacheTag`, `revalidateTag`, `revalidatePath`) may differ
> from what you remember. Verify each one against those docs before using it.

---

## 1. What we are building

- Shopify is the **back office only**: products, colors, prices, inventory, orders and checkout.
- The Next.js site is the **storefront**: listing, product pages, collections, search and cart.
- **Checkout is Shopify's hosted checkout**: the cart sends the customer to `cart.checkoutUrl`.
  No payment code lives in this repo.
- Shopify webhooks trigger cache revalidation, so edits in Shopify admin show up on the site.

```
 Shopify Admin (owner edits products)
        │ webhooks (HMAC-signed)
        ▼
 /api/revalidate  ──► revalidateTag / revalidatePath
        │
 Server Components ──(Admin GraphQL, server-only secret)──► product/collection data
 Client Components ──(Storefront GraphQL, public token)───► cart + predictive search
        │
        ▼
 cart.checkoutUrl ──► Shopify hosted checkout ──► return_to = site URL
```

---

## 2. How the reference build does it (the pattern to copy)

### 2.1 Two API clients, two jobs

| Client | Auth | Used for | Runs where |
|---|---|---|---|
| **Admin GraphQL API** (`/admin/api/2025-07/graphql.json`) | `client_credentials` OAuth grant → short-lived token, cached in module memory until 5 min before expiry | Reading **products, metaobjects, blogs** | Server only |
| **Storefront API** via `@shopify/storefront-api-client` | Public Storefront access token | **Cart** (create/get/add/update/remove), **predictive search**, live variant stock check | Browser |

**Why products come from the Admin API, not the Storefront API:** Storefront reads were served
stale from Shopify's CDN. The Admin API is not CDN-cached, so stock and price edits show up at once.
Keep this split.

Admin token fetch (port this to TS as-is):

```ts
POST https://{STORE_DOMAIN}/admin/oauth/access_token
Content-Type: application/x-www-form-urlencoded
grant_type=client_credentials&client_id=…&client_secret=…
→ { access_token, expires_in }   // cache until Date.now() + (expires_in - 300) * 1000
```

### 2.2 Normalisation layer

Raw GraphQL (`edges/node`, nested `merchandise`) never reaches components. Every fetcher returns
a flat, app-shaped object (`normalizeProduct`, `normalizeVariant`, `normalizeMedia`, `normalizeCart`).
Components only know the app shape. **Keep this. It is the most valuable part of the design.**

Variant availability is derived from Admin fields:

```
tracked  = inventoryItem.tracked
oversell = inventoryPolicy === 'CONTINUE'
availableForSale  = !tracked || oversell || inventoryQuantity > 0
quantityAvailable = tracked ? inventoryQuantity : null     // null = unlimited
```

Media handles both images and videos (`MediaImage` and `Video`, picking the mp4 source). If the
product has no media, it falls back to `images(first:1)`.

### 2.3 Cart (client side)

- `CartContext` (React context, `'use client'`) wraps the app in `layout`.
- The cart id is stored in `localStorage`. On mount: `getCart(id)`, and if it returns null, clear the id.
- `ensureCart()` creates the cart lazily on the first add.
- **Expired cart recovery:** if `cartLinesAdd` returns a userError matching `/cart.*exist/`, create a
  fresh cart and retry once.
- After an add, check that the line exists in the returned cart. If not, show "out of stock".
- After an update, if the line disappeared, Shopify dropped it for stock, so show a warning banner.
- Every cart mutation returns the **full cart** through a shared `LineFields` fragment, so the state is
  replaced, never patched.
- Exposed API: `cart, cartOpen, setCartOpen, addItem, updateItem, removeItem, loading, itemCount, getCartQty, cartWarning`.
- `CartDrawer` (slide-over) has these controls: qty −/+, remove, subtotal, and a **Checkout** link to
  `checkoutUrl + return_to=<SITE_URL>`.
- On increment, the drawer does a live Storefront `node(id)` check of `quantityAvailable` so the
  customer can't exceed stock.

### 2.4 Pages

- `/shop`: server component, `getProducts()`, grid of `ProductCard`.
- `/shop/[handle]`: `generateStaticParams` from `getProducts()`, `generateMetadata`, `getProduct(handle)`,
  and `notFound()` if the product is missing or not `ACTIVE`. Renders the client `ProductDetail`
  (gallery, variant buttons, qty, add to cart, `descriptionHtml`).
- Header: search button opens `SearchModal` (debounced 300 ms, Storefront `predictiveSearch`), and the
  cart button shows a badge (`itemCount`) and opens the drawer.
- Metaobjects (`offer_banner`, `gallery`) drive CMS-like sections, served via `/api/banners` for client fetches.

### 2.5 Revalidation webhook

`POST /api/revalidate` reads the **raw body** and verifies `x-shopify-hmac-sha256` (HMAC-SHA256,
base64, `timingSafeEqual`). It then branches on `x-shopify-topic` and calls `revalidatePath` for the
affected pages.

### 2.6 Config

- `next.config`: `images.remotePatterns` → `cdn.shopify.com`; redirect `/admin` → the store's Shopify admin.

---

## 3. Fix these reference-build issues in SMAP (don't copy them)

1. **Server/client module mixing.** The reference has one `shopify.js` that holds the Admin client
   (secret) and the Storefront client, and client components import it. Secrets didn't leak only
   because non-`NEXT_PUBLIC_` env vars are undefined in the browser. **In SMAP, split the files**, and
   start `admin.ts` with `import 'server-only'`.
2. **Webhook fails open.** `if (!SECRET) return true` accepts unsigned requests when the env var is
   missing. **Fail closed** (return 401 or 500).
3. **Wrong inventory webhook topic.** The reference matches `inventory_items/*`, but stock changes
   arrive as **`inventory_levels/update`**. Subscribe to and handle `inventory_levels/*`.
4. **Caching strategy is contradictory.** Pages declare `revalidate = 60`, but every Shopify fetch uses
   `cache: 'no-store'`, which in recent Next versions likely makes the pages fully dynamic, so ISR and
   the webhook do little. **Pick one strategy on purpose** (see §6).
5. **Hard-coded currency** `'NZD'` in the variant normaliser. Read `shop { currencyCode }` once, or use
   the currency the query returns.
6. **Hard-coded SEO map and sitemap.** The per-handle meta objects and the static sitemap list go stale.
   The reference sitemap even points to `/product/…` while the routes live at `/shop/…`.
   **Use Shopify's `seo { title description }` with a fallback, and build `sitemap.ts` from `getProducts()`.**
7. **Keyword-based grouping** (product title contains "kesar" → row 1). **Use Shopify Collections instead.**
   SMAP already has a `/collections` nav link.
8. **Admin product list isn't paginated** (`first: 50`). Add cursor pagination or a clear limit.
9. Dead code: `stockWarning`, `startsWith('Only ')` branches, and the pre-order metafield. SMAP doesn't
   need pre-order, so leave it out.

---

## 4. SMAP specifics: the single `Color` option

### 4.1 Shopify product setup (owner does this in admin)

- One product per furniture piece (e.g. "Flute Stool").
- **One option named `Color`**, one **variant per color** (e.g. Kraft, White, Black).
- Each variant has its own **price, SKU, inventory and image** (assign the variant image in admin).
- **Color swatches:** use Shopify's built-in option-value swatches (set a hex, or an image, per value).
  Query `options { name optionValues { name swatch { color image { … } } } }`. If swatches aren't set,
  fall back to a small `COLOR_HEX` map in `src/lib/shopify/colors.ts` keyed by lowercase value name.
- Collections in Shopify (e.g. Seating, Tables, Storage) drive `/collections/[handle]`.
- Optional product metafields: `custom.dimensions` (text), `custom.max_load_kg` (number),
  `custom.assembly_time` (text). Show them in the spec table on the product page.

### 4.2 Color selection behaviour

- `ProductDetail` keeps `selectedColor` in the **URL search param** (`/shop/flute-stool?color=white`),
  so links are shareable and the server can pre-select the color. Default to the first
  **available** variant.
- Map color to variant: `variants.find(v => v.color === selectedColor)`.
- Switching color:
  - updates price and compare-at price
  - moves the gallery to that variant's image (variant media first, then shared product media)
  - updates the add-to-cart state (sold out or available)
- Render swatches as round buttons with `aria-label={colorName}`, `aria-pressed`, and a ring when selected.
  Unavailable colors render struck through and disabled, but still visible.
- Products with a single color (`Default Title`, or one value) hide the picker.
- `ProductCard` / `CollectionCard` show **swatch dots** (the existing `colors?: string[]` prop), and
  hovering a dot may swap the card image to that color's image.
- Cart line shows the color as `variantTitle`, e.g. "Flute Stool — White".

---

## 5. Target file structure (TypeScript)

```
src/
  lib/shopify/
    config.ts          # env reading + validation (zod), API_VERSION = '2025-07' (check for newer stable)
    admin.ts           # import 'server-only'; getAdminToken(), adminFetch<T>(query, vars, tags?)
    storefront.ts      # createStorefrontApiClient (public token); browser-safe
    queries/
      product.ts       # PRODUCT_FIELDS fragment, GET_PRODUCTS, GET_PRODUCT_BY_HANDLE
      collection.ts    # GET_COLLECTIONS, GET_COLLECTION_BY_HANDLE (+ products)
      cart.ts          # CART_FIELDS fragment + cartCreate / cart / cartLinesAdd / Update / Remove
      search.ts        # predictiveSearch
    normalize.ts       # normalizeProduct / Variant / Media / Collection / Cart
    colors.ts          # COLOR_HEX fallback + getSwatch(optionValue)
    types.ts           # app-level types (below)
    products.ts        # server: getProducts, getProduct, getCollections, getCollection
    cart.ts            # client-safe: createCart, getCart, addToCart, updateCartLines, removeCartLines, getVariantStock
    search.ts          # client-safe: searchProducts
  context/CartContext.tsx
  components/shop/
    ProductCard.tsx  ProductGallery.tsx  ColorSwatches.tsx  ProductDetail.tsx
    AddToCartButton.tsx  QuantityStepper.tsx  CartDrawer.tsx  CartButton.tsx  SearchModal.tsx
  app/
    shop/page.tsx
    shop/[handle]/page.tsx
    collections/page.tsx
    collections/[handle]/page.tsx
    api/revalidate/route.ts
    sitemap.ts
```

Rule: **`products.ts` / `admin.ts` are imported only from Server Components and route handlers.**
Client components get data as props, or call `cart.ts` / `search.ts`.

### 5.1 App types

```ts
export type Money = { amount: string; currencyCode: string }

export type Media =
  | { type: 'image'; url: string; altText: string; width: number; height: number }
  | { type: 'video'; videoUrl: string; previewUrl: string }

export type ColorOption = { name: string; hex: string | null; imageUrl: string | null }

export type Variant = {
  id: string                       // gid://shopify/ProductVariant/...
  title: string
  color: string | null             // value of the "Color" option (case-insensitive match on option name)
  sku: string | null
  price: Money
  compareAtPrice: Money | null
  availableForSale: boolean
  quantityAvailable: number | null // null = not tracked (unlimited)
  image: Media | null              // variant-specific image
}

export type Product = {
  id: string
  handle: string
  title: string
  descriptionHtml: string
  seo: { title: string | null; description: string | null }
  priceRange: { min: Money; max: Money }
  colors: ColorOption[]            // ordered as in Shopify
  variants: Variant[]
  media: Media[]
  collections: { handle: string; title: string }[]
  specs: { dimensions?: string; maxLoadKg?: number; assemblyTime?: string }
}

export type CartLine = {
  id: string; quantity: number; variantId: string; color: string | null
  price: Money; quantityAvailable: number | null
  product: { title: string; handle: string; image: { url: string; altText: string } | null }
}

export type Cart = { id: string; checkoutUrl: string; lines: CartLine[]; subtotal: Money; totalQuantity: number }
```

### 5.2 Admin product fields (starting point)

```graphql
fragment ProductFields on Product {
  id title handle descriptionHtml status
  seo { title description }
  options { name optionValues { name swatch { color image { image { url } } } } }
  collections(first: 10) { nodes { handle title } }
  dimensions: metafield(namespace: "custom", key: "dimensions") { value }
  maxLoad:    metafield(namespace: "custom", key: "max_load_kg") { value }
  assembly:   metafield(namespace: "custom", key: "assembly_time") { value }
  media(first: 20) { nodes { mediaContentType
    ... on MediaImage { image { url altText width height } }
    ... on Video { sources { url mimeType format } preview { image { url } } } } }
  variants(first: 50) { nodes {
    id title sku price compareAtPrice inventoryPolicy inventoryQuantity
    inventoryItem { tracked }
    selectedOptions { name value }
    image { url altText width height }
  } }
}
```

Verify every field against the Admin API version in use. The `swatch` and variant `image`/`media`
fields have changed across versions.

---

## 6. Caching and revalidation (choose deliberately)

Recommended approach (confirm the APIs in the Next 16 docs first):

- Server data functions are cached and **tagged**: `products`, `product:{handle}`, `collections`,
  `collection:{handle}`. Depending on what this Next version and config support, use `'use cache'` +
  `cacheTag(...)` or `fetch(..., { next: { tags } })`.
- Product pages are statically generated (`generateStaticParams`) and kept fresh by webhooks, with a
  long time-based fallback (e.g. 1 h) as a safety net.
- `/api/revalidate` maps Shopify topics to tags:
  - `products/create|update|delete` → `products`, `product:{payload.handle}`, `collections`
  - `inventory_levels/update` → `products` (the payload has no handle, so revalidate broadly)
  - `collections/*` → `collections`, `collection:{payload.handle}`
- **Never cache** cart, search or live stock checks. They always hit the Storefront API.
- The admin token cache stays in module memory. Don't put it in the data cache.

---

## 7. Env vars

```
NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=smap-xxxx.myshopify.com
NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN=…   # public, Headless/Storefront channel token
SHOPIFY_CLIENT_ID=…                              # app with client_credentials grant
SHOPIFY_CLIENT_SECRET=…                          # server only
SHOPIFY_WEBHOOK_SECRET=…                         # server only; webhook signing secret
NEXT_PUBLIC_SITE_URL=https://…                   # checkout return_to, canonical URLs, sitemap
```

Validate them with zod in `config.ts`, so a missing var fails the build loudly. Add `.env*` to
`.gitignore` (already covered) and commit a `.env.example`.

### Shopify setup checklist

1. Create the store, and install the **Headless** sales channel to get the Storefront token. Enable the
   cart, checkout and product read scopes.
2. Create an app (Dev Dashboard) with the `client_credentials` grant. Admin scopes: `read_products`,
   `read_inventory`, `read_product_listings`, `read_metaobjects` (only if metaobjects are used).
3. Publish products to the Headless channel. Mark them `ACTIVE`.
4. Webhooks → `https://<site>/api/revalidate`: `products/create`, `products/update`, `products/delete`,
   `inventory_levels/update`, `collections/create`, `collections/update`, `collections/delete`.
5. Set checkout branding and the store's return URL.

---

## 8. Build order and acceptance criteria

1. **Foundation:** `config.ts`, `admin.ts`, `storefront.ts`, `types.ts`, `normalize.ts`. A script or
   test page logs `getProducts()` output in the app shape.
2. **Listing:** `/shop` grid with `ProductCard` (image, title, from-price, swatch dots). Reuse SMAP's
   existing visual language (`CollectionCard` styles, `font-display`, `ink/paper/line/muted` tokens).
3. **Product page:** gallery, color swatches with `?color=` sync, price per color, spec table,
   description, `generateMetadata` from `seo`, `notFound()` for missing or inactive products, and
   Product JSON-LD with an `offers` entry per variant.
4. **Cart:** `CartContext` + `CartDrawer` + navbar `CartButton`. Covers lazy create, expired-cart retry,
   stock-aware add and increment, the removed-line warning, and checkout with `return_to`.
5. **Collections:** `/collections` index and `/collections/[handle]`. Wire up the existing homepage
   collection sections to real data.
6. **Search:** navbar search modal (debounced Storefront predictive search).
7. **Revalidation:** `/api/revalidate` with fail-closed HMAC, topic-to-tag mapping, and a dynamic `sitemap.ts`.

Done when:
- Changing a variant price or stock in Shopify admin shows on the site within seconds (webhook),
  without a redeploy.
- Choosing a color updates the image, price and availability, and the URL is shareable.
- A sold-out color can't be added, and the cart can't exceed the tracked stock.
- A stale or expired cart id recovers silently.
- No server secret appears in any client bundle (check that `admin.ts` has `server-only`).
- `npm run build` and `npm run lint` pass with no type errors.

---

## 9. Out of scope (unless asked)

Customer accounts (link to Shopify's hosted `/account` like the reference build does), custom
checkout, discounts UI (Shopify checkout handles codes), multi-currency/Markets, and reviews.
