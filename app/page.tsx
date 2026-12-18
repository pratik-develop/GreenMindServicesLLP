import Image from 'next/image'
import Link from 'next/link'
import TrackedLink from '@/components/TrackedLink'
import SectionReveal from '@/components/SectionReveal'
import { services } from '@/lib/data/services'
import { blogArticles } from '@/lib/data/blog'
import { buildPageMetadata } from '@/lib/seo'
import { CLIENT_TESTIMONIALS, COMPANY_STATS, SITE_INFO, SITE_URL } from '@/lib/site'
import CtaButton from '@/components/CtaButton'
import RegulatorySnapshot from '@/components/RegulatorySnapshot'
import ObligationFinder from '@/components/ObligationFinder'
import TestimonialsCarousel from '@/components/TestimonialsCarousel'
import FaqAccordion from '@/components/FaqAccordion'
import BlogCard from '@/components/BlogCard'
import StatsGrid from '@/components/StatsGrid'
import ComplianceQuiz from '@/components/ComplianceQuiz'
import PageCta from '@/components/PageCta'
import { ArrowRight, MapPin } from 'lucide-react'

export const metadata = buildPageMetadata({
  title: 'GreenMind Services LLP — Environmental & Compliance Consultants, Guwahati',
  description:
    'GreenMind Services LLP — expert environmental consultancy in Guwahati, Assam. EIA, waste & pollution management, environmental monitoring, training, and ESG consultancy for industries, institutions, and government bodies across Northeast India.',
  path: '/',
  absoluteTitle: true,
})

const leadership = [
  {
    initials: 'MK',
    name: 'Mantu Kumar Choudhury',
    role: 'Co-Founder · Former Scientist F, CPCB',
    credential: 'BE (Civil) · Central Pollution Control Board',
    summary:
      "Brings national-level regulatory insight from retiring as Scientist F at India's apex pollution control body.",
  },
  {
    initials: 'MD',
    name: 'Mridul Dev Adhikary',
    role: 'Co-Founder · Former Senior Environmental Scientist, APCB',
    credential: 'MSc Ecology & Environment · Assam PCB',
    summary:
      'Decades of hands-on consenting, enforcement, and ecological management experience across Assam and the Northeast.',
  },
  {
    initials: 'PD',
    name: 'Pralay Das',
    role: 'Principal Consultant · Former Executive Environmental Scientist, APCB',
    credential: 'MSc Ecology & Environment · Assam PCB',
    summary:
      'Specialises in environmental assessment, laboratory monitoring frameworks, and institutional compliance audits.',
  },
]

