import type { Metadata } from 'next'
import PageBanner from '@/components/common/PageBanner'
import ShopCatalog from '@/components/shop/ShopCatalog'
import { getCollections, getProducts } from '@/lib/shopify/products'

// Safety net only; webhooks (/api/revalidate) refresh this page as soon as Shopify changes
export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Shop | SMAP',
  description: 'Paper furniture in printed corrugated and honeycomb board. Flat-packed, tool-free, recyclable.',
}

export default async function ShopPage() {
  const [products, collections] = await Promise.all([getProducts(), getCollections()])
  const filterCollections = collections
    .filter((c) => c.handle !== 'frontpage')
    .map((c) => ({ handle: c.handle, title: c.title }))

  return (
    <div>
      <PageBanner
        title={<>Shop<span className="text-kraft">.</span></>}
        description="Every piece packs flat, slots together without tools and goes in the recycling when life moves on."
        breadCrumbs={[{ label: 'shop' }]}
      />
      <div className="py-15 px-8">
        <div className="max-w-7xl mx-auto">
          <ShopCatalog products={products} collections={filterCollections} />
        </div>
      </div>
    </div>
  )
}
