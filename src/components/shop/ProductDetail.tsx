'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { formatMoney } from '@/lib/shopify/normalize'
import type { Media, Product, Variant } from '@/lib/shopify/types'
import ProductGallery from './ProductGallery'
import ColorSwatches from './ColorSwatches'
import QuantityStepper from './QuantityStepper'
import AddToCartButton from './AddToCartButton'
import ProductPerks from './ProductPerks'
import ProductFaqs from './ProductFaqs'
import Breadcrumbs from '../common/Breadcrumbs'
import { useCart } from '@/context/CartContext'

const COLOR_PARAM = 'color'

function defaultVariant(product: Product): Variant | null {
  return product.variants.find((v) => v.availableForSale) ?? product.variants[0] ?? null
}

/** Selected colour's image first, then media not tied to another colour. */
function galleryFor(product: Product, variant: Variant | null): Media[] {
  const otherColorImages = new Set(
    product.variants.filter((v) => v.color !== variant?.color && v.image).map((v) => v.image!.url),
  )
  const shared = product.media.filter((m) => !(m.type === 'image' && (otherColorImages.has(m.url) || m.url === variant?.image?.url)))
  return variant?.image ? [variant.image, ...shared] : shared
}

const ProductDetail = ({ product }: { product: Product }) => {
  const { getCartQty } = useCart()
  const [selectedColor, setSelectedColor] = useState<string | null>(() => defaultVariant(product)?.color ?? null)
  const [galleryIndex, setGalleryIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)

  // Pages are static, so the ?color= param is applied after hydration (shared links still work)
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get(COLOR_PARAM)
    if (!wanted) return
    const match = product.colors.find((c) => c.name.toLowerCase() === wanted.toLowerCase())
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-off sync from the URL on mount
    if (match) setSelectedColor(match.name)
  }, [product.colors])

  const variant = useMemo(
    () =>
      (selectedColor ? product.variants.find((v) => v.color === selectedColor) : null) ?? defaultVariant(product),
    [product, selectedColor],
  )
  const media = useMemo(() => galleryFor(product, variant), [product, variant])

  const selectColor = (color: string) => {
    setSelectedColor(color)
    setGalleryIndex(0)
    setQuantity(1)
    const url = new URL(window.location.href)
    url.searchParams.set(COLOR_PARAM, color.toLowerCase())
    window.history.replaceState(null, '', url)
  }

  const isAvailable = (color: string) => product.variants.some((v) => v.color === color && v.availableForSale)

  const remaining =
    variant?.quantityAvailable != null ? Math.max(variant.quantityAvailable - getCartQty(variant.id), 0) : null

  const specs = [
    { label: 'Dimensions', value: product.specs.dimensions },
    { label: 'Max load', value: product.specs.maxLoadKg != null ? `${product.specs.maxLoadKg} kg` : undefined },
    { label: 'Assembly', value: product.specs.assemblyTime },
    { label: 'Material', value: product.productType || undefined },
    { label: 'SKU', value: variant?.sku ?? undefined },
  ].filter((s): s is { label: string; value: string } => Boolean(s.value))

  const collection = product.collections[0]

  return (
    <>
   
    <div className="pt-8 pb-15 px-8">
      <div className="max-w-7xl mx-auto mb-8">
        <Breadcrumbs
          items={[
            { label: 'shop', link: '/shop' },
            { label: product.title },
          ]}
        />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 tablet:grid-cols-2 gap-12">
        <div className="tablet:sticky tablet:top-32 tablet:self-start">
          <ProductGallery media={media} index={galleryIndex} onIndexChange={setGalleryIndex} title={product.title} />
        </div>

        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            {/* eyebrow: the product's collection (falls back to its material) */}
            {collection ? (
              <Link
                href={`/collections/${collection.handle}`}
                className="uppercase text-xs text-muted tracking-wider font-semibold hover:text-ink w-fit"
              >
                {collection.title}
              </Link>
            ) : product.productType ? (
              <span className="uppercase text-xs text-muted tracking-wider font-semibold">{product.productType}</span>
            ) : null}
            <h1 className="font-display font-black text-[clamp(2.75rem,6vw,4.7rem)] leading-none tracking-tighter">
              {product.title}
              <span className="text-kraft">.</span>
            </h1>

            {variant && (
              <div className="flex items-baseline gap-3 text-xl font-semibold">
                <span>{formatMoney(variant.price)}</span>
                {variant.compareAtPrice && (
                  <s className="text-muted font-medium text-base">{formatMoney(variant.compareAtPrice)}</s>
                )}
              </div>
            )}
          </div>

          <ColorSwatches
            colors={product.colors}
            selected={variant?.color ?? null}
            isAvailable={isAvailable}
            onSelect={selectColor}
          />

          <div className="flex flex-col gap-4">
            {variant?.availableForSale && (
              <div className="flex items-center gap-4">
                <QuantityStepper
                  value={quantity}
                  onChange={setQuantity}
                  max={remaining !== null ? Math.max(remaining, 1) : null}
                />
                {remaining !== null && remaining <= 5 && remaining > 0 && (
                  <span className="text-sm text-muted">Only {remaining} left</span>
                )}
              </div>
            )}
            <AddToCartButton variant={variant} quantity={quantity} onAdded={() => setQuantity(1)} />
          </div>

          

          {product.descriptionHtml && (
            <div
              className="text-ink max-w-prose [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-4 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:underline [&_strong]:font-semibold [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mb-3 [&_h3]:font-semibold [&_h3]:mb-2"
              // Written by the shop owner in Shopify admin
              dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
            />
          )}

          {specs.length > 0 && (
            <dl className="border-t border-ink">
              {specs.map((s) => (
                <div key={s.label} className="grid grid-cols-[8rem_1fr] gap-4 py-3 border-b border-line text-sm">
                  <dt className="text-muted font-medium">{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      
    </div>

    {/* full-width perks row under the gallery + details grid */}
      <div className="px-8 py-15 bg-paper-2">
          <div className="max-w-7xl mx-auto">
        <ProductPerks />
      </div>
      </div>
      

      <div className="px-8 py-15">
        <div className="max-w-7xl mx-auto">
          <ProductFaqs />
        </div>
      </div>
     </>
  )
}

export default ProductDetail
