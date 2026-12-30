import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ProductDetail from '@/components/shop/ProductDetail'
import { getPublicConfig } from '@/lib/shopify/config'
import { getProduct, getProducts } from '@/lib/shopify/products'
import type { Product } from '@/lib/shopify/types'

// Safety net only; webhooks (/api/revalidate) refresh product pages as soon as Shopify changes.
// Products added after a deploy are rendered on first visit (dynamicParams defaults to true).
export const revalidate = 3600

export async function generateStaticParams() {
  const products = await getProducts()
  return products.map((p) => ({ handle: p.handle }))
}

const stripHtml = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()

export async function generateMetadata({ params }: PageProps<'/shop/[handle]'>): Promise<Metadata> {
  const { handle } = await params
  const product = await getProduct(handle)
  if (!product) return {}

  const title = product.seo.title || `${product.title} | SMAP`
  const description = product.seo.description || stripHtml(product.descriptionHtml).slice(0, 160) || undefined
  const image = product.media.find((m) => m.type === 'image')

  return {
    title,
    description,
    alternates: { canonical: `/shop/${product.handle}` },
    openGraph: {
      title,
      description,
      type: 'website',
      images: image?.type === 'image' ? [{ url: image.url, width: image.width, height: image.height }] : undefined,
    },
  }
}

function productJsonLd(product: Product) {
  const { siteUrl } = getPublicConfig()
  const url = `${siteUrl}/shop/${product.handle}`
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: stripHtml(product.descriptionHtml) || undefined,
    image: product.media.flatMap((m) => (m.type === 'image' ? [m.url] : [])),
    brand: { '@type': 'Brand', name: 'SMAP' },
    url,
    offers: product.variants.map((v) => ({
      '@type': 'Offer',
      name: v.color ?? v.title,
      sku: v.sku ?? undefined,
      price: v.price.amount,
      priceCurrency: v.price.currencyCode,
      availability: v.availableForSale ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      url: v.color ? `${url}?color=${encodeURIComponent(v.color.toLowerCase())}` : url,
    })),
  }
}

function breadcrumbJsonLd(product: Product) {
  const { siteUrl } = getPublicConfig()
  // Matches the visible breadcrumb and the URL: /shop/[handle]
  const trail = [
    { name: 'Home', url: siteUrl },
    { name: 'Shop', url: `${siteUrl}/shop` },
    { name: product.title, url: `${siteUrl}/shop/${product.handle}` },
  ]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: t.url })),
  }
}

export default async function ProductPage({ params }: PageProps<'/shop/[handle]'>) {
  const { handle } = await params
  const product = await getProduct(handle)
  if (!product) notFound()

  return (
    <>
      <script
        type="application/ld+json"
        // Escape "<" so product text can't close the script tag
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([productJsonLd(product), breadcrumbJsonLd(product)]).replace(/</g, '\\u003c'),
        }}
      />
      <ProductDetail product={product} />
    </>
  )
}
