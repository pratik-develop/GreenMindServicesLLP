import type { Metadata } from 'next'
import ResourcesClient from './ResourcesClient'
import { buildPageMetadata } from '@/lib/seo'

export const metadata: Metadata = buildPageMetadata({
  title: 'Resources & Insights',
  description:
    'Practical guides, compliance checklists, and regulatory updates on EIA, Consent to Operate (CTO), waste management, and SEBI BRSR ESG reporting for Indian businesses.',
  path: '/resources/',
})

export default function ResourcesPage() {
  return <ResourcesClient />
}
