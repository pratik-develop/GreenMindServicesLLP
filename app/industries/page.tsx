import type { Metadata } from 'next'
import IndustriesGrid from './IndustriesGrid'
import { buildPageMetadata } from '@/lib/seo'

export const metadata: Metadata = buildPageMetadata({
  title: 'Industries We Serve',
  description:
    'Environmental compliance, EIA, waste management, and ESG advisory across manufacturing, infrastructure, healthcare, agribusiness, government, and MSMEs in Northeast India.',
  path: '/industries/',
})

export default function IndustriesPage() {
  return <IndustriesGrid />
}
