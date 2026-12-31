import { emailSchema } from '@/schemas/emailSchema'
import { addSubscriber } from '@/lib/subscribers'

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid request' }, { status: 400 })
  }

  // Honeypot: hidden from people, bots fill it in. Pretend it worked and save nothing.
  if (typeof body.company === 'string' && body.company.trim() !== '') {
    return Response.json({ ok: true })
  }

  const parsed = emailSchema.safeParse({ email: typeof body.email === 'string' ? body.email.trim().toLowerCase() : body.email })
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0]?.message ?? 'Please enter a valid email address' }, { status: 400 })
  }

  try {
    await addSubscriber({ email: parsed.data.email, source: 'footer' })
    // Same answer for new and existing subscribers, so the form can't be used to check who's on the list
    return Response.json({ ok: true })
  } catch (e) {
    console.error('[subscribe] failed', e)
    return Response.json({ error: 'Sorry, we couldn’t sign you up just now. Please try again.' }, { status: 500 })
  }
}
