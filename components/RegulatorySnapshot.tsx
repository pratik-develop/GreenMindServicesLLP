"use client"

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Clock, ShieldCheck } from 'lucide-react'

const tracks = [
  {
    id: 'eia',
    label: 'EIA Clearance',
    badge: 'MoEF&CC · SEIAA',
    title: 'Environmental Impact Assessment',
    timeline: '4–18 months',
    act: 'EIA Notification 2006',
    points: [
      'Category A & B1/B2 screening & ToR scoping',
      'Primary baseline surveys (air, water, soil, ecology)',
      'EMP formulation & public hearing support',
    ],
    href: '/services/environmental-impact-assessments/',
  },
  {
    id: 'cto',
    label: 'CTE / CTO',
    badge: 'APCB · State PCB',
    title: 'Consent to Establish & Operate',
    timeline: '4–12 weeks',
    act: 'Water Act 1974 · Air Act 1981',
    points: [
      'Complete PCB portal filing & process flow documentation',
      'ETP/STP, stack monitoring & hazardous waste compliance',
      'Inspection readiness & timely renewal management',
    ],
    href: '/services/environmental-compliance/',
  },
  {
    id: 'esg',
    label: 'BRSR / ESG',
    badge: 'SEBI · ISSB',
    title: 'ESG Disclosure & Carbon Accounting',
    timeline: '3–6 weeks',
    act: 'SEBI BRSR Core · GHG Protocol',
    points: [
      'BRSR & BRSR Core gap assessment and data architecture',
      'Scope 1, 2 & 3 GHG inventory using CEA/IPCC factors',
      'Third-party assurance readiness & net-zero roadmap',
    ],
    href: '/services/esg-disclosure-reporting/',
  },
]

export default function RegulatorySnapshot() {
  const [activeId, setActiveId] = useState(tracks[0].id)
  const active = tracks.find((t) => t.id === activeId) ?? tracks[0]

  return (
    <div className="relative rounded-3xl bg-card/95 border border-card-border shadow-2xl shadow-forest-deep/10 overflow-hidden backdrop-blur-xl">
      {/* Top bar */}
      <div className="px-5 py-4 border-b border-card-border bg-primary/[0.03] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-primary/75">
            Regulatory Pathways
          </span>
        </div>
        <span className="font-mono text-[11px] text-secondary font-medium px-2.5 py-0.5 rounded-full bg-secondary/10 border border-secondary/20">
          India &amp; Northeast
        </span>
      </div>

      {/* Tabs */}
      <div className="px-5 pt-4 flex gap-2 border-b border-card-border pb-3 overflow-x-auto" role="tablist" aria-label="Regulatory pathways">
        {tracks.map((track) => {
          const isSelected = track.id === active.id
          return (
            <button
              key={track.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(track.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-body font-semibold whitespace-nowrap transition-all min-h-[36px] ${
                isSelected
                  ? 'bg-forest-deep text-cream dark:bg-secondary dark:text-forest-deep shadow-sm'
                  : 'bg-primary/5 text-primary/75 hover:bg-primary/10 hover:text-primary'
              }`}
            >
              {track.label}
            </button>
          )
        })}
      </div>

      {/* Active content */}
      <div className="p-5 sm:p-6 space-y-5" role="tabpanel">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-secondary font-semibold mb-1">
            {active.badge}
          </p>
          <h2 className="font-display font-semibold text-2xl text-primary leading-snug">
            {active.title}
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-primary/[0.04] border border-card-border p-3">
            <div className="flex items-center gap-1.5 text-primary/60 text-[11px] font-mono uppercase mb-1">
              <Clock className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
              Typical Timeline
            </div>
            <p className="font-mono font-semibold text-sm text-primary">{active.timeline}</p>
          </div>
          <div className="rounded-xl bg-primary/[0.04] border border-card-border p-3">
            <div className="text-primary/60 text-[11px] font-mono uppercase mb-1">
              Framework
            </div>
            <p className="font-mono font-semibold text-xs text-primary truncate" title={active.act}>
              {active.act}
            </p>
          </div>
        </div>

        <ul className="space-y-2.5">
          {active.points.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-sm text-primary/80 leading-snug">
              <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="pt-2 border-t border-card-border flex items-center justify-between gap-4">
          <Link
            href={active.href}
            className="inline-flex items-center gap-1.5 text-sm font-body font-semibold text-secondary hover:text-primary transition-colors"
          >
            Explore pathway
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            href={`/contact/?service=${encodeURIComponent(active.href.split('/')[2])}`}
            className="inline-flex items-center justify-center px-3.5 py-2 rounded-xl bg-secondary/10 text-secondary hover:bg-secondary hover:text-cream text-xs font-body font-semibold transition-colors"
          >
            Scope project
          </Link>
        </div>
      </div>
    </div>
  )
}
