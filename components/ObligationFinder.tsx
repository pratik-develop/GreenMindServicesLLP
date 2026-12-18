"use client"

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Building2, Factory, HeartPulse, TrendingUp } from 'lucide-react'

const triggers = [
  {
    id: 'manufacturing',
    label: 'Manufacturing / Plant',
    icon: Factory,
    obligations: ['Consent to Establish (CTE) & Operate (CTO)', 'Hazardous Waste Authorisation & Manifests', 'Quarterly Stack, Ambient Air & ETP Monitoring'],
    acts: 'Environment Protection Act 1986 · Water & Air Acts',
    risk: 'Operating without valid CTO or exceeding discharge norms can trigger PCB closure or NGT penalties.',
    serviceSlug: 'environmental-compliance',
    serviceName: 'Waste & Pollution Management',
  },
  {
    id: 'infrastructure',
    label: 'Infrastructure / Real Estate',
    icon: Building2,
    obligations: ['Environmental Clearance (Category A / B1 / B2)', 'Environmental Management Plan (EMP) & Public Hearing', 'Baseline Environmental & Biodiversity Studies'],
    acts: 'EIA Notification 2006 · CRZ Notification 2019',
    risk: 'MoEF&CC or SEIAA clearance is mandatory prior to site excavation or construction.',
    serviceSlug: 'environmental-impact-assessments',
    serviceName: 'Environmental Impact Survey & Compliance',
  },
  {
    id: 'healthcare',
    label: 'Hospital / Lab / Clinic',
    icon: HeartPulse,
    obligations: ['Annual Biomedical Waste (BMW) Authorisation', 'CBWTF Tie-up & Segregated Storage Compliance', 'Liquid Effluent & STP Compliance Monitoring'],
    acts: 'BMW Management Rules 2016 · CPCB Guidelines',
    risk: 'Every bed-holding facility and diagnostic lab must hold active BMW authorisation.',
    serviceSlug: 'environmental-monitoring',
    serviceName: 'Environmental Monitoring & Studies',
  },
  {
    id: 'esg',
    label: 'Listed Co. / Supply Chain',
    icon: TrendingUp,
    obligations: ['SEBI BRSR & BRSR Core Reasonable Assurance', 'Scope 1, 2 & 3 Carbon Footprint (tCO₂e)', 'CSR & EHS Capacity-Building Workshops'],
    acts: 'SEBI BRSR Core · GHG Protocol · Companies Act 2013',
    risk: 'Top-1000 listed firms and global supply-chain vendors face mandatory verified ESG disclosures.',
    serviceSlug: 'esg-disclosure-reporting',
    serviceName: 'Training, Advisory & Social Responsibility',
  },
]

export default function ObligationFinder() {
  const [selectedId, setSelectedId] = useState(triggers[0].id)
  const current = triggers.find((t) => t.id === selectedId) ?? triggers[0]

  return (
    <div className="mt-10 rounded-3xl border border-card-border bg-card/85 p-6 md:p-8 shadow-sm">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-card-border">
        <div>
          <p className="label-section mb-1.5">Obligation Matcher</p>
          <h3 className="font-display font-semibold text-2xl md:text-3xl text-primary">
            Identify what your facility requires
          </h3>
        </div>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select your sector">
          {triggers.map((item) => {
            const active = item.id === current.id
            const Icon = item.icon
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(item.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-body font-semibold transition-all min-h-[42px] border ${
                  active
                    ? 'bg-forest-deep text-cream border-forest-deep dark:bg-secondary dark:text-forest-deep dark:border-secondary shadow-sm'
                    : 'bg-page-elevated text-primary/75 border-card-border hover:border-secondary/50 hover:text-primary'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                {item.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center" role="tabpanel">
        <div className="lg:col-span-7 space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-wider text-secondary font-semibold">
            {current.acts}
          </p>
          <ul className="space-y-2.5">
            {current.obligations.map((ob) => (
              <li key={ob} className="flex items-start gap-2.5 text-sm md:text-base text-primary/85">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gold shrink-0" aria-hidden="true" />
                <span>{ob}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-primary/65 bg-gold/10 border border-gold/25 rounded-xl px-4 py-2.5 mt-3">
            <strong className="text-primary">Compliance note:</strong> {current.risk}
          </p>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-primary/[0.04] border border-card-border p-5 flex flex-col justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-primary/55 mb-1">
              Recommended Practice
            </p>
            <p className="font-display font-semibold text-xl text-primary mb-2">
              {current.serviceName}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={`/services/${current.serviceSlug}/`}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-card-border bg-page-elevated text-primary hover:border-secondary text-xs font-body font-semibold transition-colors min-h-[40px]"
            >
              View service details
            </Link>
            <Link
              href={`/contact/?service=${current.serviceSlug}`}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-secondary text-cream dark:text-forest-deep text-xs font-body font-semibold hover:brightness-110 transition-all min-h-[40px]"
            >
              Scope this now
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
