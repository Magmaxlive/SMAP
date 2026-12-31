import 'server-only'
import path from 'node:path'
import nodemailer, { type Transporter } from 'nodemailer'
import { z } from 'zod'
import { enquiryHtml, enquirySubject, enquiryText, LOGO_CID, type Enquiry } from './emails/enquiry'

export type { Enquiry }

// Sends through Resend's SMTP relay with Nodemailer. Holds the Resend API key, so server only.

const mailSchema = z.object({
  apiKey: z.string({ error: 'RESEND_API_KEY is missing' }).startsWith('re_', 'RESEND_API_KEY should start with re_'),
  // Must be an address on a domain verified in Resend, e.g. "SMAP website <hello@smap.co.nz>"
  from: z.string({ error: 'CONTACT_FROM_EMAIL is missing' }).min(3, 'CONTACT_FROM_EMAIL is missing'),
  // Where enquiries land. Comma-separate for several inboxes.
  to: z.string({ error: 'CONTACT_TO_EMAIL is missing' }).min(3, 'CONTACT_TO_EMAIL is missing'),
})

function getMailConfig() {
  const parsed = mailSchema.safeParse({
    apiKey: process.env.RESEND_API_KEY,
    from: process.env.CONTACT_FROM_EMAIL,
    to: process.env.CONTACT_TO_EMAIL,
  })
  if (!parsed.success) {
    throw new Error(`Mail config error: ${parsed.error.issues.map((i) => i.message).join('; ')}`)
  }
  return parsed.data
}

let transporter: Transporter | null = null

function getTransporter(apiKey: string): Transporter {
  // Reused between requests on a warm server instead of reconnecting every time
  transporter ??= nodemailer.createTransport({
    host: 'smtp.resend.com',
    port: 465,
    secure: true, // TLS from the first byte on 465
    auth: { user: 'resend', pass: apiKey }, // Resend's SMTP username is literally "resend"
  })
  return transporter
}

/** Emails a contact form enquiry to the team. Reply-To is the visitor, so "Reply" answers them directly. */
export async function sendEnquiry(enquiry: Enquiry): Promise<void> {
  const { apiKey, from, to } = getMailConfig()
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://smap.co.nz').replace(/\/$/, '')

  await getTransporter(apiKey).sendMail({
    from,
    to: to.split(',').map((a) => a.trim()),
    replyTo: { name: enquiry.name, address: enquiry.email },
    // Newlines in a subject are stripped by Nodemailer, so visitor input can't add headers
    subject: enquirySubject(enquiry),
    text: enquiryText(enquiry, siteUrl),
    html: enquiryHtml(enquiry, siteUrl),
    // Logo travels inside the email (inline, by Content-ID): shows even when testing on localhost,
    // and most email apps display it without "Display images". Bundled for Vercel in next.config.ts.
    attachments: [
      {
        filename: 'smap-logo.png',
        path: path.join(process.cwd(), 'public', 'images', 'smap_logo.png'),
        cid: LOGO_CID,
        contentDisposition: 'inline',
      },
    ],
  })
}
