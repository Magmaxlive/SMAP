import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { MoveRight } from 'lucide-react'
import PageBanner from '@/components/common/PageBanner'
import { getCollections } from '@/lib/shopify/products'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Collections | SMAP',
  description: 'Paper furniture grouped by how you live: students, young families, renters and workspaces.',
}

export default async function CollectionsPage() {
  const collections = await getCollections()

  return (
    <div>
      <PageBanner
        title={<>Collections<span className="text-kraft">.</span></>}
        description="Pick the one that sounds like your week."
        breadCrumbs={[{ label: 'collections' }]}
      />
      <div className="py-15 px-8">
        <div className="max-w-7xl mx-auto">
          {collections.length === 0 ? (
            <p className="text-muted">No collections yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 tablet:grid-cols-3 gap-x-6 gap-y-10">
              {collections.map((c) => (
                <Link key={c.id} href={`/collections/${c.handle}`} className="flex flex-col gap-3 group">
                  <div className="relative aspect-square bg-paper-2 overflow-hidden">
                    {c.image && (
                      <Image
                        src={c.image.url}
                        alt={c.image.altText}
                        fill
                        sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    )}
                  </div>
                  <div className="flex justify-between items-center gap-3">
                    <span className="font-display font-bold text-2xl tracking-tighter capitalize">{c.title}</span>
                    <span className="p-2.5 rounded-full border border-line transition-colors duration-300 group-hover:bg-ink group-hover:text-paper">
                      <MoveRight size={18} className="transition-transform duration-300 group-hover:-rotate-45" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
