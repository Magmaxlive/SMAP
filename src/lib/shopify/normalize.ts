// Turns raw GraphQL (Admin for catalogue, Storefront for cart/search) into the app shapes in types.ts.
// Pure functions, safe on server and client.

import { COLOR_HEX } from './colors'
import type {
  Cart,
  CartLine,
  Collection,
  ColorOption,
  ImageMedia,
  Media,
  Money,
  Product,
  SearchResult,
  Variant,
} from './types'

// ---------- Raw Admin shapes (only the fields we query) ----------

type RawImage = { url: string; altText: string | null; width: number | null; height: number | null }

type RawMedia = {
  mediaContentType: 'IMAGE' | 'VIDEO' | 'EXTERNAL_VIDEO' | 'MODEL_3D'
  image?: RawImage | null
  sources?: { url: string; mimeType: string; format: string }[]
  preview?: { image: { url: string } | null } | null
}

type RawVariant = {
  id: string
  title: string
  sku: string | null
  price: string
  compareAtPrice: string | null
  inventoryPolicy: 'DENY' | 'CONTINUE'
  inventoryQuantity: number | null
  inventoryItem: { tracked: boolean }
  selectedOptions: { name: string; value: string }[]
  media: { nodes: { image?: RawImage | null }[] }
}

export type RawProduct = {
  id: string
  title: string
  handle: string
  status: 'ACTIVE' | 'ARCHIVED' | 'DRAFT' | 'UNLISTED'
  productType: string
  tags: string[]
  descriptionHtml: string
  seo: { title: string | null; description: string | null }
  options: {
    name: string
    optionValues: {
      name: string
      hasVariants: boolean
      swatch: { color: string | null; image: { image: { url: string } | null } | null } | null
    }[]
  }[]
  collections: { nodes: { handle: string; title: string }[] }
  dimensions: { value: string } | null
  maxLoad: { value: string } | null
  assembly: { value: string } | null
  media: { nodes: RawMedia[] }
  featuredMedia: { image?: RawImage | null } | null
  variants: { nodes: RawVariant[] }
}

export type RawCollection = {
  id: string
  handle: string
  title: string
  description: string
  descriptionHtml: string
  seo: { title: string | null; description: string | null }
  image: RawImage | null
}

// ---------- Helpers ----------

const isColorOption = (name: string) => ['color', 'colour'].includes(name.trim().toLowerCase())

const money = (amount: string, currencyCode: string): Money => ({ amount, currencyCode })

export function normalizeImage(img: RawImage | null | undefined, fallbackAlt = ''): ImageMedia | null {
  if (!img?.url) return null
  return {
    type: 'image',
    url: img.url,
    altText: img.altText || fallbackAlt,
    width: img.width ?? 1200,
    height: img.height ?? 1500,
  }
}

export function normalizeMedia(m: RawMedia, fallbackAlt: string): Media | null {
  if (m.mediaContentType === 'IMAGE') return normalizeImage(m.image, fallbackAlt)
  if (m.mediaContentType === 'VIDEO') {
    const mp4 = m.sources?.find((s) => s.format === 'mp4' || s.mimeType === 'video/mp4')
    if (!mp4) return null
    return { type: 'video', videoUrl: mp4.url, previewUrl: m.preview?.image?.url ?? '' }
  }
  return null // external video / 3D models aren't shown
}

// ---------- Product ----------

export function normalizeVariant(v: RawVariant, currencyCode: string, productTitle: string): Variant {
  const tracked = v.inventoryItem.tracked
  const oversell = v.inventoryPolicy === 'CONTINUE'
  const qty = v.inventoryQuantity ?? 0
  const color = v.selectedOptions.find((o) => isColorOption(o.name))?.value ?? null

  return {
    id: v.id,
    title: v.title,
    color,
    sku: v.sku || null,
    price: money(v.price, currencyCode),
    // Shopify often stores compare-at = price; only treat it as a sale when it's higher
    compareAtPrice:
      v.compareAtPrice && Number(v.compareAtPrice) > Number(v.price) ? money(v.compareAtPrice, currencyCode) : null,
    availableForSale: !tracked || oversell || qty > 0,
    quantityAvailable: tracked && !oversell ? Math.max(qty, 0) : null,
    image: normalizeImage(v.media.nodes[0]?.image, color ? `${productTitle} in ${color}` : productTitle),
  }
}

function normalizeColors(p: RawProduct): ColorOption[] {
  const option = p.options.find((o) => isColorOption(o.name))
  if (!option) return []
  return option.optionValues
    .filter((v) => v.hasVariants)
    .map((v) => ({
      name: v.name,
      hex: v.swatch?.color ?? COLOR_HEX[v.name.toLowerCase()] ?? null,
      imageUrl: v.swatch?.image?.image?.url ?? null,
    }))
}

