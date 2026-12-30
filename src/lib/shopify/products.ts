import 'server-only'
import { unstable_cache } from 'next/cache'
import { adminFetch } from './admin'
import { normalizeCollection, normalizeProduct, type RawCollection, type RawProduct } from './normalize'
import { GET_COLLECTION_BY_HANDLE, GET_COLLECTIONS } from './queries/collection'
import { GET_PRODUCT_BY_HANDLE, GET_PRODUCTS } from './queries/product'
import { REVALIDATE_SECONDS, TAGS } from './tags'
import type { Collection, CollectionWithProducts, Product } from './types'

// Server-side catalogue reads (Admin API). Import only from Server Components and route handlers.
//
// Caching: each function is wrapped in unstable_cache with tags, so pages stay static and
// /api/revalidate refreshes them when Shopify sends a webhook. REVALIDATE_SECONDS is the
// safety net if a webhook is missed. Fetches inside unstable_cache aren't cached on their own.

// Shopify charges the requested cost up front (roughly 8 points per product here), so smaller pages
// throttle less when a build renders many pages at once. MAX_PAGES keeps the total the same.
const PAGE_SIZE = 50
const MAX_PAGES = 20 // hard limit: 1,000 products / collections

type PageInfo = { hasNextPage: boolean; endCursor: string | null }
type Connection<T> = { nodes: T[]; pageInfo: PageInfo }

async function fetchAllPages<T, R extends Record<string, unknown>>(
  query: string,
  pick: (data: R) => Connection<T>,
): Promise<{ nodes: T[]; first: R }> {
  const nodes: T[] = []
  let after: string | null = null
  let first: R | null = null

  for (let page = 0; page < MAX_PAGES; page++) {
    const data: R = await adminFetch<R>(query, { first: PAGE_SIZE, after })
    first ??= data
    const conn = pick(data)
    nodes.push(...conn.nodes)
    if (!conn.pageInfo.hasNextPage) return { nodes, first }
    after = conn.pageInfo.endCursor
  }
  console.warn(`[shopify] stopped after ${MAX_PAGES * PAGE_SIZE} items; raise MAX_PAGES in products.ts`)
  return { nodes, first: first! }
}

// ---------- Products ----------

type ProductsData = { shop: { currencyCode: string }; products: Connection<RawProduct> }

export const getProducts = unstable_cache(
  async (): Promise<Product[]> => {
    const { nodes, first } = await fetchAllPages<RawProduct, ProductsData>(GET_PRODUCTS, (d) => d.products)
    return nodes.map((p) => normalizeProduct(p, first.shop.currencyCode))
  },
  ['shopify:getProducts'],
  { tags: [TAGS.products], revalidate: REVALIDATE_SECONDS },
)

type ProductData = { shop: { currencyCode: string }; product: RawProduct | null }

/** Returns null when the product doesn't exist or isn't ACTIVE. */
export function getProduct(handle: string): Promise<Product | null> {
  return unstable_cache(
    async () => {
      const data = await adminFetch<ProductData>(GET_PRODUCT_BY_HANDLE, { handle })
      if (!data.product || data.product.status !== 'ACTIVE') return null
      return normalizeProduct(data.product, data.shop.currencyCode)
    },
    ['shopify:getProduct', handle],
    // 'products' too, so inventory webhooks (which carry no handle) refresh every product page
    { tags: [TAGS.products, TAGS.product(handle)], revalidate: REVALIDATE_SECONDS },
  )()
}

// ---------- Collections ----------

type CollectionsData = { collections: Connection<RawCollection> }

export const getCollections = unstable_cache(
  async (): Promise<Collection[]> => {
    const { nodes } = await fetchAllPages<RawCollection, CollectionsData>(GET_COLLECTIONS, (d) => d.collections)
    return nodes.map(normalizeCollection)
  },
  ['shopify:getCollections'],
  { tags: [TAGS.collections], revalidate: REVALIDATE_SECONDS },
)

type CollectionData = {
  shop: { currencyCode: string }
  collection: (RawCollection & { products: { nodes: RawProduct[] } }) | null
}

export function getCollection(handle: string): Promise<CollectionWithProducts | null> {
  return unstable_cache(
    async () => {
      const data = await adminFetch<CollectionData>(GET_COLLECTION_BY_HANDLE, { handle })
      if (!data.collection) return null
      return {
        ...normalizeCollection(data.collection),
        products: data.collection.products.nodes
          .filter((p) => p.status === 'ACTIVE')
          .map((p) => normalizeProduct(p, data.shop.currencyCode)),
      }
    },
    ['shopify:getCollection', handle],
    { tags: [TAGS.collections, TAGS.collection(handle), TAGS.products], revalidate: REVALIDATE_SECONDS },
  )()
}
