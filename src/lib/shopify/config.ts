import { z } from 'zod'

// Browser-safe config: only NEXT_PUBLIC_ values live here.
// Server secrets are read and validated in admin.ts and the webhook route.

// Shopify supports each API version for about a year. Bump this every few quarters.
export const API_VERSION = process.env.NEXT_PUBLIC_SHOPIFY_API_VERSION || '2026-10'

// Country every cart is priced and sold in. It must be in an active Shopify market, or Shopify
// reports everything as sold out in that cart.
export const SHOP_COUNTRY = process.env.NEXT_PUBLIC_SHOPIFY_COUNTRY || 'NZ'

const publicSchema = z.object({
  storeDomain: z
    .string({ error: 'NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN is missing' })
    .regex(/^[a-z0-9-]+\.myshopify\.com$/, 'NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN must look like smap-xxxx.myshopify.com'),
  storefrontToken: z
    .string({ error: 'NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN is missing' })
    .min(1, 'NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN is missing'),
  siteUrl: z.url({ error: 'NEXT_PUBLIC_SITE_URL is missing or not a URL' }),
})

export type PublicConfig = z.infer<typeof publicSchema>

let publicConfig: PublicConfig | null = null

/**
 * Validated lazily (on first use), so pages that don't touch Shopify still build,
 * but any page or request that does fails loudly with a readable message.
 */
export function getPublicConfig(): PublicConfig {
  if (publicConfig) return publicConfig
  // NEXT_PUBLIC_ vars must be referenced literally so Next can inline them in the browser bundle
  const parsed = publicSchema.safeParse({
    storeDomain: process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN,
    storefrontToken: process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
  })
  if (!parsed.success) {
    throw new Error(`Shopify config error: ${parsed.error.issues.map((i) => i.message).join('; ')}`)
  }
  publicConfig = { ...parsed.data, siteUrl: parsed.data.siteUrl.replace(/\/$/, '') }
  return publicConfig
}
