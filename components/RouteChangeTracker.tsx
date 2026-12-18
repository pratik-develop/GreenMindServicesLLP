"use client"

import { useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { trackPageView } from '@/lib/analytics'

export default function RouteChangeTracker() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    const query = searchParams?.toString()
    const url = pathname + (query ? `?${query}` : '')
    const timer = window.setTimeout(() => {
      trackPageView(url, document.title)
    }, 0)
    return () => window.clearTimeout(timer)
  }, [pathname, searchParams])

  return null
}
