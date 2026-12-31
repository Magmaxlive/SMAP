import { ContactSchema } from '@/schemas/contactFormSchema'
import { sendEnquiry } from '@/lib/mail'

// Nodemailer needs Node APIs (net/tls), so keep this route off the edge runtime
export const runtime = 'nodejs'

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid request' }, { status: 400 })
  }

  // Honeypot: a hidden field people never see. Bots fill it in; pretend it worked and send nothing.
  if (typeof body.company === 'string' && body.company.trim() !== '') {
    return Response.json({ ok: true })
  }

  // Never trust the browser's validation: check again with the same schema
  const parsed = ContactSchema.safeParse(body)
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0]?.message ?? 'Please check the form' }, { status: 400 })
  }

  try {
    await sendEnquiry(parsed.data)
    return Response.json({ ok: true })
  } catch (e) {
    // Full reason in the server logs; the visitor gets a plain message
    console.error('[contact] sending failed', e)
    return Response.json(
      { error: 'Sorry, your message couldn’t be sent. Please try again, or email us directly.' },
      { status: 500 },
    )
  }
}
