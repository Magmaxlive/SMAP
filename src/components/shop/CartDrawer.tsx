'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, X } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { getVariantStock } from '@/lib/shopify/cart'
import { getPublicConfig } from '@/lib/shopify/config'
import { formatMoney } from '@/lib/shopify/normalize'
import type { CartLine } from '@/lib/shopify/types'
import QuantityStepper from './QuantityStepper'

function checkoutHref(checkoutUrl: string) {
  const url = new URL(checkoutUrl)
  url.searchParams.set('return_to', getPublicConfig().siteUrl)
  return url.toString()
}

const Line = ({ line }: { line: CartLine }) => {
  const { updateItem, removeItem, loading, setCartOpen } = useCart()
  const [limit, setLimit] = useState<string | null>(null)

  const change = async (qty: number) => {
    setLimit(null)
    if (qty > line.quantity) {
      // Live stock check so the customer can't go past what's left
      const stock = await getVariantStock(line.variantId).catch(() => null)
      if (stock && (!stock.availableForSale || (stock.quantityAvailable !== null && qty > stock.quantityAvailable))) {
        setLimit(stock.availableForSale ? `Only ${stock.quantityAvailable} available` : 'Sold out')
        return
      }
    }
    await updateItem(line.id, qty)
  }

  const href = `/shop/${line.product.handle}${line.color ? `?color=${encodeURIComponent(line.color.toLowerCase())}` : ''}`

  return (
    <li className="grid grid-cols-[5rem_1fr] gap-4 py-5 border-b border-line">
      <Link href={href} onClick={() => setCartOpen(false)} className="relative aspect-[4/5] bg-paper-2">
        {line.product.image && (
          <Image src={line.product.image.url} alt={line.product.image.altText} fill sizes="80px" className="object-cover" />
        )}
      </Link>

      <div className="flex flex-col gap-2">
        <div className="flex justify-between gap-3">
          <Link href={href} onClick={() => setCartOpen(false)} className="font-semibold leading-tight hover:underline">
            {line.product.title}
            {line.color && <span className="text-muted font-medium"> — {line.color}</span>}
          </Link>
          <span className="text-sm font-medium whitespace-nowrap">
            {formatMoney({ ...line.price, amount: String(Number(line.price.amount) * line.quantity) })}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 mt-auto">
          <QuantityStepper size="sm" value={line.quantity} min={1} onChange={change} disabled={loading} />
          <button
            type="button"
            onClick={() => removeItem(line.id)}
            disabled={loading}
            className="text-xs text-muted underline underline-offset-4 hover:text-ink cursor-pointer disabled:opacity-40"
          >
            Remove
          </button>
        </div>
        {limit && <p className="text-xs text-muted">{limit}</p>}
      </div>
    </li>
  )
}

const CartDrawer = () => {
  const { cart, cartOpen, setCartOpen, cartWarning, clearWarning } = useCart()

  // Escape closes; lock page scroll while open
  useEffect(() => {
    if (!cartOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setCartOpen(false)
    document.addEventListener('keydown', onKey)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
    }
  }, [cartOpen, setCartOpen])

  const lines = cart?.lines ?? []

  return (
    <div className={`fixed inset-0 z-[60] ${cartOpen ? '' : 'pointer-events-none'}`} aria-hidden={!cartOpen}>
      <div
        onClick={() => setCartOpen(false)}
        className={`absolute inset-0 bg-ink/40 transition-opacity duration-300 ${cartOpen ? 'opacity-100' : 'opacity-0'}`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Cart"
        inert={!cartOpen}
        className={`absolute right-0 top-0 h-full w-full max-w-md bg-paper flex flex-col transition-transform duration-300 ease-out ${
          cartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-line">
          <h2 className="font-display font-black text-3xl tracking-tighter">
            Cart<span className="text-kraft">.</span>
          </h2>
          <button type="button" onClick={() => setCartOpen(false)} aria-label="Close cart" className="p-2 cursor-pointer">
            <X size={20} />
          </button>
        </div>

        {cartWarning && (
          <div className="mx-6 mt-4 flex justify-between gap-3 bg-yellow/60 text-ink text-sm px-4 py-3" role="status">
            <span>{cartWarning}</span>
            <button type="button" onClick={clearWarning} aria-label="Dismiss" className="cursor-pointer">
              <X size={14} />
            </button>
          </div>
        )}

        {lines.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-muted">Your cart is empty.</p>
            <Link
              href="/shop"
              onClick={() => setCartOpen(false)}
              className="flex gap-2 items-center bg-ink rounded-full hover:bg-mint p-3 px-4 text-sm font-medium text-paper hover:text-ink"
            >
              Shop the collection <ArrowRight size={18} />
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-6">
              {lines.map((l) => (
                <Line key={l.id} line={l} />
              ))}
            </ul>

            <div className="px-6 py-5 border-t border-ink flex flex-col gap-4">
              <div className="flex justify-between font-semibold">
                <span>Subtotal</span>
                <span>{cart && formatMoney(cart.subtotal)}</span>
              </div>
              <p className="text-xs text-muted">Shipping and taxes are calculated at checkout.</p>
              {cart && (
                <a
                  href={checkoutHref(cart.checkoutUrl)}
                  className="flex gap-2 justify-center items-center bg-ink rounded-full hover:bg-mint p-4 text-sm font-medium text-paper hover:text-ink"
                >
                  Checkout <ArrowRight size={18} />
                </a>
              )}
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

export default CartDrawer
