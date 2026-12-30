'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  addToCart,
  CartNotFoundError,
  createCart,
  getCart,
  removeCartLines,
  setCartCountry,
  updateCartLines,
} from '@/lib/shopify/cart'
import { SHOP_COUNTRY } from '@/lib/shopify/config'
import type { Cart } from '@/lib/shopify/types'

const STORAGE_KEY = 'smap_cart_id'

type Result = { ok: true } | { ok: false; message: string }

type CartContextValue = {
  cart: Cart | null
  cartOpen: boolean
  setCartOpen: (open: boolean) => void
  addItem: (variantId: string, quantity?: number) => Promise<Result>
  updateItem: (lineId: string, quantity: number) => Promise<Result>
  removeItem: (lineId: string) => Promise<Result>
  loading: boolean
  itemCount: number
  getCartQty: (variantId: string) => number
  cartWarning: string | null
  clearWarning: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

const errorMessage = (e: unknown) => (e instanceof Error ? e.message : 'Something went wrong. Please try again.')

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCartState] = useState<Cart | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [cartWarning, setCartWarning] = useState<string | null>(null)

  const setCart = useCallback((next: Cart | null) => {
    setCartState(next)
    if (next) localStorage.setItem(STORAGE_KEY, next.id)
    else localStorage.removeItem(STORAGE_KEY)
  }, [])

  // Restore the saved cart. Shopify returns null for expired/checked-out carts: forget the id then.
  useEffect(() => {
    const id = localStorage.getItem(STORAGE_KEY)
    if (!id) return
    getCart(id)
      // A cart from another market (e.g. saved before the store currency changed) shows everything as sold out
      .then((c) => (c && c.countryCode !== SHOP_COUNTRY ? setCartCountry(c.id) : c))
      .then((c) => setCart(c))
      .catch((e) => console.error('[cart] restore failed', e))
  }, [setCart])

  const getCartQty = useCallback(
    (variantId: string) =>
      cart?.lines.filter((l) => l.variantId === variantId).reduce((sum, l) => sum + l.quantity, 0) ?? 0,
    [cart],
  )

  const addItem = useCallback(
    async (variantId: string, quantity = 1): Promise<Result> => {
      setLoading(true)
      setCartWarning(null)
      const before = getCartQty(variantId)
      const lines = [{ merchandiseId: variantId, quantity }]
      try {
        let next: Cart
        if (!cart) {
          // Lazy create: the first add creates the cart with the line in one request
          next = await createCart(lines)
        } else {
          try {
            next = await addToCart(cart.id, lines)
          } catch (e) {
            // Expired cart: start a fresh one and retry once
            if (!(e instanceof CartNotFoundError)) throw e
            next = await createCart(lines)
          }
        }
        setCart(next)

        const after = next.lines.filter((l) => l.variantId === variantId).reduce((s, l) => s + l.quantity, 0)
        if (after === 0 || (cart && after <= before && next.id === cart.id)) {
          return { ok: false, message: 'Sorry, this colour is out of stock.' }
        }
        if (after < before + quantity) {
          setCartWarning(`Only ${after} available, so we've added what's left.`)
        }
        setCartOpen(true)
        return { ok: true }
      } catch (e) {
        return { ok: false, message: errorMessage(e) }
      } finally {
        setLoading(false)
      }
    },
    [cart, getCartQty, setCart],
  )

  const runLineMutation = useCallback(
    async (mutate: (cartId: string) => Promise<Cart>, lineId: string, requested: number): Promise<Result> => {
      if (!cart) return { ok: false, message: 'Your cart is empty.' }
      setLoading(true)
      setCartWarning(null)
      try {
        const next = await mutate(cart.id)
        setCart(next)
        const line = next.lines.find((l) => l.id === lineId)
        if (requested > 0 && !line) {
          setCartWarning('An item was removed from your cart because it sold out.')
        } else if (line && line.quantity < requested) {
          setCartWarning(`Only ${line.quantity} available, so we've updated your cart.`)
        }
        return { ok: true }
      } catch (e) {
        if (e instanceof CartNotFoundError) {
          setCart(null)
          setCartWarning('Your cart expired, so we started a new one.')
          return { ok: false, message: 'Your cart expired.' }
        }
        return { ok: false, message: errorMessage(e) }
      } finally {
        setLoading(false)
      }
    },
    [cart, setCart],
  )

  const updateItem = useCallback(
    (lineId: string, quantity: number) =>
      quantity <= 0
        ? runLineMutation((id) => removeCartLines(id, [lineId]), lineId, 0)
        : runLineMutation((id) => updateCartLines(id, [{ id: lineId, quantity }]), lineId, quantity),
    [runLineMutation],
  )

  const removeItem = useCallback(
    (lineId: string) => runLineMutation((id) => removeCartLines(id, [lineId]), lineId, 0),
    [runLineMutation],
  )

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      cartOpen,
      setCartOpen,
      addItem,
      updateItem,
      removeItem,
      loading,
      itemCount: cart?.totalQuantity ?? 0,
      getCartQty,
      cartWarning,
      clearWarning: () => setCartWarning(null),
    }),
    [cart, cartOpen, addItem, updateItem, removeItem, loading, getCartQty, cartWarning],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}
