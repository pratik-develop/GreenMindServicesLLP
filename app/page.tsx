import Image from 'next/image'
import Link from 'next/link'
import TrackedLink from '@/components/TrackedLink'
import SectionReveal from '@/components/SectionReveal'
import { services } from '@/lib/data/services'
import { blogArticles } from '@/lib/data/blog'
import { buildPageMetadata } from '@/lib/seo'
import { CLIENT_TESTIMONIALS, COMPANY_STATS, SITE_INFO, SITE_URL } from '@/lib/site'
import CtaButton from '@/components/CtaButton'
import TestimonialsCarousel from '@/components/TestimonialsCarousel'
import FaqAccordion from '@/components/FaqAccordion'
import BlogCard from '@/components/BlogCard'
import ServiceCard from '@/components/ServiceCard'
import StatsGrid from '@/components/StatsGrid'
import ComplianceQuiz from '@/components/ComplianceQuiz'
import PageCta from '@/components/PageCta'

export const metadata = buildPageMetadata({
  title: 'GreenMind Services LLP — Environmental & Compliance Consultants, Guwahati',
  description:
    'GreenMind Services LLP — expert environmental consultancy in Guwahati, Assam. EIA, waste & pollution management, environmental monitoring, training, and ESG consultancy for industries, institutions, and government bodies across Northeast India.',
  path: '/',
  absoluteTitle: true,
})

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
        'We learn your business, project scope, regulatory obligations, and timeline in a focused initial consultation.',
      icon: (
        <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
    },
    {
      number: '02',
      title: 'Assessment',
      detail:
        'Our consultants conduct field surveys, data analysis, and regulatory review to build a complete picture.',
      icon: (
        <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
    {
      number: '03',
      title: 'Strategy',
      detail:
        'We develop your compliance roadmap, ESG framework, or EIA report — tailored to your needs.',
      icon: (
        <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
    },
    {
      number: '04',
      title: 'Delivery',
      detail:
        'We present audit-ready documentation and stay alongside you through submissions, approvals, and implementation.',
      icon: (
        <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ]

  const benefits = [
    {
      title: 'Experienced Environmental Professionals',
      desc: 'Led by former Director & senior scientists from the Central Pollution Control Board (CPCB) and Assam Pollution Control Board — regulatory insight and scientific credibility that few consultancies can match.',
    },
    {
      title: 'Practical and Compliant Solutions',
      desc: 'We solve mission-critical environmental compliance challenges — real clearances, real consents, real results. Actionable strategies that work for your business, not just on paper.',
    },
    {
      title: 'Industry-Focused Consultancy Approach',
      desc: 'A diversified service model serving manufacturing, infrastructure, healthcare, educational institutions, government bodies, agriculture, and MSMEs across the region.',
    },
    {
      title: 'Timely Project Execution',
      desc: 'Compliance planning integrated early into your project workflow — reducing regulatory delays, protecting timelines, and keeping your operations on schedule.',
    },
    {
      title: 'Commitment to Sustainability and Ethics',
      desc: 'We are building category leadership in Assam and Northeast India — a region where quality environmental advisory has historically been limited and demand is growing rapidly.',
    },
  ]

  return (
    <>
      <div className="relative z-[1]">
        {/* ── Hero — full-bleed forest image with layered gradients ──────── */}
        <section className="relative min-h-[90vh] md:min-h-screen flex items-center overflow-hidden">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <Image
              src="https://images.pexels.com/photos/31573719/pexels-photo-31573719.jpeg?auto=compress&cs=tinysrgb&w=1920"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center dark:brightness-75"
            />
          </div>

          <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-forest-deep/80 to-transparent dark:from-forest-deep/95" />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/45 via-forest-deep/20 to-forest-deep/10 dark:from-forest-deep/75 dark:via-forest-deep/50 dark:to-forest-deep/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/50 via-forest-deep/15 to-forest-deep/5 dark:from-forest-deep/70 dark:via-forest-deep/20 dark:to-forest-deep/15" />

          <div className="container-custom w-full relative z-10 pt-24 pb-36 md:pt-28 md:pb-32">
            <div className="max-w-2xl">
              <SectionReveal>
                <p className="inline-flex items-center gap-2 label-section text-gold-light mb-5 md:mb-6">
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Guwahati, Assam · Northeast India
                </p>
                <div className="bg-gradient-to-br from-forest-deep/70 to-forest-deep/40 dark:from-forest-deep/80 dark:to-forest-deep/55 backdrop-blur-md border border-cream/15 rounded-2xl p-6 md:p-8 lg:p-10 shadow-2xl shadow-forest-deep/40">
                  <h1 className="heading-display text-cream text-shadow-hero mb-5 md:mb-6">
                    Expert Solutions for Environmental Excellence
                  </h1>
                  <p className="text-base md:text-lg xl:text-xl text-cream/90 text-shadow-soft mb-8 md:mb-10 max-w-xl leading-relaxed">
                    We combine deep domain expertise, technical advisory, and compliance support to help industries, infrastructure projects, institutions, and government bodies navigate complex environmental frameworks — with confidence.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                    <CtaButton
                      href="/contact/"
                      eventName="cta_click"
                      eventParams={{ location: 'homepage_hero', label: 'Book a Consultation' }}
                    >
                      Book a Consultation
                    </CtaButton>
                    <TrackedLink
                      href="#services"
                      eventName="cta_click"
                      eventParams={{ location: 'homepage_hero', label: 'Explore our services' }}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl border border-cream/45 text-cream font-body font-semibold text-sm bg-forest-deep/30 hover:bg-forest-deep/55 transition-colors"
                    >
                      Explore our services
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </TrackedLink>
                  </div>
                </div>
              </SectionReveal>
            </div>
          </div>

          {/* Floating credentials bar — full width */}
          <div className="absolute bottom-0 left-0 right-0 z-20">
            <SectionReveal delay={0.1}>
              <div className="bg-page/90 dark:bg-forest-deep/90 backdrop-blur-lg border-t border-card-border shadow-2xl">
                <div className="container-custom py-3.5 md:py-4">
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-2.5 items-center">
                    {[
                      { label: 'DPIIT Recognised', sub: 'Startup India' },
                      { label: 'UDYAM Registered', sub: 'MSME · Govt of India' },
                      { label: 'ISO Certified', sub: '9001 · 14001 · 29990' },
                      { label: 'MoEF&CC Compliant', sub: 'EIA Notification 2006' },
                      { label: 'NABL Lab Partners', sub: 'Accredited Analysis' },
                      { label: 'NGT Qualified', sub: 'Tribunal-Ready Reports' },
                    ].map((badge) => (
                      <div key={badge.label} className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-secondary/15 border border-secondary/25 flex items-center justify-center flex-shrink-0">
                          <svg className="w-3 h-3 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        <div className="min-w-0">
                          <p className="font-body font-semibold text-xs text-primary truncate">{badge.label}</p>
                          <p className="text-primary/65 text-[10px] truncate">{badge.sub}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </SectionReveal>
          </div>
        </section>

        <div className="section-stack">
          {/* ── Services ─────────────────────────────────────────────── */}
          <section className="section-padding" id="services">
            <div className="container-custom">
              <SectionReveal>
                <div className="mb-6 md:mb-8">
                  <p className="label-section mb-4">Services</p>
                  <h2 className="heading-section text-primary mb-4">What we do</h2>
                  <p className="text-primary/70 max-w-2xl leading-relaxed">
                    Four integrated service areas covering every environmental need — from regulatory clearances and pollution control to monitoring, training, and ESG consultancy.
                  </p>
                </div>
              </SectionReveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-4 xl:gap-6">
                {services.map((service, index) => (
                  <SectionReveal key={service.slug} delay={Math.min(index * 0.06, 0.18)}>
                    <TrackedLink
                      href={`/services/${service.slug}/`}
                      className="group block h-full"
                      eventName="service_card_click"
                      eventParams={{ slug: service.slug, title: service.title, location: 'homepage' }}
                    >
                      <ServiceCard
                        title={service.title}
                        description={service.description}
                        icon={service.icon}
                        image={service.image}
                      />
                    </TrackedLink>
                  </SectionReveal>
                ))}
              </div>
            </div>
          </section>

          {/* ── About strip ──────────────────────────────────────────── */}
          <section className="section-padding border-t border-card-border">
            <div className="container-custom">
              <SectionReveal>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                  <div>
                    <p className="label-section mb-4">About</p>
                    <h2 className="heading-section text-primary mb-6">
                      A professional environmental consultancy committed to sustainable development in Northeast India and beyond.
                    </h2>
                    <p className="text-primary/70 leading-relaxed mb-8">
                      We partner with industries, institutions, and government bodies to deliver scientific and cost-effective environmental solutions — protecting natural resources for future generations.
                    </p>
                    <CtaButton
                      href="/about/"
                      variant="secondary"
                      eventName="cta_click"
                      eventParams={{ location: 'homepage_about', label: 'Learn more about us' }}
                    >
                      Learn more about us
                    </CtaButton>
                  </div>
                  <div className="hidden md:block relative rounded-2xl overflow-hidden h-56 sm:h-64 md:h-72 bg-primary/5 mt-6 md:mt-0">
                    <Image
                      src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=900&q=80"
                      alt="Misty forest landscape representing environmental conservation"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </div>
              </SectionReveal>
            </div>
          </section>

          {/* ── Our Commitment ───────────────────────────────────────── */}
          <section className="section-padding">
            <div className="container-custom">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                <SectionReveal>
                  <p className="label-section mb-4">Our Commitment</p>
                  <h2 className="heading-section text-primary mb-6">
                    Environmental responsibility and economic growth — hand in hand
                  </h2>
                  <p className="text-primary/70 text-base md:text-lg leading-relaxed">
                    We work closely with our clients to ensure compliance today while building resilience for tomorrow — protecting natural resources and business interests at the same time.
                  </p>
                </SectionReveal>

                <div className="space-y-5">
                  {[
                    {
                      icon: (
                        <svg className="w-5 h-5 text-secondary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      ),
                      title: 'Scientifically rigorous',
                      desc: 'Every recommendation is grounded in field data, regulatory frameworks, and peer-reviewed science.',
                    },
                    {
                      icon: (
                        <svg className="w-5 h-5 text-secondary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      ),
                      title: 'Client-first always',
                      desc: 'We act as a trusted partner — integrating into your workflow, not just delivering reports.',
                    },
                    {
                      icon: (
                        <svg className="w-5 h-5 text-secondary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      ),
                      title: 'Long-term stewardship',
                      desc: 'Compliance today and resilience for tomorrow — preserving natural resources for future generations.',
                    },
                  ].map((item, i) => (
                    <SectionReveal key={item.title} delay={Math.min(i * 0.06, 0.18)}>
                      <div className="flex items-start gap-4 bg-primary/5 border border-card-border rounded-xl p-5">
                        <div className="w-10 h-10 rounded-lg bg-secondary/10 border border-secondary/20 flex items-center justify-center flex-shrink-0">
                          {item.icon}
                        </div>
                        <div>
                          <h3 className="font-body font-semibold text-primary text-sm md:text-base mb-1">{item.title}</h3>
                          <p className="text-primary/70 text-sm leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    </SectionReveal>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ── How We Work ──────────────────────────────────────────── */}
          <section className="section-padding">
            <div className="container-custom">
              <SectionReveal>
                <div className="mb-6 md:mb-8">
                  <p className="label-section mb-4">Process</p>
                  <h2 className="heading-section text-primary mb-4">How we work</h2>
                  <p className="text-primary/70 max-w-2xl leading-relaxed">
                    A clear, structured engagement — from first conversation to final deliverable.
                  </p>
                </div>
              </SectionReveal>
              <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div aria-hidden="true" className="hidden lg:block absolute top-9 left-[12%] right-[12%] h-px bg-primary/15" />
                {process.map((step, index) => (
                  <SectionReveal key={step.number} delay={Math.min(index * 0.06, 0.18)}>
                    <div className="relative card-base card-hover p-6 md:p-8 h-full flex flex-col">
                      <div className="flex items-center gap-3 mb-5">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/20 to-gold/5 border border-gold/25 flex items-center justify-center flex-shrink-0">
                          {step.icon}
                        </div>
                        <span className="font-display font-bold text-2xl text-gold/60 leading-none select-none">
                          {step.number}
                        </span>
                      </div>
                      <h3 className="heading-card text-primary mb-3">{step.title}</h3>
                      <p className="text-primary/70 text-sm md:text-base leading-relaxed flex-1">
                        {step.detail}
                      </p>
                      {index < process.length - 1 && (
                        <div aria-hidden="true" className="hidden lg:flex absolute top-[3.25rem] -right-3.5 z-10 items-center justify-center w-7 h-7 rounded-full bg-page border border-card-border">
                          <svg className="w-3 h-3 text-primary/45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      )}
                    </div>
                  </SectionReveal>
                ))}
              </div>
            </div>
          </section>

          {/* ── Why Choose Us ────────────────────────────────────────── */}
          <section className="section-padding">
            <div className="container-custom">
              <SectionReveal>
                <div className="mb-6 md:mb-8">
                  <p className="label-section mb-4">Benefits</p>
                  <h2 className="heading-section text-primary mb-4">Why choose us?</h2>
                  <p className="text-primary/70 max-w-2xl leading-relaxed">
                    Environmental compliance can be a confusing space. We help you cut through the noise and focus on your business.
                  </p>
                </div>
              </SectionReveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 xl:grid-cols-5 gap-4 lg:gap-5 mb-12">
                {benefits.map((item, index) => (
                  <SectionReveal
                    key={item.title}
                    delay={Math.min(index * 0.05, 0.2)}
                    className={
                      index < 3
                        ? 'lg:col-span-2 xl:col-span-1'
                        : 'lg:col-span-3 xl:col-span-1'
                    }
                  >
                    <div className="card-base card-hover h-full p-5 md:p-6 xl:p-5 bg-page/80">
                      <h3 className="heading-card text-primary text-lg sm:text-xl mb-2 md:mb-3">
                        {item.title}
                      </h3>
                      <p className="text-primary/70 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </SectionReveal>
                ))}
              </div>

              <StatsGrid stats={COMPANY_STATS} />
            </div>
          </section>

          {/* ── Compliance Quiz ── */}
          <section className="section-padding">
            <div className="container-custom">
              <SectionReveal>
                <div className="max-w-2xl mb-8">
                  <p className="label-section mb-3">Quick Assessment</p>
                  <h2 className="heading-section text-primary mb-3">Is your business fully compliant?</h2>
                  <p className="text-primary/70 text-base leading-relaxed">
                    Answer 5 quick questions to get a personalised compliance risk summary and a list of recommended services.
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
                <div className="mb-6 md:mb-8">
                  <p className="label-section mb-4">Testimonials</p>
                  <h2 className="heading-section text-primary mb-4">What our clients say</h2>
                  <p className="text-primary/70 max-w-2xl leading-relaxed">
                    Environmental compliance is a long-term commitment — so we build lasting relationships to match.
                  </p>
                </div>
              </SectionReveal>
              <TestimonialsCarousel testimonials={CLIENT_TESTIMONIALS} />
            </div>
          </section>

          {/* ── Blog Preview ─────────────────────────────────────────── */}
          <section className="section-padding">
            <div className="container-custom">
              <SectionReveal>
                <div className="mb-6 md:mb-8">
                  <p className="label-section mb-4">Resources</p>
                  <h2 className="heading-section text-primary mb-4">Latest insights</h2>
                  <p className="text-primary/70 max-w-2xl leading-relaxed">
                    Research and insights for forward-thinking businesses.
                  </p>
                </div>
              </SectionReveal>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 items-stretch">
                {latestPosts.map((post, index) => (
                  <BlogCard
                    key={post.slug}
                    title={post.title}
                    excerpt={post.excerpt}
                    category={post.category}
                    date={post.date}
                    slug={post.slug}
                    image={post.image}
                    delay={index * 0.08}
                  />
                ))}
              </div>
              <SectionReveal>
                <Link
                  href="/resources/"
                  className="inline-flex items-center min-h-[44px] text-primary hover:text-secondary font-body font-medium transition-colors"
                >
                  View all articles
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </SectionReveal>
            </div>
          </section>
        </div>

        {/* ── FAQ ──────────────────────────────────────────────────── */}
        <section className="section-padding bg-page/55 backdrop-blur-sm">
          <div className="container-custom">
            <SectionReveal>
              <div className="mb-6 md:mb-8">
                <p className="label-section mb-4">FAQ</p>
                <h2 className="heading-section text-primary mb-4">Frequently asked questions</h2>
                <p className="text-primary/70 max-w-2xl leading-relaxed">
                  Here are the questions our clients ask most before getting started.
                </p>
              </div>
            </SectionReveal>
            <div className="max-w-3xl">
              <FaqAccordion faqs={faqs} />
            </div>
          </div>
        </section>

        <PageCta
          title={`Ready to ${SITE_INFO.tagline}?`}
          description="Book a free consultation to speak with an environmental expert and discuss your goals. We'll outline a clear next step within 24 hours."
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
