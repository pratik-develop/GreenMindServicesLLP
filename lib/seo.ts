import type { Metadata } from 'next'
import { SITE_INFO, SITE_URL } from './site'

interface PageMetadataOptions {
  title: string
  description: string
  path: string
  absoluteTitle?: boolean
  ogType?: 'website' | 'article'
}

export function buildCanonicalPath(path: string): string {
  if (!path || path === '/') return '/'
  const normalized = path.startsWith('/') ? path : `/${path}`
  return normalized.endsWith('/') ? normalized : `${normalized}/`
}

export function buildPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  ogType = 'website',
}: PageMetadataOptions): Metadata {
  const canonicalPath = buildCanonicalPath(path)
  const fullUrl = `${SITE_URL}${canonicalPath}`
  const ogTitle = absoluteTitle ? title : `${title} — ${SITE_INFO.name}`
  const ogImageUrl = `/api/og?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}&type=${encodeURIComponent(ogType)}`

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: ogType,
      locale: 'en_IN',
      url: fullUrl,
      siteName: SITE_INFO.name,
      title: ogTitle,
      description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: ogTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description,
      images: [ogImageUrl],
      creator: '@greenmindllp',
    },
  }
}