export default function Home() {
  const latestPosts = blogArticles.slice(0, 2)

  const faqs = [
    {
      question: 'What is an Environmental Impact Assessment (EIA)?',
      answer:
        "An EIA is a systematic process that evaluates the potential environmental effects of a proposed project. It is mandatory under MoEF&CC's EIA Notification 2006 for many categories of industrial and infrastructure projects in India.",
    },
    {
      question: 'Why is ESG disclosure important for my business?',
      answer:
        "ESG disclosure builds investor confidence, supports compliance with SEBI's BRSR mandate for listed companies, and is increasingly required by enterprise clients in supply chain due-diligence processes.",
    },
    {
      question: 'How long does the environmental compliance process take?',
      answer:
        'It depends on the project category and complexity. A consent application typically takes 4–12 weeks; a full EIA clearance may take 6–18 months. We provide a realistic timeline at the outset of every engagement.',
    },
    {
      question: 'What industries do you work with?',
      answer:
        'We work across manufacturing, real estate, infrastructure, mining, energy, agribusiness, and professional services — any sector with environmental or ESG compliance obligations.',
    },
    {
      question: 'How do I get started?',
      answer:
        "Book a free initial consultation through our contact page. We'll review your requirements and outline a clear next step within 24 hours.",
    },
  ]

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }

  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE_INFO.name,
    url: `${SITE_URL}/`,
    email: SITE_INFO.email,
    telephone: SITE_INFO.phones[0].display,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${SITE_INFO.address.line1}, ${SITE_INFO.address.line2}`,
      addressLocality: 'Guwahati',
      addressRegion: 'Assam',
      postalCode: '781035',
      addressCountry: 'IN',
    },
    areaServed: 'Northeast India',
    sameAs: [SITE_INFO.linkedinUrl],
  }

  const process = [
    {
      number: '01',
      title: 'Discovery',
      detail:
        'We map your operations, schedule applicability, statutory obligations, and target timelines in a focused scoping call.',
    },
    {
      number: '02',
      title: 'Field Assessment',
      detail:
        'Our scientists and NABL lab partners conduct primary baseline surveys, sampling, and regulatory gap analysis.',
    },
    {
      number: '03',
      title: 'Compliance Strategy',
      detail:
        'We prepare clearance-ready EIA/EMP reports, CTO dossiers, or SEBI BRSR disclosure frameworks.',
    },
    {
      number: '04',
      title: 'Clearance & Retainer',
      detail:
        'We stand beside you through EAC/SEAC presentations, PCB inspections, and ongoing annual returns.',
    },
  ]

  return (
    <>
      <div className="relative z-[1]">
        {/* ── Asymmetric Split Hero ───────────────────────────────────── */}
        <section className="relative overflow-hidden bg-arch-grid pt-24 md:pt-28 pb-8 md:pb-12 border-b border-card-border">
          {/* Subtle topographic contour SVG backdrop */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 w-[680px] h-[680px] text-secondary/10 dark:text-secondary/15"
            viewBox="0 0 600 600"
            fill="none"
          >
            <circle cx="340" cy="260" r="90" stroke="currentColor" strokeWidth="1" />
            <circle cx="340" cy="260" r="145" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" />
            <circle cx="340" cy="260" r="205" stroke="currentColor" strokeWidth="1" />
            <circle cx="340" cy="260" r="270" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" />
          </svg>

          <div className="container-custom relative z-10 py-8 md:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left — positioning */}
              <div className="lg:col-span-7">
                <SectionReveal>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary font-mono text-[11px] font-semibold uppercase tracking-wider mb-6">
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Guwahati, Assam · Serving Northeast &amp; Pan-India</span>
                  </div>

                  <h1 className="heading-display text-primary mb-6">
                    Regulatory Clarity.{' '}
                    <span className="text-secondary italic font-medium">Audit-Ready</span>{' '}
                    Environmental Excellence.
                  </h1>

                  <p className="text-base md:text-lg text-primary/75 max-w-2xl leading-relaxed mb-8">
                    Led by retired CPCB and State PCB scientists, GreenMind Services LLP guides industries, healthcare facilities, infrastructure developers, and listed companies through EIA clearances, pollution consents, NABL monitoring, and SEBI BRSR reporting.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3.5 mb-10">
                    <CtaButton
                      href="/contact/"
                      size="md"
                      eventName="cta_click"
                      eventParams={{ location: 'homepage_hero', label: 'Book a Consultation' }}
                    >
                      Book a Free Consultation
                    </CtaButton>
                    <TrackedLink
                      href="#compliance-check"
                      eventName="cta_click"
                      eventParams={{ location: 'homepage_hero', label: '60s Compliance Check' }}
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl border border-card-border bg-page-elevated text-primary font-body font-semibold text-sm hover:border-secondary hover:text-secondary transition-colors"
                    >
                      60-Second Compliance Check
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </TrackedLink>
                  </div>

                  {/* Quick proof metrics inline */}
                  <div className="grid grid-cols-3 gap-4 max-w-lg pt-6 border-t border-card-border">
                    <div>
                      <p className="font-mono font-semibold text-xl md:text-2xl text-primary">35+ yrs</p>
                      <p className="text-xs text-primary/65">Combined Regulatory Exp.</p>
                    </div>
                    <div>
                      <p className="font-mono font-semibold text-xl md:text-2xl text-primary">50+</p>
                      <p className="text-xs text-primary/65">Organisations Served</p>
                    </div>
                    <div>
                      <p className="font-mono font-semibold text-xl md:text-2xl text-primary">24 hrs</p>
                      <p className="text-xs text-primary/65">Scoping Response</p>
                    </div>
                  </div>
                </SectionReveal>
              </div>

              {/* Right — interactive regulatory snapshot */}
              <div className="lg:col-span-5">
                <SectionReveal delay={0.1}>
                  <RegulatorySnapshot />
                </SectionReveal>
              </div>
            </div>
          </div>

          {/* Accreditation strip */}
          <div className="container-custom relative z-10 pt-6">
            <div className="rounded-2xl bg-card/85 border border-card-border px-5 py-4 backdrop-blur-md">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-3 items-center">
                {[
                  { label: 'DPIIT Recognised', sub: 'Cert. DIPP243892' },
                  { label: 'UDYAM Registered', sub: 'MSME · Govt of India' },
                  { label: 'ISO Certified', sub: '9001 · 14001 · 29990' },
                  { label: 'SEIAA Empanelled', sub: 'Govt. of Meghalaya' },
                  { label: 'NABET MoU', sub: 'QCI Accredited Partner' },
                  { label: 'NABL Lab MoU', sub: 'Ref. TC-17284' },
                ].map((badge) => (
                  <div key={badge.label} className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-secondary/12 border border-secondary/25 flex items-center justify-center shrink-0">
                      <svg className="w-3 h-3 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <div className="min-w-0">
                      <p className="font-body font-semibold text-xs text-primary truncate">{badge.label}</p>
                      <p className="font-mono text-[10px] text-primary/60 truncate">{badge.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="section-stack">
          {/* ── Bento Services + Obligation Matcher ───────────────────── */}
          <section className="section-padding" id="services">
            <div className="container-custom">
              <SectionReveal>
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
                  <div>
                    <p className="label-section mb-3">Advisory Pillars</p>
                    <h2 className="heading-section text-primary">
                      End-to-end environmental &amp; ESG execution
                    </h2>
                  </div>
                  <Link
                    href="/services/"
                    className="inline-flex items-center gap-1.5 text-sm font-body font-semibold text-secondary hover:text-primary transition-colors shrink-0"
                  >
                    Compare regulatory coverage
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </SectionReveal>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {services.map((service, index) => {
                  const Icon = service.icon
                  return (
                    <SectionReveal key={service.slug} delay={Math.min(index * 0.05, 0.15)}>
                      <TrackedLink
                        href={`/services/${service.slug}/`}
                        eventName="service_card_click"
                        eventParams={{ slug: service.slug, title: service.title, location: 'homepage' }}
                        className="group card-base card-hover overflow-hidden flex flex-col h-full"
                      >
                        <div className="relative h-44 overflow-hidden">
                          <Image
                            src={service.image}
                            alt={service.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/35 to-transparent" />
                          <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <span className="w-10 h-10 rounded-xl bg-cream/15 backdrop-blur-md border border-cream/25 flex items-center justify-center text-cream">
                                <Icon className="w-5 h-5" aria-hidden="true" />
                              </span>
                              <span className="font-mono text-xs font-semibold text-gold-light">
                                {String(index + 1).padStart(2, '0')}
                              </span>
                            </div>
                            <span className="inline-flex items-center gap-1 text-xs font-body font-semibold text-cream/90 group-hover:text-gold-light transition-colors">
                              Details
                              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                            </span>
                          </div>
                        </div>

                        <div className="p-6 md:p-7 flex flex-col flex-1">
                          <h3 className="heading-card text-primary mb-2 group-hover:text-secondary transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-primary/70 text-sm leading-relaxed mb-5">
                            {service.description}
                          </p>
                          <div className="mt-auto pt-4 border-t border-card-border flex flex-wrap gap-2">
                            {service.bullets.slice(0, 3).map((b) => (
                              <span
                                key={b}
                                className="px-2.5 py-1 rounded-lg bg-primary/[0.04] border border-card-border text-[11px] font-body text-primary/75"
                              >
                                {b}
                              </span>
                            ))}
                          </div>
                        </div>
                      </TrackedLink>
                    </SectionReveal>
                  )
                })}
              </div>

              <ObligationFinder />
            </div>
          </section>

          {/* ── Leadership Pedigree ("Led by Former Regulators") ──────── */}
          <section className="section-padding border-t border-card-border">
            <div className="container-custom">
              <SectionReveal>
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
                  <div className="max-w-2xl">
                    <p className="label-section mb-3">Regulatory Pedigree</p>
                    <h2 className="heading-section text-primary mb-3">
                      Led by former CPCB &amp; Assam PCB scientists
                    </h2>
                    <p className="text-primary/70 leading-relaxed">
                      Our senior leadership brings first-hand regulatory adjudication and technical drafting experience from India&apos;s central and state pollution boards.
                    </p>
                  </div>
                  <Link
                    href="/about/"
                    className="inline-flex items-center gap-1.5 text-sm font-body font-semibold text-secondary hover:text-primary transition-colors shrink-0"
                  >
                    View credentials &amp; clients
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </SectionReveal>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {leadership.map((leader, idx) => (
                  <SectionReveal key={leader.name} delay={idx * 0.06}>
                    <div className="card-base card-hover p-6 md:p-7 h-full flex flex-col">
                      <div className="flex items-center gap-4 mb-5">
                        <div className="w-14 h-14 rounded-2xl bg-forest-deep text-cream dark:bg-secondary/20 dark:text-secondary border border-secondary/25 flex items-center justify-center font-display font-bold text-xl shrink-0">
                          {leader.initials}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-display font-semibold text-xl text-primary leading-tight">
                            {leader.name}
                          </h3>
                          <p className="font-mono text-[11px] text-secondary font-medium mt-1">
                            {leader.credential}
                          </p>
                        </div>
                      </div>
                      <p className="text-xs font-body font-semibold text-primary/80 mb-2">
                        {leader.role}
                      </p>
                      <p className="text-sm text-primary/70 leading-relaxed flex-1">
                        {leader.summary}
                      </p>
                    </div>
                  </SectionReveal>
                ))}
              </div>
            </div>
          </section>

          {/* ── Process + Commitment + Stats ──────────────────────────── */}
          <section className="section-padding">
            <div className="container-custom">
              <SectionReveal>
                <div className="max-w-2xl mb-10">
                  <p className="label-section mb-3">Engagement Model</p>
                  <h2 className="heading-section text-primary mb-3">
                    From scoping to clearance — without regulatory guesswork
                  </h2>
                  <p className="text-primary/70 leading-relaxed">
                    Every deliverable is built to withstand EAC/SEAC scrutiny, PCB inspections, and institutional investor assurance.
                  </p>
                </div>
              </SectionReveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
                {process.map((step) => (
                  <div key={step.number} className="card-base p-6 flex flex-col">
                    <span className="font-mono text-xs font-semibold text-gold mb-3">
                      STEP {step.number}
                    </span>
                    <h3 className="heading-card text-primary mb-2">{step.title}</h3>
                    <p className="text-sm text-primary/70 leading-relaxed">{step.detail}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-3xl border border-card-border bg-card/85 p-8 md:p-10">
                <StatsGrid stats={COMPANY_STATS} />
              </div>
            </div>
          </section>

          {/* ── Interactive Compliance Diagnostic ────────────────────── */}
          <section className="section-padding scroll-mt-24" id="compliance-check">
            <div className="container-custom">
              <SectionReveal>
                <div className="max-w-2xl mb-8">
                  <p className="label-section mb-3">Quick Diagnostic</p>
                  <h2 className="heading-section text-primary mb-3">
                    Is your business fully compliant?
                  </h2>
                  <p className="text-primary/70 text-base leading-relaxed">
                    Answer 5 quick questions for an immediate risk summary and recommended advisory pathway — with one-click handoff to our team.
                  </p>
                </div>
              </SectionReveal>
              <ComplianceQuiz />
            </div>
          </section>

          {/* ── Testimonials ─────────────────────────────────────────── */}
          <section className="section-padding">
            <div className="container-custom">
              <SectionReveal>
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
                  <div>
                    <p className="label-section mb-3">Client Outcomes</p>
                    <h2 className="heading-section text-primary">What our clients say</h2>
                  </div>
                  <Link
                    href="/clients/"
                    className="inline-flex items-center gap-1.5 text-sm font-body font-semibold text-secondary hover:text-primary transition-colors shrink-0"
                  >
                    Explore client segments
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </SectionReveal>
              <TestimonialsCarousel testimonials={CLIENT_TESTIMONIALS} />
            </div>
          </section>

          {/* ── Latest Insights ──────────────────────────────────────── */}
          <section className="section-padding">
            <div className="container-custom">
              <SectionReveal>
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
                  <div>
                    <p className="label-section mb-3">Knowledge Base</p>
                    <h2 className="heading-section text-primary">Latest regulatory insights</h2>
                  </div>
                  <Link
                    href="/resources/"
                    className="inline-flex items-center gap-1.5 text-sm font-body font-semibold text-secondary hover:text-primary transition-colors shrink-0"
                  >
                    Browse all 12 guides
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </SectionReveal>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                {latestPosts.map((post, index) => (
                  <BlogCard
                    key={post.slug}
                    title={post.title}
                    excerpt={post.excerpt}
                    category={post.category}
                    date={post.date}
                    slug={post.slug}
                    image={post.image}
                    delay={index * 0.06}
                  />
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* ── FAQ ──────────────────────────────────────────────────── */}
        <section className="section-padding bg-page/60 border-t border-card-border">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-4">
                <SectionReveal>
                  <p className="label-section mb-3">FAQ</p>
                  <h2 className="heading-section text-primary mb-4">
                    Frequently asked questions
                  </h2>
                  <p className="text-primary/70 leading-relaxed mb-6">
                    Key questions organisations ask before initiating an EIA, CTO application, or BRSR engagement.
                  </p>
                  <CtaButton href="/contact/" variant="secondary" size="sm">
                    Ask a specific question
                  </CtaButton>
                </SectionReveal>
              </div>
              <div className="lg:col-span-8">
                <FaqAccordion faqs={faqs} />
              </div>
            </div>
          </div>
        </section>

        <PageCta
          title={`Ready to ${SITE_INFO.tagline}?`}
          description="Book a free 30-minute consultation with our former CPCB and Assam PCB scientists. We'll outline a clear compliance pathway within 24 hours."
          buttonText="Book a Consultation"
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </div>
    </>
  )
}
