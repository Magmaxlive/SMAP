'use client'

import { useCart } from '@/context/CartContext'
import { ShoppingBag } from 'lucide-react'

const CartButton = ({ className = '' }: { className?: string }) => {
  const { itemCount, setCartOpen } = useCart()
  return (
    <button
      type="button"
      onClick={() => setCartOpen(true)}
      className={`capitalize flex items-center font-medium hover:underline underline-offset-8 cursor-pointer ${className}`}
      aria-label={`Open cart, ${itemCount} item${itemCount === 1 ? '' : 's'}`}
    >
      cart
      <span className="inline-flex min-w-5 h-5 px-1 bg-ink ml-1 justify-center text-xs items-center rounded-full text-paper">
        {itemCount}
      </span>
    </button>
  )
}

export default CartButton
