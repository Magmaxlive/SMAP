import { createHmac, timingSafeEqual } from 'node:crypto'
import { revalidateTag } from 'next/cache'
import { TAGS } from '@/lib/shopify/tags'

// Shopify webhook → cache refresh. Subscribe these topics to https://<site>/api/revalidate:
// products/create|update|delete, inventory_levels/update, collections/create|update|delete

function verifyHmac(rawBody: string, header: string | null, secret: string): boolean {
  if (!header) return false
  const expected = createHmac('sha256', secret).update(rawBody, 'utf8').digest()
  const received = Buffer.from(header, 'base64')
  return received.length === expected.length && timingSafeEqual(received, expected)
}

function tagsFor(topic: string, payload: { handle?: string }): string[] {
  const handle = typeof payload.handle === 'string' ? payload.handle : null

  if (topic.startsWith('products/')) {
    // products/delete only sends the id, so the broad tags do the work there
    return [TAGS.products, TAGS.collections, ...(handle ? [TAGS.product(handle)] : [])]
  }
  if (topic.startsWith('inventory_levels/') || topic.startsWith('inventory_items/')) {
    // No product handle in the payload: refresh all product data
    return [TAGS.products]
  }
  if (topic.startsWith('collections/')) {
    return [TAGS.collections, ...(handle ? [TAGS.collection(handle)] : [])]
  }
  return []
}

export async function POST(request: Request) {
  const secret = process.env.SHOPIFY_WEBHOOK_SECRET
  // Fail closed: without a secret we can't tell Shopify from anyone else
  if (!secret) {
    console.error('[revalidate] SHOPIFY_WEBHOOK_SECRET is not set; rejecting webhook')
    return Response.json({ error: 'Webhook secret not configured' }, { status: 500 })
  }

  // HMAC is computed over the exact raw body, so read it as text before parsing
  const rawBody = await request.text()
  if (!verifyHmac(rawBody, request.headers.get('x-shopify-hmac-sha256'), secret)) {
    return Response.json({ error: 'Invalid signature' }, { status: 401 })
  }

  const topic = request.headers.get('x-shopify-topic') ?? ''
  let payload: { handle?: string } = {}
  try {
    payload = JSON.parse(rawBody)
  } catch {
    // Signed but not JSON: still fine to revalidate broadly by topic
  }

  const tags = tagsFor(topic, payload)
  // expire: 0 so the next visitor gets fresh prices and stock, not a stale copy
  for (const tag of tags) revalidateTag(tag, { expire: 0 })

  // Always 200 for a verified webhook, otherwise Shopify retries and eventually removes the subscription
  return Response.json({ revalidated: tags, topic })
}
