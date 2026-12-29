// Client-safe predictive search (Storefront API). Never cached.

import { normalizeSearchResult, type RawSearchProduct } from './normalize'
import { PREDICTIVE_SEARCH } from './queries/search'
import { storefrontFetch } from './storefront'
import type { SearchResult } from './types'

export async function searchProducts(query: string, limit = 6): Promise<SearchResult[]> {
  const q = query.trim()
  if (!q) return []
  const data = await storefrontFetch<{ predictiveSearch: { products: RawSearchProduct[] } | null }>(
    PREDICTIVE_SEARCH,
    { query: q, limit },
  )
  return (data.predictiveSearch?.products ?? []).map(normalizeSearchResult)
}
