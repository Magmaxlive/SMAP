import type { MetadataRoute } from 'next'
import { getPublicConfig } from '@/lib/shopify/config'
import { getCollections, getProducts } from '@/lib/shopify/products'

// Built from Shopify, so new products and collections appear without editing this file.
// Uses the same tagged data as the pages, so webhooks keep it fresh too.
export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { siteUrl } = getPublicConfig()
  const [products, collections] = await Promise.all([getProducts(), getCollections()])

  const staticPages = ['', '/shop', '/collections', '/contact', '/assembly-guides', '/recycling'].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1 : 0.8,
  }))

  return [
    ...staticPages,
    ...collections.map((c) => ({
      url: `${siteUrl}/collections/${c.handle}`,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    ...products.map((p) => ({
      url: `${siteUrl}/shop/${p.handle}`,
      changeFrequency: 'daily' as const,
      priority: 0.9,
    })),
  ]
}
