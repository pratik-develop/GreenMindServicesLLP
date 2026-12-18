import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import SectionReveal from '@/components/SectionReveal'
import PageCta from '@/components/PageCta'
import { blogArticleBySlug, blogArticles } from '@/lib/data/blog'
import { buildPageMetadata } from '@/lib/seo'
import { SITE_INFO, SITE_URL } from '@/lib/site'

const categoryHeroImages: Record<string, string> = {
  Guide: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1200&q=60',
  Compliance: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&q=60',
  Reporting: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=60',
  Strategy: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&q=60',
  Trends: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=1200&q=60',
  Communication: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1200&q=60',
}

export async function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = blogArticleBySlug[slug]
  if (!article) return {}
  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/resources/${article.slug}/`,
    ogType: 'article',
  })
}

export default async function ResourcePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = blogArticleBySlug[slug]
  if (!article) notFound()
  const canonicalUrl = `${SITE_URL}/resources/${slug}/`

  const wordCount = article.sections.reduce((acc, s) => {
    return acc + (s.body?.split(/\s+/).length ?? 0) + (s.heading?.split(/\s+/).length ?? 0)
  }, 0)
  const readingTime = Math.max(1, Math.ceil(wordCount / 200))

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.isoDate,
    author: { '@type': 'Organization', name: SITE_INFO.name, url: SITE_URL },
    publisher: {
      '@type': 'Organization',
      name: SITE_INFO.name,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/api/og?title=${encodeURIComponent(article.title)}`,
      },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Resources', item: `${SITE_URL}/resources/` },
      { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl },
    ],
  }

  const heroImage =
    article.image ??
    categoryHeroImages[article.category] ??
    'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&q=60'

  const related = blogArticles
    .filter((a) => a.slug !== slug && a.category === article.category)
    .slice(0, 2)

  return (
    <>
      {/* ── Article Hero ── */}
      <section className="section-padding pt-32 border-b border-card-border relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden opacity-20" aria-hidden="true">
          <Image
            src={heroImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="container-custom relative z-10">
          <SectionReveal>
            <Link
              href="/resources/"
              className="inline-flex items-center min-h-[44px] text-secondary hover:text-primary mb-8 transition-colors text-sm font-body font-medium gap-1.5"
            >
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Resources
            </Link>

            <div className="flex items-center gap-3 mb-5 flex-wrap">
              <span className="px-3 py-1 bg-primary/8 text-secondary text-xs font-body font-semibold rounded-full">
                {article.category}
              </span>
              <span className="text-primary/50 text-xs font-body">{article.date}</span>
              <span className="text-primary/35" aria-hidden="true">·</span>
              <span className="text-primary/55 text-xs font-body">{readingTime} min read</span>
            </div>

            <h1 className="heading-display text-primary mb-4 md:mb-5 max-w-3xl">
              {article.title}
            </h1>
            <p className="text-primary/70 text-base md:text-lg max-w-2xl leading-relaxed">
              {article.excerpt}
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* ── Article Body ── */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-2xl">
            {article.sections.map((section, i) => (
              <SectionReveal key={i} delay={Math.min(i * 0.04, 0.16)}>
                <div className="mb-8 md:mb-10">
                  {section.heading && (
                    <h2 className="font-display font-semibold text-lg md:text-xl text-primary mb-3">
                      {section.heading}
                    </h2>
                  )}
                  <p className="text-primary/80 text-base md:text-lg leading-[1.85] font-light">
                    {section.body}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Related articles ── */}
      {related.length > 0 && (
        <section className="section-padding-tight bg-page/50">
          <div className="container-custom">
            <SectionReveal>
              <p className="label-section mb-3">Keep reading</p>
              <h2 className="heading-section text-primary mb-8">Related articles</h2>
            </SectionReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((a) => (
                <SectionReveal key={a.slug} delay={0.05}>
                  <Link href={`/resources/${a.slug}/`} className="group block card-base card-hover p-6 h-full">
                    <span className="inline-block px-2.5 py-1 bg-secondary/10 text-secondary text-xs font-body font-semibold rounded-full border border-secondary/20 mb-3">
                      {a.category}
                    </span>
                    <h3 className="font-display font-semibold text-lg text-primary mb-2 group-hover:text-secondary transition-colors leading-snug">
                      {a.title}
                    </h3>
                    <p className="text-primary/65 text-sm leading-relaxed line-clamp-2">{a.excerpt}</p>
                    <div className="flex items-center text-secondary text-sm font-body font-semibold mt-4 group-hover:translate-x-1 transition-transform duration-300">
                      Read article
                      <svg className="w-4 h-4 ml-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </Link>
                </SectionReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <PageCta
        title="Need expert environmental guidance?"
        description="Our consultants can help you navigate environmental compliance, ESG reporting, and regulatory requirements — specific to your business and sector."
        buttonText="Book a Free Consultation"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
    </>
  )
}
