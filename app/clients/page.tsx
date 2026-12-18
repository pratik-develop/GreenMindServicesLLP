import SectionReveal from '@/components/SectionReveal'
import PageCta from '@/components/PageCta'
import ForestBackground from '@/components/ForestBackground'
import StatsGrid from '@/components/StatsGrid'
import TestimonialsCarousel from '@/components/TestimonialsCarousel'
import { Building2, Award, Users, TrendingUp } from 'lucide-react'
import { buildPageMetadata } from '@/lib/seo'
import { CLIENT_TESTIMONIALS, COMPANY_STATS } from '@/lib/site'

export const metadata = buildPageMetadata({
  title: 'Clients',
  description:
    'Organisations across manufacturing, healthcare, infrastructure, real estate, and agribusiness that partner with GreenMind Services LLP.',
  path: '/clients/',
})

const clientCategories = [
  {
    icon: Building2,
    title: 'Manufacturing & Industrial Units',
    description: 'We serve manufacturing facilities across Northeast India needing CTO management, ETP commissioning, pollution monitoring, and compliance audits.',
    clients: [
      'Pharmaceutical manufacturers (CTO & ETP support)',
      'Agro-processing units (EIA & waste management)',
      'Food & beverage facilities (consent management)',
      'Textile & garment units (effluent compliance)',
    ]
  },
  {
    icon: Users,
    title: 'Healthcare & Institutional',
    description: 'Hospitals, clinics, and educational institutions requiring biomedical waste authorisation and environmental compliance.',
    clients: [
      'Pridhiram Memorial Hospital & Research Centre, Assam',
      'Multi-specialty hospitals (BMW authorisation)',
      'Medical colleges (environmental compliance)',
      'Diagnostic centres (CPCB authorisation)',
    ]
  },
  {
    icon: TrendingUp,
    title: 'Infrastructure & Real Estate',
    description: 'Infrastructure developers and real estate projects needing EIA, CRZ clearances, and environmental management plans.',
    clients: [
      'Industrial park developers (full EIA)',
      'Solar energy project developers',
      'Highway and road project contractors',
      'Real estate developers (CRZ & EC clearance)',
    ]
  },
  {
    icon: Award,
    title: 'Government & Agribusiness',
    description: 'Government bodies and agribusiness firms seeking environmental compliance, monitoring programmes, and ESG advisory.',
    clients: [
      'Krishnav Agro Ventures LLP, Assam',
      'Government infrastructure projects',
      'Agricultural processing cooperatives',
      'Public sector environmental programmes',
    ]
  }
]

export default function Clients() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[55vh] flex items-center overflow-hidden text-cream">
        <ForestBackground variant="ken" overlay="dark" scene="canopy" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-forest-deep/50 via-transparent to-transparent dark:from-forest-deep/70" />
        <div className="relative z-10 container-custom section-padding">
          <SectionReveal>
            <div className="max-w-4xl mx-auto text-center bg-gradient-to-b from-forest-deep/40 to-forest-deep/10 dark:from-forest-deep/60 dark:to-forest-deep/30 backdrop-blur-sm border border-cream/10 rounded-2xl p-6 md:p-10 shadow-2xl shadow-forest-deep/40">
              <p className="label-section text-gold-light mb-4">Our Clients</p>
              <h1 className="heading-display text-cream text-shadow-hero mb-6 tracking-tight">
                Our Valued Clients
              </h1>
              <p className="text-xl md:text-2xl text-cream/90 text-shadow-soft font-body max-w-3xl mx-auto leading-relaxed">
                Trusted by leading organizations across sectors for environmental excellence and sustainable growth.
              </p>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-page">
        <div className="container-custom">
          <StatsGrid stats={COMPANY_STATS} />
        </div>
      </section>

      {/* Client Categories */}
      <section className="section-padding bg-primary/5">
        <div className="container-custom">
          <SectionReveal>
            <div className="text-center mb-16">
              <p className="label-section mb-4">Client Segments</p>
              <h2 className="heading-section text-primary mb-4">
                Client Segments
              </h2>
              <p className="text-lg text-primary/65 font-body max-w-2xl mx-auto">
                Serving diverse organizations with tailored environmental solutions across multiple sectors.
              </p>
            </div>
          </SectionReveal>

          <div className="grid md:grid-cols-2 gap-8">
            {clientCategories.map((category, index) => (
              <SectionReveal key={category.title} delay={index * 0.1}>
                <div className="card-base card-hover p-6 md:p-8 h-full">
                  <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6">
                    <category.icon className="w-8 h-8 text-secondary" />
                  </div>
                  <h3 className="heading-card text-primary mb-3">
                    {category.title}
                  </h3>
                  <p className="text-primary/65 font-body mb-6 leading-relaxed">
                    {category.description}
                  </p>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-primary font-body mb-3">Key Clients:</h4>
                    <ul className="space-y-1">
                      {category.clients.map((client) => (
                        <li key={client} className="flex items-center text-sm text-primary/65 font-body">
                          <div className="w-1.5 h-1 bg-gold rounded-full mr-3" />
                          {client}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionReveal>
            <div className="text-center mb-16">
              <p className="label-section mb-4">What Our Clients Say</p>
              <h2 className="heading-section text-primary mb-4">
                Client Testimonials
              </h2>
              <p className="text-lg text-primary/65 font-body max-w-2xl mx-auto">
                Hear what our clients have to say about their experience working with GreenMind.
              </p>
            </div>
          </SectionReveal>

          <TestimonialsCarousel testimonials={CLIENT_TESTIMONIALS} />
        </div>
      </section>

      {/* ── CTA ── */}
      <PageCta
        title="Join Our Growing Family of Satisfied Clients"
        description="Experience the GreenMind difference and let us help you achieve your environmental and sustainability goals."
        buttonText="Become a Client"
      />
    </>
  )
}
