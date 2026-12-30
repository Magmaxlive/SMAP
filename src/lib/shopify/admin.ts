import 'server-only'
import { z } from 'zod'
import { API_VERSION, getPublicConfig } from './config'

// Admin GraphQL client. Holds the client secret, so it must never reach the browser:
// the 'server-only' import above makes any client import a build error.

const serverSchema = z.object({
  clientId: z.string({ error: 'SHOPIFY_CLIENT_ID is missing' }).min(1, 'SHOPIFY_CLIENT_ID is missing'),
  clientSecret: z.string({ error: 'SHOPIFY_CLIENT_SECRET is missing' }).min(1, 'SHOPIFY_CLIENT_SECRET is missing'),
})

function getServerConfig() {
  const parsed = serverSchema.safeParse({
    clientId: process.env.SHOPIFY_CLIENT_ID,
    clientSecret: process.env.SHOPIFY_CLIENT_SECRET,
  })
  if (!parsed.success) {
    throw new Error(`Shopify config error: ${parsed.error.issues.map((i) => i.message).join('; ')}`)
  }
  return parsed.data
}

// ---- Access token (client_credentials grant), cached in module memory ----

let token: { value: string; expiresAt: number } | null = null
let pendingToken: Promise<string> | null = null

async function requestToken(): Promise<string> {
  const { storeDomain } = getPublicConfig()
  const { clientId, clientSecret } = getServerConfig()

  const res = await fetch(`https://${storeDomain}/admin/oauth/access_token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'client_credentials', client_id: clientId, client_secret: clientSecret }),
    cache: 'no-store',
  })
  if (!res.ok) {
    // Shopify answers OAuth errors with an HTML page; its <title> holds the reason (e.g. app_not_installed)
    const body = await res.text()
    const reason = body.match(/<title>([^<]*)<\/title>/i)?.[1]?.trim() ?? body.slice(0, 300)
    throw new Error(`Shopify admin token request failed: ${res.status} ${reason}`)
  }

  const json = (await res.json()) as { access_token: string; expires_in: number }
  // Refresh 5 minutes before Shopify expires it
  token = { value: json.access_token, expiresAt: Date.now() + (json.expires_in - 300) * 1000 }
  return token.value
}

export async function getAdminToken(): Promise<string> {
  if (token && Date.now() < token.expiresAt) return token.value
  // Share one in-flight request between concurrent callers (e.g. parallel page renders)
  pendingToken ??= requestToken().finally(() => {
    pendingToken = null
  })
  return pendingToken
}

// ---- GraphQL ----

type ThrottleStatus = { maximumAvailable: number; currentlyAvailable: number; restoreRate: number }
type GraphQLResponse<T> = {
  data?: T
  errors?: { message: string; extensions?: { code?: string } }[]
  extensions?: { cost?: { requestedQueryCost?: number; throttleStatus?: ThrottleStatus } }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

// Builds render many pages at once, so throttling is expected there: wait and retry a few times
const MAX_THROTTLE_RETRIES = 6

/**
 * How long until Shopify's points bucket holds enough for this query again.
 * Shopify charges the requested cost up front and refills restoreRate points a second.
 */
function throttleDelay(json: GraphQLResponse<unknown> | null, attempt: number): number {
  const cost = json?.extensions?.cost
  const status = cost?.throttleStatus
  const needed =
    status && cost.requestedQueryCost
      ? Math.ceil(((cost.requestedQueryCost - status.currentlyAvailable) / status.restoreRate) * 1000)
      : 1000 * 2 ** attempt
  // Jitter so pages that were throttled together don't all retry in the same instant
  return Math.min(Math.max(needed, 1000), 20_000) + Math.random() * 1000
}

/**
 * POST a query to the Admin GraphQL API.
 * Not cached on its own: callers in products.ts wrap it in unstable_cache with tags.
 * Retries once on an expired/revoked token, and up to MAX_THROTTLE_RETRIES times when throttled.
 */
export async function adminFetch<T>(
  query: string,
  variables?: Record<string, unknown>,
  attempt = 0,
  tokenRetried = false,
): Promise<T> {
  const { storeDomain } = getPublicConfig()

  const res = await fetch(`https://${storeDomain}/admin/api/${API_VERSION}/graphql.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Shopify-Access-Token': await getAdminToken() },
    body: JSON.stringify({ query, variables }),
  })

  if (res.status === 401 && !tokenRetried) {
    token = null
    return adminFetch<T>(query, variables, attempt, true)
  }
  if (res.status === 429 && attempt < MAX_THROTTLE_RETRIES) {
    const retryAfter = Number(res.headers.get('Retry-After'))
    await sleep(retryAfter > 0 ? retryAfter * 1000 : throttleDelay(null, attempt))
    return adminFetch<T>(query, variables, attempt + 1, tokenRetried)
  }
  if (!res.ok) throw new Error(`Shopify Admin API ${res.status}: ${await res.text()}`)

  const json = (await res.json()) as GraphQLResponse<T>
  if (json.errors?.length) {
    const throttled = json.errors.some((e) => e.extensions?.code === 'THROTTLED')
    if (throttled && attempt < MAX_THROTTLE_RETRIES) {
      await sleep(throttleDelay(json, attempt))
      return adminFetch<T>(query, variables, attempt + 1, tokenRetried)
    }
    throw new Error(`Shopify Admin API: ${json.errors.map((e) => e.message).join('; ')}`)
  }
  if (!json.data) throw new Error('Shopify Admin API returned no data')
  return json.data
}
