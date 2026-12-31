// Contact form email to the SMAP team. Plain strings, no framework: email clients (Gmail, Outlook,
// Apple Mail) need table layout and inline styles, and ignore <style> blocks, flexbox and web fonts.

export type Enquiry = { topic: string; name: string; email: string; message: string }

/** Content-ID of the logo attached to the email (see mail.ts), so it shows without loading a URL */
export const LOGO_CID = 'smap-logo'

// Brand colours (same values as globals.css)
const C = {
  paper: '#F4F4F1',
  paper2: '#EAE9E4',
  ink: '#1A1818',
  muted: '#6F6B66',
  kraft: '#B8895A',
  mint: '#73D8C9',
  line: '#DCDAD5',
}

const FONT = `-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif`

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

const receivedAt = () =>
  new Intl.DateTimeFormat('en-NZ', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Pacific/Auckland' }).format(new Date())

export function enquirySubject({ topic, name }: Enquiry) {
  return `[${topic}] New message from ${name}`
}

export function enquiryText({ topic, name, email, message }: Enquiry, siteUrl: string) {
  return [
    `New message from the SMAP website`,
    ``,
    `Topic: ${topic}`,
    `Name:  ${name}`,
    `Email: ${email}`,
    `Sent:  ${receivedAt()} (NZ time)`,
    ``,
    message,
    ``,
    `Reply to this email to answer ${name} directly.`,
    `Sent from the contact form at ${siteUrl}/contact`,
  ].join('\n')
}

export function enquiryHtml({ topic, name, email, message }: Enquiry, siteUrl: string) {
  const n = escapeHtml(name)
  const e = escapeHtml(email)
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: ${topic}`)}`
  const logo = `cid:${LOGO_CID}`

  const detail = (label: string, value: string) => `
    <tr>
      <td style="padding:12px 0;border-top:1px solid ${C.line};width:96px;font:600 11px/1.4 ${FONT};letter-spacing:1px;text-transform:uppercase;color:${C.muted};vertical-align:top">${label}</td>
      <td style="padding:12px 0;border-top:1px solid ${C.line};font:15px/1.4 ${FONT};color:${C.ink}">${value}</td>
    </tr>`

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light">
  <meta name="supported-color-schemes" content="light">
  <title>New message from ${n}</title>
</head>
<body style="margin:0;padding:0;background:${C.paper2};-webkit-text-size-adjust:100%">
  <!-- Inbox preview line -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0">${escapeHtml(topic)}: ${escapeHtml(message.slice(0, 120))}</div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.paper2}">
    <tr>
      <td align="center" style="padding:32px 16px">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px">

          <!-- Header -->
          <tr>
            <!-- Light header: the logo is a black badge on a transparent background -->
            <td style="background:#FFFFFF;padding:24px 32px">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td><img src="${logo}" width="96" alt="SMAP" style="display:block;border:0;height:auto;max-width:96px;font:900 24px ${FONT};color:${C.ink}"></td>
                  <td align="right" style="font:600 11px/1.4 ${FONT};letter-spacing:1.5px;text-transform:uppercase;color:${C.muted}">Website enquiry</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Kraft rule -->
          <tr><td style="height:4px;line-height:4px;font-size:0;background:${C.kraft}">&nbsp;</td></tr>

          <!-- Body -->
          <tr>
            <td style="background:${C.paper};padding:36px 32px 32px">
              <span style="display:inline-block;padding:6px 14px;border:1px solid ${C.ink};border-radius:999px;font:600 12px/1 ${FONT};color:${C.ink}">${escapeHtml(topic)}</span>

              <h1 style="margin:20px 0 4px;font:900 30px/1.1 ${FONT};letter-spacing:-0.5px;color:${C.ink}">${n} wrote in<span style="color:${C.kraft}">.</span></h1>
              <p style="margin:0 0 28px;font:14px/1.5 ${FONT};color:${C.muted}">${receivedAt()} NZ time</p>

              <!-- Message -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background:#FFFFFF;border-left:4px solid ${C.kraft};padding:20px 24px;font:16px/1.6 ${FONT};color:${C.ink};white-space:pre-wrap">${escapeHtml(message)}</td>
                </tr>
              </table>

              <!-- Details -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:28px;border-bottom:1px solid ${C.line}">
                ${detail('Name', n)}
                ${detail('Email', `<a href="mailto:${e}" style="color:${C.ink};text-decoration:underline">${e}</a>`)}
                ${detail('Topic', escapeHtml(topic))}
              </table>

              <!-- Reply button (bulletproof: a padded table cell, so Outlook keeps the shape) -->
              <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:32px">
                <tr>
                  <td style="background:${C.ink};border-radius:999px">
                    <a href="${replyHref}" style="display:inline-block;padding:14px 28px;font:600 15px/1 ${FONT};color:${C.paper};text-decoration:none">Reply to ${n} &rarr;</a>
                  </td>
                </tr>
              </table>
              <p style="margin:14px 0 0;font:13px/1.5 ${FONT};color:${C.muted}">Or just hit Reply: it goes straight to ${e}.</p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:20px 32px;font:12px/1.6 ${FONT};color:${C.muted}">
              Sent from the contact form at <a href="${siteUrl}/contact" style="color:${C.muted}">${escapeHtml(siteUrl.replace(/^https?:\/\//, ''))}/contact</a><br>
              SMAP &middot; live lightly.
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}
