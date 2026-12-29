// Cache tags shared by the data layer (products.ts) and the webhook route.
export const TAGS = {
  products: 'products',
  product: (handle: string) => `product:${handle}`,
  collections: 'collections',
  collection: (handle: string) => `collection:${handle}`,
}

// Safety net: cached Shopify data is refetched at least this often even if a webhook is missed.
export const REVALIDATE_SECONDS = 3600
