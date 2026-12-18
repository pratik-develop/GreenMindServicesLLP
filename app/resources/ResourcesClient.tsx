'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import SectionReveal from '@/components/SectionReveal'
import BlogCard from '@/components/BlogCard'
import CtaButton from '@/components/CtaButton'
import PageCta from '@/components/PageCta'
import { trackEvent } from '@/lib/analytics'
import { blogArticles } from '@/lib/data/blog'

const categories = ['All', ...Array.from(new Set(blogArticles.map((p) => p.category)))]

export default function ResourcesClient() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [showAll, setShowAll] = useState(false)

  const filtered =
    activeCategory === 'All'
      ? blogArticles
      : blogArticles.filter((p) => p.category === activeCategory)

  const featured = filtered[0] ?? null
  const remaining = filtered.slice(1)
  const visiblePosts = showAll ? remaining : remaining.slice(0, 8)

  return (
    <>
      {/* ── Hero ── */}
      <section className="section-padding pt-32">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <SectionReveal>
              <p className="label-section mb-4">Research &amp; insights</p>
              <h1 className="heading-display text-primary mb-4 md:mb-6">
                The GreenMind Blog
              </h1>
              <p className="text-base md:text-xl text-primary/70 max-w-2xl leading-relaxed">
                Practical research and insights on environmental compliance, ESG reporting, and sustainable business strategy — written for Indian industries and institutions.
              </p>
            </SectionReveal>
            <SectionReveal delay={0.1}>
              <div className="relative rounded-2xl overflow-hidden h-56 sm:h-72 lg:h-80 mt-4 lg:mt-0">
                <Image
                  src="https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=900&q=80"
                  alt="Sunlight filtering through green forest trees"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/30 to-transparent" />
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* ── Category chips ── */}
      <section className="py-6 md:py-8">
        <div className="container-custom">
          <SectionReveal>
            <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter articles by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={activeCategory === cat}
                  onClick={() => {
                    setActiveCategory(cat)
                    setShowAll(false)
                    trackEvent('resource_category_click', { category: cat })
                  }}
                  className={`px-4 py-2 rounded-full text-sm font-body font-medium transition-all min-h-[36px] border ${
                    activeCategory === cat
                      ? 'bg-secondary text-cream border-secondary shadow-sm'
                      : 'bg-card/80 text-primary/80 border-card-border hover:border-secondary hover:text-secondary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ── Featured post ── */}
      {featured && (
        <section className="section-padding-tight">
          <div className="container-custom">
            <BlogCard
              title={featured.title}
              excerpt={featured.excerpt}
              category={featured.category}
              date={featured.date}
              slug={featured.slug}
              image={featured.image}
              delay={0}
              featured
            />
          </div>
        </section>
      )}

      {/* ── Rest of posts ── */}
      {visiblePosts.length > 0 && (
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visiblePosts.map((post, index) => (
                <BlogCard
                  key={post.slug}
                  title={post.title}
                  excerpt={post.excerpt}
                  category={post.category}
                  date={post.date}
                  slug={post.slug}
                  image={post.image}
                  delay={Math.min(index * 0.05, 0.2)}
                />
              ))}
            </div>
            {!showAll && remaining.length > 8 && (
              <div className="text-center mt-8">
                <CtaButton
                  onClick={() => setShowAll(true)}
                  variant="secondary"
                  eventName="resource_load_more"
                  eventParams={{ count: remaining.length - 8 }}
                >
                  Load more articles ({remaining.length - 8} more)
                </CtaButton>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── Lead Magnet ── */}
      <section className="py-10 md:py-12">
        <div className="container-custom">
          <SectionReveal>
            <div className="rounded-2xl bg-gradient-to-br from-forest-deep to-secondary p-8 md:p-10 flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <p className="text-gold-light font-body font-semibold text-xs uppercase tracking-wider mb-3">
                  Free Download
                </p>
                <h2 className="font-display font-semibold text-2xl md:text-3xl text-cream mb-3 leading-snug">
                  Environmental Compliance<br className="hidden md:block" /> Checklist for Indian Businesses
                </h2>
                <p className="text-cream/75 text-sm md:text-base leading-relaxed mb-5 max-w-md">
                  A 2-page PDF covering the key consents, permits, and reporting obligations every Indian business must have in place — and the consequences of missing them.
                </p>
                <ul className="space-y-2 mb-6">
                  {[
                    'CTE / CTO requirements by industry category',
                    'EIA Schedule categories and EC triggers',
                    'BRSR reporting obligations for listed companies',
                    'Biomedical and hazardous waste authorisations',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-cream/85 text-sm">
                      <svg className="w-4 h-4 text-gold-light mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact/?ref=checklist"
                  onClick={() => trackEvent('lead_magnet_click', { item: 'compliance_checklist' })}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-cream text-forest-deep font-body font-semibold text-sm rounded-xl hover:bg-cream-light transition-colors min-h-[44px] shadow-lg"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                  </svg>
                  Request Free Checklist
                </Link>
              </div>
              <div className="hidden md:flex flex-col items-center justify-center w-48 flex-shrink-0">
                <div className="w-36 h-48 rounded-2xl bg-cream/10 border border-cream/20 flex flex-col items-center justify-center gap-3 shadow-2xl">
                  <svg className="w-12 h-12 text-cream/45" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.25} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <div className="text-center px-4">
                    <p className="text-cream/75 text-xs font-body leading-tight">Compliance Checklist</p>
                    <p className="text-cream/45 text-[10px] mt-1">PDF · 2 pages</p>
                  </div>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ── CTA ── */}
      <PageCta
        title="Ready to Preserve · Protect · Prosper?"
        description="Book a free consultation to speak with an environmental expert and discuss your goals."
        buttonText="Book a Consultation"
      />
    </>
  )
}
