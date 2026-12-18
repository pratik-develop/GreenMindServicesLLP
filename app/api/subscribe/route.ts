import { NextRequest, NextResponse } from 'next/server'
import { addSubscriber, sendNewsletterWelcome } from '@/lib/email'
import { checkRateLimit, isAllowedOrigin } from '@/lib/security'

export const runtime = 'edge'

const MAX_BODY_BYTES = 2_000
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateSubscribe(body: Record<string, unknown>): string | null {
  const { email, firstName } = body

  if (typeof email !== 'string' || !EMAIL_RE.test(email.trim())) {
    return 'A valid email address is required.'
  }
  if (typeof firstName === 'string' && firstName.trim().length > 100) {
    return 'First name is too long.'
  }

  return null
}

export async function POST(request: NextRequest) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  if (!checkRateLimit(request, 'subscribe', 5, 60_000)) {
    return NextResponse.json(
      { error: 'Too many requests. Please wait a minute and try again.' },
      { status: 429 }
    )
  }

  const contentLength = request.headers.get('content-length')
  if (contentLength && parseInt(contentLength, 10) > MAX_BODY_BYTES) {
    return NextResponse.json({ error: 'Request payload too large.' }, { status: 413 })
  }

  let body: Record<string, unknown>
  try {
    const raw = await request.text()
    if (raw.length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'Request payload too large.' }, { status: 413 })
    }
    body = JSON.parse(raw) as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: 'Invalid JSON.' }, { status: 400 })
  }

  const honeypot = body.gm_verify_check
  if (typeof honeypot === 'string' && honeypot.trim().length > 0) {
    return NextResponse.json({ success: true })
  }

  const validationError = validateSubscribe(body)
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 422 })
  }

  const email = String(body.email).trim().toLowerCase()
  const firstName = typeof body.firstName === 'string' ? body.firstName.trim() || null : null

  const subscription = await addSubscriber(email)
  if (!subscription.success) {
    return NextResponse.json({ error: subscription.error || 'Subscription failed.' }, { status: 503 })
  }

  const welcome = await sendNewsletterWelcome({ email, firstName })
  if (welcome.error) {
    console.error('[subscribe] Welcome email failed:', welcome.error)
  }

  return NextResponse.json({ success: true }, { status: 200 })
}
