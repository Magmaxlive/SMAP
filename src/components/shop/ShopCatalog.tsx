'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDown, SearchX } from 'lucide-react'
import type { Product } from '@/lib/shopify/types'
import ProductGrid from './ProductGrid'

type Props = { products: Product[]; collections: { handle: string; title: string }[] }

// Price bands in the shop's currency. A band only shows up if at least one product falls in it.
const PRICE_BANDS = [
  { id: 'under-200', label: 'Under $200', min: 0, max: 200 },
  { id: '200-400', label: '$200 – $400', min: 200, max: 400 },
  { id: '400-700', label: '$400 – $700', min: 400, max: 700 },
  { id: '700-plus', label: '$700 +', min: 700, max: Infinity },
] as const

const fromPrice = (p: Product) => Number(p.priceRange.min.amount)
const inBand = (p: Product, id: string) => {
  const band = PRICE_BANDS.find((b) => b.id === id)
  return !band || (fromPrice(p) >= band.min && fromPrice(p) < band.max)
}

const chip = (active: boolean) =>
  `px-4 py-2 rounded-full border text-sm font-medium capitalize transition-colors cursor-pointer ${
    active ? 'bg-ink border-ink text-paper' : 'border-line text-ink hover:border-ink'
  }`

const ShopCatalog = ({ products, collections }: Props) => {
  const [collection, setCollection] = useState<string | null>(null)
  const [price, setPrice] = useState<string | null>(null)
  const urlRead = useRef(false)

  // Only offer collections and price bands that actually have products
  const collectionChips = useMemo(
    () => collections.filter((c) => products.some((p) => p.collections.some((pc) => pc.handle === c.handle))),
    [collections, products],
  )
  const bands = useMemo(() => PRICE_BANDS.filter((b) => products.some((p) => inBand(p, b.id))), [products])

  // The page is static, so read ?collection= and ?price= after hydration (same as the product page)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const c = params.get('collection')
    const p = params.get('price')
    /* eslint-disable react-hooks/set-state-in-effect -- one-time sync from the URL */
    if (c && collectionChips.some((x) => x.handle === c)) setCollection(c)
    if (p && bands.some((b) => b.id === p)) setPrice(p)
    /* eslint-enable react-hooks/set-state-in-effect */
    urlRead.current = true
  }, [collectionChips, bands])

  // Keep the URL in step so a filtered view can be shared or bookmarked
  useEffect(() => {
    if (!urlRead.current) return // don't wipe the incoming params before they've been read
    const url = new URL(window.location.href)
    if (collection) url.searchParams.set('collection', collection)
    else url.searchParams.delete('collection')
    if (price) url.searchParams.set('price', price)
    else url.searchParams.delete('price')
    window.history.replaceState(null, '', url)
  }, [collection, price])


  const visible = products.filter(
    (p) => (!collection || p.collections.some((c) => c.handle === collection)) && (!price || inBand(p, price)),
  )

  const filtered = collection !== null || price !== null
  const clear = () => {
    setCollection(null)
    setPrice(null)
  }

  const showCollections = collectionChips.length > 0
  const showPrice = bands.length > 0

  return (
    <div className="flex flex-col gap-10">
      {(showCollections || showPrice) && (
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
          {showCollections ? (
            <div role="group" aria-label="Filter by collection" className="flex flex-wrap gap-2">
              <button type="button" aria-pressed={!collection} onClick={() => setCollection(null)} className={chip(!collection)}>
                All
              </button>
              {collectionChips.map((c) => (
                <button
                  key={c.handle}
                  type="button"
                  aria-pressed={collection === c.handle}
                  onClick={() => setCollection(c.handle)}
                  className={chip(collection === c.handle)}
                >
                  {c.title}
                </button>
              ))}
            </div>
          ) : (
            <span />
          )}

          <div className="flex items-center gap-4">
            {showPrice && (
              <label className="relative">
                <span className="sr-only">Filter by price</span>
                <select
                  value={price ?? ''}
                  onChange={(e) => setPrice(e.target.value || null)}
                  className="appearance-none rounded-full border border-line hover:border-ink bg-transparent pl-4 pr-10 py-2 text-sm font-medium cursor-pointer"
                >
                  <option value="">Any price</option>
                  {bands.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.label}
                    </option>
                  ))}
                </select>
                <ChevronDown aria-hidden size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
              </label>
            )}
            <span aria-live="polite" className="text-sm text-muted whitespace-nowrap">
              {visible.length} {visible.length === 1 ? 'piece' : 'pieces'}
            </span>
          </div>
        </div>
      )}

      {visible.length || !filtered ? (
        <ProductGrid products={visible} collectionHandle={collection ?? undefined} />
      ) : (
        <div className="flex flex-col items-center gap-4 py-10 text-center">
          <span className="grid place-items-center size-20 rounded-full bg-kraft/10 border border-kraft/30 text-kraft">
            <SearchX aria-hidden className="size-10" strokeWidth={1.5} />
          </span>
          <p className="text-muted text-lg font-medium">Nothing matches those filters.</p>
          <button
            type="button"
            onClick={clear}
            className="bg-ink border border-ink rounded-full hover:bg-paper-2 px-4 py-2 text-sm font-medium text-paper hover:text-ink cursor-pointer"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}

export default ShopCatalog
