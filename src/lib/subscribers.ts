import 'server-only'

// Newsletter subscribers. Everything provider-specific lives in this one file: to move to
// Klaviyo, Mailchimp, Brevo or another tool later, rewrite addSubscriber() and nothing else.
//
// Current provider: Resend Contacts (https://resend.com/docs/api-reference/contacts/create-contact).
// Export the list any time from Resend → Contacts → Export (CSV), unsubscribes included.

export type SubscriberSource = 'footer'

export type NewSubscriber = {
  email: string
  /** Where they signed up, kept as proof of consent */
  source: SubscriberSource
}

const API = 'https://api.resend.com'

// Contacts need a Full access key. Kept separate from RESEND_API_KEY (Sending access, contact form)
// so the key that sends mail can't edit the list, and vice versa.
function getKey(): string {
  const key = process.env.RESEND_CONTACTS_API_KEY
  if (!key?.startsWith('re_')) {
    throw new Error('Subscriber config error: RESEND_CONTACTS_API_KEY is missing (Resend → API Keys, Full access)')
  }
  return key
}

async function resend(method: string, path: string, key: string, body?: unknown) {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: 'no-store',
  })
  const data = (await res.json().catch(() => ({}))) as { message?: string; name?: string }
  return { ok: res.ok, status: res.status, data }
}

// Resend only accepts custom properties that exist on the account. Create them once per server
// instance; "already exists" answers are fine.
const PROPERTIES = [
  { key: 'source', type: 'string', fallback_value: 'unknown' },
  { key: 'signed_up_at', type: 'string', fallback_value: '' },
] as const

let propertiesReady: Promise<void> | null = null

function ensureProperties(key: string): Promise<void> {
  propertiesReady ??= Promise.all(PROPERTIES.map((p) => resend('POST', '/contact-properties', key, p)))
    .then(() => undefined)
    .catch((e) => {
      propertiesReady = null // try again on the next sign-up
      throw e
    })
  return propertiesReady
}

/**
 * Adds someone to the newsletter list, or re-subscribes them if they're already on it
 * (submitting the form again is fresh consent). Throws if the provider refuses.
 */
export async function addSubscriber({ email, source }: NewSubscriber): Promise<void> {
  const key = getKey()
  await ensureProperties(key)

  const properties = { source, signed_up_at: new Date().toISOString() }

  const created = await resend('POST', '/contacts', key, { email, unsubscribed: false, properties })
  if (created.ok) return

  // Auth, rate-limit and server errors: no point trying the update
  if ([401, 403, 429].includes(created.status) || created.status >= 500) {
    throw new Error(`Resend refused the contact (${created.status}): ${created.data.message ?? created.data.name ?? 'unknown error'}`)
  }

  // Most likely already a contact: subscribe them again, keeping their original sign-up date
  const updated = await resend('PATCH', `/contacts/${encodeURIComponent(email)}`, key, {
    unsubscribed: false,
    properties: { source },
  })
  if (!updated.ok) {
    throw new Error(
      `Resend refused the contact (create ${created.status}: ${created.data.message ?? '?'}; update ${updated.status}: ${updated.data.message ?? '?'})`,
    )
  }
}
