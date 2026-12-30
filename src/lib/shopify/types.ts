// App-level shapes. Components only ever see these, never raw GraphQL.

export type Money = { amount: string; currencyCode: string }

export type ImageMedia = { type: 'image'; url: string; altText: string; width: number; height: number }
export type VideoMedia = { type: 'video'; videoUrl: string; previewUrl: string }
export type Media = ImageMedia | VideoMedia

export type ColorOption = { name: string; hex: string | null; imageUrl: string | null }

export type Variant = {
  id: string // gid://shopify/ProductVariant/...
  title: string
  color: string | null // value of the "Color" option
  sku: string | null
  price: Money
  compareAtPrice: Money | null
  availableForSale: boolean
  quantityAvailable: number | null // null = not tracked (unlimited)
  image: ImageMedia | null // variant-specific image
}

export type Product = {
  id: string
  handle: string
  title: string
  productType: string
  tags: string[]
  descriptionHtml: string
  seo: { title: string | null; description: string | null }
  priceRange: { min: Money; max: Money }
  colors: ColorOption[] // ordered as in Shopify
  variants: Variant[]
  media: Media[]
  collections: { handle: string; title: string }[]
  specs: { dimensions?: string; maxLoadKg?: number; assemblyTime?: string }
}

export type Collection = {
  id: string
  handle: string
  title: string
  description: string // plain text
  descriptionHtml: string
  seo: { title: string | null; description: string | null }
  image: ImageMedia | null
}

export type CollectionWithProducts = Collection & { products: Product[] }

export type CartLine = {
  id: string
  quantity: number
  variantId: string
  color: string | null
  price: Money
  quantityAvailable: number | null
  product: { title: string; handle: string; image: { url: string; altText: string } | null }
}

export type Cart = {
  id: string
  checkoutUrl: string
  lines: CartLine[]
  subtotal: Money
  totalQuantity: number
  countryCode: string | null
}

export type SearchResult = {
  id: string
  handle: string
  title: string
  image: { url: string; altText: string } | null
  price: Money | null
}