export function normalizeProduct(p: RawProduct, currencyCode: string): Product {
  const variants = p.variants.nodes.map((v) => normalizeVariant(v, currencyCode, p.title))

  let media = p.media.nodes.map((m) => normalizeMedia(m, p.title)).filter((m): m is Media => m !== null)
  if (!media.length) {
    const featured = normalizeImage(p.featuredMedia?.image, p.title)
    if (featured) media = [featured]
  }

  const prices = variants.map((v) => Number(v.price.amount))
  const min = variants[prices.indexOf(Math.min(...prices))]?.price ?? money('0', currencyCode)
  const max = variants[prices.indexOf(Math.max(...prices))]?.price ?? min

  const maxLoadKg = p.maxLoad?.value ? Number(p.maxLoad.value) : undefined

  return {
    id: p.id,
    handle: p.handle,
    title: p.title,
    productType: p.productType,
    tags: p.tags,
    descriptionHtml: p.descriptionHtml,
    seo: { title: p.seo.title || null, description: p.seo.description || null },
    priceRange: { min, max },
    colors: normalizeColors(p),
    variants,
    media,
    collections: p.collections.nodes,
    specs: {
      dimensions: p.dimensions?.value || undefined,
      maxLoadKg: Number.isFinite(maxLoadKg) ? maxLoadKg : undefined,
      assemblyTime: p.assembly?.value || undefined,
    },
  }
}

export function normalizeCollection(c: RawCollection): Collection {
  return {
    id: c.id,
    handle: c.handle,
    title: c.title,
    description: c.description,
    descriptionHtml: c.descriptionHtml,
    seo: { title: c.seo.title || null, description: c.seo.description || null },
    image: normalizeImage(c.image, c.title),
  }
}

// ---------- Cart (Storefront) ----------

/**
 * Storefront reports quantityAvailable: 0 for variants that aren't tracked or allow overselling,
 * while still marking them availableForSale. Treat "for sale with nothing counted" as unlimited (null).
 */
export function storefrontStockLimit(availableForSale: boolean, quantityAvailable: number | null): number | null {
  if (quantityAvailable === null) return null
  return availableForSale && quantityAvailable <= 0 ? null : quantityAvailable
}

type RawSfImage = { url: string; altText: string | null } | null

export type RawCart = {
  id: string
  checkoutUrl: string
  totalQuantity: number
  buyerIdentity: { countryCode: string | null }
  cost: { subtotalAmount: Money }
  lines: {
    nodes: {
      id: string
      quantity: number
      merchandise: {
        id: string
        title: string
        quantityAvailable: number | null
        availableForSale: boolean
        price: Money
        selectedOptions: { name: string; value: string }[]
        image: RawSfImage
        product: { title: string; handle: string; featuredImage: RawSfImage }
      }
    }[]
  }
}

const sfImage = (img: RawSfImage, alt: string) => (img ? { url: img.url, altText: img.altText || alt } : null)

export function normalizeCart(c: RawCart): Cart {
  const lines: CartLine[] = c.lines.nodes
    // A line whose variant was deleted comes back without merchandise fields
    .filter((l) => l.merchandise?.id)
    .map((l) => {
      const m = l.merchandise
      return {
        id: l.id,
        quantity: l.quantity,
        variantId: m.id,
        color: m.selectedOptions.find((o) => isColorOption(o.name))?.value ?? null,
        price: m.price,
        quantityAvailable: storefrontStockLimit(m.availableForSale, m.quantityAvailable),
        product: {
          title: m.product.title,
          handle: m.product.handle,
          image: sfImage(m.image ?? m.product.featuredImage, m.product.title),
        },
      }
    })

  return {
    id: c.id,
    checkoutUrl: c.checkoutUrl,
    lines,
    subtotal: c.cost.subtotalAmount,
    totalQuantity: c.totalQuantity,
    countryCode: c.buyerIdentity?.countryCode ?? null,
  }
}

// ---------- Search (Storefront) ----------

export type RawSearchProduct = {
  id: string
  handle: string
  title: string
  featuredImage: RawSfImage
  priceRange: { minVariantPrice: Money }
}

export function normalizeSearchResult(p: RawSearchProduct): SearchResult {
  return {
    id: p.id,
    handle: p.handle,
    title: p.title,
    image: sfImage(p.featuredImage, p.title),
    price: p.priceRange?.minVariantPrice ?? null,
  }
}

// ---------- Formatting ----------

export function formatMoney({ amount, currencyCode }: Money): string {
  // "NZ$ 399.00": a non-breaking space after the symbol, so the two never split across lines
  return new Intl.NumberFormat('en', { style: 'currency', currency: currencyCode })
    .formatToParts(Number(amount))
    .map((p) => (p.type === 'currency' ? `${p.value} ` : p.value))
    .join('')
    .replace(/ +/g, ' ')
}
