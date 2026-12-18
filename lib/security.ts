import { NextRequest } from 'next/server'

const DEFAULT_ALLOWED_ORIGINS = [
  'https://www.greenmindservices.in',
  'https://greenmindservices.in',
  'https://green-mind-services-llp.vercel.app',
]

function getAllowedOrigins(): Set<string> {
  const raw = process.env.ALLOWED_ORIGINS
  const list = raw
    ? raw
        .split(',')
        .map((o) => o.trim().toLowerCase())
        .filter(Boolean)
    : DEFAULT_ALLOWED_ORIGINS

  const normalized = new Set<string>()
  for (const item of list) {
    try {
      normalized.add(new URL(item).origin.toLowerCase())
    } catch {
      // Ignore malformed origin entries
    }
  }
  return normalized
}

export function isAllowedOrigin(request: NextRequest): boolean {
  const secFetchSite = (request.headers.get('sec-fetch-site') || '').toLowerCase()
  if (secFetchSite === 'cross-site') {
    return false
  }

  const originHeader = request.headers.get('origin')
  const refererHeader = request.headers.get('referer')
  const candidate = originHeader || refererHeader

  // Browser POSTs should include Origin or Referer; allow non-browser only if not cross-site
  if (!candidate) {
    return process.env.NODE_ENV === 'development'
  }

  let candidateOrigin: string
  try {
    candidateOrigin = new URL(candidate).origin.toLowerCase()
  } catch {
    return false
  }

  const isLocalhost =
    candidateOrigin.startsWith('http://localhost:') ||
    candidateOrigin === 'http://localhost' ||
    candidateOrigin.startsWith('http://127.0.0.1:') ||
    candidateOrigin === 'http://127.0.0.1'

  if (isLocalhost && process.env.NODE_ENV !== 'production') {
    return true
  }

  const allowed = getAllowedOrigins()
  return allowed.has(candidateOrigin)
}

interface RateBucket {
  count: number
  resetAt: number
}

const rateStore = new Map<string, RateBucket>()

export function checkRateLimit(
  request: NextRequest,
  keyPrefix: string,
  limit = 5,
  windowMs = 60_000
): boolean {
  const now = Date.now()
  if (rateStore.size > 500) {
    for (const [key, bucket] of Array.from(rateStore.entries())) {
      if (bucket.resetAt <= now) rateStore.delete(key)
    }
  }

  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'
  const key = `${keyPrefix}:${ip}`
  const existing = rateStore.get(key)

  if (!existing || existing.resetAt <= now) {
    rateStore.set(key, { count: 1, resetAt: now + windowMs })
    return true
  }

  if (existing.count >= limit) {
    return false
  }

  existing.count += 1
  return true
}
