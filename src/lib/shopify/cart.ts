// Client-safe cart calls (Storefront API, public token). Never cached.

import { normalizeCart, storefrontStockLimit, type RawCart } from './normalize'
import {
  CART_CREATE,
  CART_LINES_ADD,
  CART_LINES_REMOVE,
  CART_LINES_UPDATE,
  CART_SET_COUNTRY,
  GET_CART,
  GET_VARIANT_STOCK,
} from './queries/cart'
import { SHOP_COUNTRY } from './config'
import { storefrontFetch } from './storefront'
import type { Cart } from './types'

type UserError = { field: string[] | null; message: string; code: string | null }
type CartPayload = { cart: RawCart | null; userErrors: UserError[] }

/** Thrown when Shopify no longer knows the cart id (expired or completed). */
export class CartNotFoundError extends Error {}

function unwrap(payload: CartPayload): Cart {
  if (payload.userErrors.length) {
    const message = payload.userErrors.map((e) => e.message).join('; ')
    if (/cart.*exist/i.test(message)) {
      throw new CartNotFoundError(message)
    }
    throw new Error(message)
  }
  if (!payload.cart) throw new CartNotFoundError('Cart not found')
  return normalizeCart(payload.cart)
}

type LineInput = { merchandiseId: string; quantity: number }

export async function createCart(lines: LineInput[] = []): Promise<Cart> {
  const data = await storefrontFetch<{ cartCreate: CartPayload }>(CART_CREATE, { lines, country: SHOP_COUNTRY })
  return unwrap(data.cartCreate)
}

/** Moves a cart into the shop's market (e.g. one saved before the store currency changed). */
export async function setCartCountry(cartId: string): Promise<Cart> {
  const data = await storefrontFetch<{ cartBuyerIdentityUpdate: CartPayload }>(CART_SET_COUNTRY, {
    cartId,
    country: SHOP_COUNTRY,
  })
  return unwrap(data.cartBuyerIdentityUpdate)
}

/** Returns null if the cart has expired or been checked out. */
export async function getCart(id: string): Promise<Cart | null> {
  const data = await storefrontFetch<{ cart: RawCart | null }>(GET_CART, { id })
  return data.cart ? normalizeCart(data.cart) : null
}

export async function addToCart(cartId: string, lines: LineInput[]): Promise<Cart> {
  const data = await storefrontFetch<{ cartLinesAdd: CartPayload }>(CART_LINES_ADD, { cartId, lines })
  return unwrap(data.cartLinesAdd)
}

export async function updateCartLines(cartId: string, lines: { id: string; quantity: number }[]): Promise<Cart> {
  const data = await storefrontFetch<{ cartLinesUpdate: CartPayload }>(CART_LINES_UPDATE, { cartId, lines })
  return unwrap(data.cartLinesUpdate)
}

export async function removeCartLines(cartId: string, lineIds: string[]): Promise<Cart> {
  const data = await storefrontFetch<{ cartLinesRemove: CartPayload }>(CART_LINES_REMOVE, { cartId, lineIds })
  return unwrap(data.cartLinesRemove)
}

/** Live stock for one variant. quantityAvailable null = not tracked (unlimited). */
export async function getVariantStock(
  variantId: string,
): Promise<{ availableForSale: boolean; quantityAvailable: number | null } | null> {
  const data = await storefrontFetch<{
    node: { availableForSale: boolean; quantityAvailable: number | null } | null
  }>(GET_VARIANT_STOCK, { id: variantId })
  if (!data.node) return null
  const { availableForSale, quantityAvailable } = data.node
  return { availableForSale, quantityAvailable: storefrontStockLimit(availableForSale, quantityAvailable) }
}
