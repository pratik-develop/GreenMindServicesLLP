'use client'

import { useId, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Search } from 'lucide-react'
import SectionReveal from '@/components/SectionReveal'
import BlogCard from '@/components/BlogCard'
import CtaButton from '@/components/CtaButton'
import PageCta from '@/components/PageCta'
import ChecklistModal from '@/components/ChecklistModal'
import { trackEvent } from '@/lib/analytics'
import { blogArticles } from '@/lib/data/blog'

const categories = ['All', ...Array.from(new Set(blogArticles.map((p) => p.category)))]

export default function ResourcesClient() {
  const searchId = useId()
  const [activeCategory, setActiveCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [showAll, setShowAll] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)

  const q = query.trim().toLowerCase()
  const filtered = blogArticles.filter((p) => {
    const matchesCat = activeCategory === 'All' || p.category === activeCategory
    const matchesQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    return matchesCat && matchesQuery
  })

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
              <p className="label-section mb-4">Knowledge Base</p>
              <h1 className="heading-display text-primary mb-4 md:mb-6">
                The GreenMind Blog
              </h1>
              <p className="text-base md:text-xl text-primary/70 max-w-2xl leading-relaxed">
                Practical research and insights on environmental compliance, ESG reporting, and sustainable business strategy — written for Indian industries and institutions.
              </p>
            </SectionReveal>
            <SectionReveal delay={0.08}>
              <div className="relative rounded-2xl overflow-hidden h-56 sm:h-72 lg:h-80 mt-4 lg:mt-0 border border-card-border">
                <Image
                  src="https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=900&q=80"
                  alt="Sunlight filtering through green forest trees"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/35 to-transparent" />
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* ── Search & Category Filter ── */}
      <section className="py-6 md:py-8 border-y border-card-border bg-primary/[0.03]">
        <div className="container-custom flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by category">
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
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-body font-medium transition-all min-h-[38px] border ${
                  activeCategory === cat
                    ? 'bg-forest-deep text-cream border-forest-deep dark:bg-secondary dark:text-forest-deep dark:border-secondary shadow-sm'
                    : 'bg-page-elevated text-primary/80 border-card-border hover:border-secondary hover:text-secondary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <search className="relative w-full lg:w-72">
            <label htmlFor={searchId} className="visually-hidden">
              Search articles
            </label>
            <Search className="w-4 h-4 text-primary/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setShowAll(false)
              }}
              placeholder="Search EIA, CTO, BRSR…"
              className="form-input pl-10 py-2.5 text-sm"
            />
          </search>
        </div>
      </section>

      {/* ── Featured post ── */}
      {featured ? (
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
      ) : (
        <section className="section-padding">
          <div className="container-custom text-center py-12">
            <p className="font-display text-2xl text-primary mb-2">No matching guides found</p>
            <p className="text-sm text-primary/65 mb-5">
              Try clearing your search query or switching back to All categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setActiveCategory('All')
              }}
              className="px-4 py-2 rounded-xl border border-card-border text-sm font-semibold text-secondary hover:border-secondary"
            >
              Reset filters
            </button>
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
            <div className="rounded-3xl bg-gradient-to-br from-forest-deep to-forest-mid p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 border border-cream/10">
              <div className="flex-1">
                <p className="text-gold-light font-mono font-semibold text-xs uppercase tracking-wider mb-3">
                  Free Download
                </p>
                <h2 className="font-display font-semibold text-2xl md:text-3xl text-cream mb-3 leading-snug">
                  Environmental Compliance<br className="hidden md:block" /> Checklist for Indian Businesses
                </h2>
                <p className="text-cream/80 text-sm md:text-base leading-relaxed mb-5 max-w-md">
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
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent('lead_magnet_click', { item: 'compliance_checklist_modal' })
                      setModalOpen(true)
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-cream text-forest-deep font-body font-semibold text-sm rounded-xl hover:bg-cream-light transition-colors min-h-[44px] shadow-lg"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                    </svg>
                    Request Free Checklist
                  </button>
                  <Link
                    href="/contact/?ref=checklist"
                    className="text-xs font-body text-cream/80 hover:text-gold-light underline underline-offset-4 px-2 py-2"
                  >
                    Or send enquiry directly
                  </Link>
                </div>
              </div>
              <div className="hidden md:flex flex-col items-center justify-center w-48 flex-shrink-0">
                <div className="w-36 h-48 rounded-2xl bg-cream/10 border border-cream/20 flex flex-col items-center justify-center gap-3 shadow-2xl">
                  <svg className="w-12 h-12 text-cream/55" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.25} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <div className="text-center px-4">
                    <p className="text-cream/85 text-xs font-body leading-tight">Compliance Checklist</p>
                    <p className="text-cream/55 font-mono text-[10px] mt-1">PDF · 2 pages</p>
                  </div>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      <ChecklistModal open={modalOpen} onClose={() => setModalOpen(false)} />

      {/* ── CTA ── */}
      <PageCta
        title="Ready to Preserve · Protect · Prosper?"
        description="Book a free consultation to speak with an environmental expert and discuss your goals."
        buttonText="Book a Consultation"
      />
    </>
  )
}
