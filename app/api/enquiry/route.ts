import { NextRequest, NextResponse } from 'next/server'
import { getDb } from '@/lib/db'
import { sendEnquiryConfirmation, sendEnquiryAlert } from '@/lib/email'
import { enquiries } from '@/lib/schema'
import { checkRateLimit, isAllowedOrigin } from '@/lib/security'

export const runtime = 'edge'

const MAX_BODY_BYTES = 10_000
const MAX_MESSAGE_LEN = 5_000

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^[+\d\s\-().]{7,30}$/

function validateEnquiry(body: Record<string, unknown>): string | null {
  const { name, email, message, phone } = body

  if (typeof name !== 'string' || name.trim().length < 1) return 'Name is required.'
  if (name.trim().length > 150) return 'Name is too long.'
  if (typeof email !== 'string' || !EMAIL_RE.test(email.trim())) {
    return 'A valid email address is required.'
  }
  if (typeof message !== 'string' || message.trim().length < 1) return 'Message is required.'
  if (message.length > MAX_MESSAGE_LEN) {
    return `Message must be ${MAX_MESSAGE_LEN.toLocaleString()} characters or fewer.`
  }
  if (phone && typeof phone === 'string' && phone.trim() && !PHONE_RE.test(phone.trim())) {
    return 'Phone number format is invalid.'
  }

  return null
}

export async function POST(request: NextRequest) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  if (!checkRateLimit(request, 'enquiry', 5, 60_000)) {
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

  // Honeypot
  const honeypot = body.gm_verify_check
  if (typeof honeypot === 'string' && honeypot.trim().length > 0) {
    return NextResponse.json({ success: true })
  }

  const validationError = validateEnquiry(body)
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 422 })
  }

  const name = String(body.name).trim()
  const email = String(body.email).trim().toLowerCase()
  const message = String(body.message).trim()
  const organisation =
    typeof body.organisation === 'string' ? body.organisation.trim() || null : null
  const phone = typeof body.phone === 'string' ? body.phone.trim() || null : null
  const service = typeof body.service === 'string' ? body.service.trim() || null : null
  const source = typeof body.source === 'string' ? body.source.trim().slice(0, 100) || null : null
  const utmCampaign =
    typeof body.utm_campaign === 'string' ? body.utm_campaign.trim().slice(0, 150) || null : null
  const utmMedium =
    typeof body.utm_medium === 'string' ? body.utm_medium.trim().slice(0, 80) || null : null
  const utmSource =
    typeof body.utm_source === 'string' ? body.utm_source.trim().slice(0, 100) || null : null

  let savedId: string | null = null
  let dbSaved = false
  try {
    const db = getDb()
    const [row] = await db
      .insert(enquiries)
      .values({
        fullName: name,
        organisation,
        email,
        phone,
        serviceSlug: service,
        message,
        source,
        utmCampaign,
        utmMedium,
        utmSource,
      })
      .returning({ id: enquiries.id })
    savedId = row?.id ?? null
    dbSaved = true
  } catch (dbError) {
    console.error('[enquiry] DB insert error:', dbError)
  }

  let alertDelivered = false
  try {
    const [confirmation, alert] = await Promise.all([
      sendEnquiryConfirmation({
        name,
        organisation,
        email,
        phone,
        service,
        message,
        source,
        utmCampaign,
        utmMedium,
        utmSource,
      }),
      sendEnquiryAlert({
        name,
        organisation,
        email,
        phone,
        service,
        message,
        source,
        utmCampaign,
        utmMedium,
        utmSource,
      }),
    ])
    if (confirmation.error) {
      console.error(
        `[enquiry] Confirmation email failed (enquiry_id=${savedId}):`,
        confirmation.error
      )
    }
    if (alert.error) {
      console.error(`[enquiry] Admin alert email failed (enquiry_id=${savedId}):`, alert.error)
    } else if (alert.id) {
      alertDelivered = true
    }
  } catch (emailError) {
    console.error(`[enquiry] Email send error (enquiry_id=${savedId}):`, emailError)
  }

  if (!dbSaved && !alertDelivered) {
    return NextResponse.json(
      {
        error:
          'We could not process your enquiry right now. Please email enquiries@greenmindservices.in or call +91 91810 18810.',
      },
      { status: 503 }
    )
  }

  return NextResponse.json({ success: true }, { status: 200 })
}
