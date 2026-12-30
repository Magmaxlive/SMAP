'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { getSwatchStyle } from '@/lib/shopify/colors'
import { formatMoney } from '@/lib/shopify/normalize'
import type { Product } from '@/lib/shopify/types'

/** Tag a product "badge:new" (or "badge:kids", …) in Shopify to show a badge on its card. */
export const getBadge = (tags: string[]) =>
  tags.find((t) => t.toLowerCase().startsWith('badge:'))?.slice('badge:'.length).trim() || undefined

export const cardImage = (product: Product) => {
  const first = product.media.find((m) => m.type === 'image')
  return first?.type === 'image' ? first : (product.variants.find((v) => v.image)?.image ?? null)
}

type Props = {
  product: Product
  sizes?: string
  /** When the card is shown on a collection page, so the product page breadcrumb can link back to it */
  collectionHandle?: string
}

const ProductCard = ({ product, sizes, collectionHandle }: Props) => {
  const [hoverColor, setHoverColor] = useState<string | null>(null)

  const hoverImage = hoverColor ? product.variants.find((v) => v.color === hoverColor)?.image : null
  const image = hoverImage ?? cardImage(product)
  const badge = getBadge(product.tags)
  const { min, max } = product.priceRange
  const soldOut = product.variants.every((v) => !v.availableForSale)

  return (
    <Link
      href={`/shop/${product.handle}${collectionHandle ? `?collection=${encodeURIComponent(collectionHandle)}` : ''}`}
      className="flex flex-col gap-2 group"
    >
      <div className="relative aspect-[4/5] bg-paper-2 overflow-hidden">
        {image && (
          <Image
            src={image.url}
            fill
            alt={image.altText}
            sizes={sizes ?? '(min-width:1200px) 25vw, (min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw'}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        )}
        {(badge || soldOut) && (
          <span className="absolute top-2 left-2 text-[10px] font-semibold bg-paper-2 uppercase text-ink px-2 py-1 rounded-full tracking-widest">
            {soldOut ? 'sold out' : badge}
          </span>
        )}
      </div>

      <div className="flex justify-between gap-2">
        <span className="font-semibold capitalize">{product.title}</span>
        <span className="text-sm font-medium whitespace-nowrap">
          {min.amount !== max.amount && <span className="text-muted text-xs mr-1">from</span>}
          {formatMoney(min)}
        </span>
      </div>

      <div className="flex justify-between items-center gap-2">
        {product.productType && <span className="text-xs text-muted capitalize">{product.productType}</span>}
        {product.colors.length > 1 && (
          <div className="flex gap-1" onMouseLeave={() => setHoverColor(null)}>
            {product.colors.map((c) => (
              <span
                key={c.name}
                title={c.name}
                onMouseEnter={() => setHoverColor(c.name)}
                className="w-3 h-3 rounded-full border border-line"
                style={getSwatchStyle(c)}
              />
            ))}
          </div>
        )}
      </div>
    </Link>
  )
}

export default ProductCard
