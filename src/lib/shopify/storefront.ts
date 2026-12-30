import { createStorefrontApiClient, type StorefrontApiClient } from '@shopify/storefront-api-client'
import { API_VERSION, getPublicConfig } from './config'

// Storefront API client with the PUBLIC token. Browser-safe: used for cart, search and live stock.
// Never cached by Next: these calls run in the browser.

let client: StorefrontApiClient | null = null

function getClient(): StorefrontApiClient {
  if (client) return client
  const { storeDomain, storefrontToken } = getPublicConfig()
  client = createStorefrontApiClient({ storeDomain, apiVersion: API_VERSION, publicAccessToken: storefrontToken })
  return client
}

export async function storefrontFetch<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  const { data, errors } = await getClient().request<T>(query, { variables })
  if (errors) {
    const detail = errors.graphQLErrors?.map((e) => e.message).join('; ') || errors.message
    throw new Error(`Shopify Storefront API: ${detail ?? 'request failed'}`)
  }
  if (!data) throw new Error('Shopify Storefront API returned no data')
  return data
}
