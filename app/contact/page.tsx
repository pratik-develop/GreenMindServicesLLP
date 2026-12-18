import { Suspense } from 'react'
import type { Metadata } from 'next'
import ContactForm from './ContactForm'
import { buildPageMetadata } from '@/lib/seo'

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact',
  description:
    'Get in touch with GreenMind Services LLP, Guwahati. Book a consultation on environmental compliance, EIA, waste management, monitoring, or ESG consultancy. Call +91 91810 18810 / 18811.',
  path: '/contact/',
})

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ContactForm />
    </Suspense>
  )
}
