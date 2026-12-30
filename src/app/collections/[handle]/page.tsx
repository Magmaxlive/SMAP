import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PageBanner from '@/components/common/PageBanner'
import ProductGrid from '@/components/shop/ProductGrid'
import { getCollection, getCollections } from '@/lib/shopify/products'

export const revalidate = 3600

export async function generateStaticParams() {
  const collections = await getCollections()
  return collections.map((c) => ({ handle: c.handle }))
}

const stripHtml = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()

export async function generateMetadata({ params }: PageProps<'/collections/[handle]'>): Promise<Metadata> {
  const { handle } = await params
  const collection = await getCollection(handle)
  if (!collection) return {}
  return {
    title: collection.seo.title || `${collection.title} | SMAP`,
    description: collection.seo.description || stripHtml(collection.descriptionHtml).slice(0, 160) || undefined,
    alternates: { canonical: `/collections/${collection.handle}` },
  }
}

export default async function CollectionPage({ params }: PageProps<'/collections/[handle]'>) {
  const { handle } = await params
  const collection = await getCollection(handle)
  if (!collection) notFound()

  return (
    <div>
      <PageBanner
        title={<>{collection.title}<span className="text-kraft">.</span></>}
        description={stripHtml(collection.descriptionHtml)}
        breadCrumbs={[{ label: 'collections', link: '/collections' }, { label: collection.title }]}
      />
      <div className="py-15 px-8">
        <div className="max-w-7xl mx-auto">
          <ProductGrid products={collection.products} collectionHandle={collection.handle} empty="Sorry, nothing in this collection yet." />
        </div>
      </div>
    </div>
  )
}
