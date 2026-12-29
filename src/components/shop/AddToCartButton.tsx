'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import type { Variant } from '@/lib/shopify/types'

type Props = { variant: Variant | null; quantity: number; onAdded?: () => void }

const AddToCartButton = ({ variant, quantity, onAdded }: Props) => {
  const { addItem, loading, getCartQty } = useCart()
  const [error, setError] = useState<string | null>(null)

  const inCart = variant ? getCartQty(variant.id) : 0
  const max = variant?.quantityAvailable ?? null
  const soldOut = !variant || !variant.availableForSale || (max !== null && max <= 0)
  const overStock = max !== null && inCart + quantity > max

  const handleClick = async () => {
    if (!variant || soldOut || overStock) return
    setError(null)
    const result = await addItem(variant.id, quantity)
    if (result.ok) onAdded?.()
    else setError(result.message)
  }

  const label = soldOut ? 'Sold out' : loading ? 'Adding…' : 'Add to cart'

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={handleClick}
        disabled={soldOut || overStock || loading}
        className="flex gap-2 justify-center items-center w-full sm:w-fit bg-ink rounded-full hover:bg-mint p-4 px-8 text-sm font-medium text-paper hover:text-ink cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-ink disabled:hover:text-paper"
      >
        {label} {!soldOut && <ArrowRight strokeWidth={2} size={18} />}
      </button>

      {overStock && !soldOut && (
        <p className="text-sm text-muted">
          {inCart > 0 ? `You have ${inCart} in your cart. ` : ''}Only {max} available.
        </p>
      )}
      {error && (
        <p className="text-sm text-red-700" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export default AddToCartButton
