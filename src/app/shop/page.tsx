import type { Metadata } from 'next'
import PageBanner from '@/components/common/PageBanner'
import ProductGrid from '@/components/shop/ProductGrid'
import { getProducts } from '@/lib/shopify/products'

// Safety net only; webhooks (/api/revalidate) refresh this page as soon as Shopify changes
export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Shop | SMAP',
  description: 'Paper furniture in printed corrugated and honeycomb board. Flat-packed, tool-free, recyclable.',
}

export default async function ShopPage() {
  const products = await getProducts()

  return (
    <div>
      <PageBanner
        title={<>Shop<span className="text-kraft">.</span></>}
        description="Every piece packs flat, slots together without tools and goes in the recycling when life moves on."
        breadCrumbs={[{ label: 'shop' }]}
      />
      <div className="py-15 px-8">
        <div className="max-w-7xl mx-auto">
          <ProductGrid products={products} />
        </div>
      </div>
    </div>
  )
}
