"use client"

import Link from 'next/link'
import Logo from './Logo'
import { trackEvent } from '@/lib/analytics'
import { SITE_INFO } from '@/lib/site'

function trackPhone(number: string) {
  trackEvent('phone_click', { location: 'footer', number })
}

function trackEmail() {
  trackEvent('email_click', { location: 'footer' })
}

function trackLinkedIn() {
  trackEvent('linkedin_click', { location: 'footer' })
}

function trackFooterLink(label: string, section: 'pages' | 'services' | 'legal') {
  trackEvent('footer_link_click', { label, section, location: 'footer' })
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-[1] bg-forest-deep text-cream border-t border-cream/10">
      <div className="container-custom pt-14 pb-24 md:pt-16 md:pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4 text-center sm:text-left">
            <div className="mb-4 flex justify-center sm:justify-start">
              <Logo variant="large" size="md" color="light" />
            </div>
            <p className="text-cream/75 text-sm leading-relaxed mx-auto sm:mx-0 max-w-xs">
              Environmental &amp; ESG compliance consultancy led by former CPCB and Assam PCB scientists — serving Northeast India and pan-India projects.
            </p>
            <div className="mt-4 flex items-center justify-center sm:justify-start gap-3">
              <a
                href={SITE_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GreenMind on LinkedIn"
                onClick={trackLinkedIn}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-cream/25 text-cream/85 hover:text-cream hover:bg-cream/10 transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.327-.024-3.037-1.851-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <span className="font-mono text-[11px] uppercase tracking-widest text-gold-light/85">
                {SITE_INFO.tagline}
              </span>
            </div>
          </div>

          {/* Pages */}
          <div className="lg:col-span-2">
            <h4 className="font-mono font-semibold text-[11px] uppercase tracking-widest text-cream/55 mb-3.5">
              Company
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'Home', href: '/' },
                { label: 'About', href: '/about/' },
                { label: 'Industries', href: '/industries/' },
                { label: 'Projects', href: '/projects/' },
                { label: 'Clients', href: '/clients/' },
                { label: 'Resources', href: '/resources/' },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    onClick={() => trackFooterLink(l.label, 'pages')}
                    className="text-cream/75 hover:text-cream text-xs transition-colors block py-0.5"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="font-mono font-semibold text-[11px] uppercase tracking-widest text-cream/55 mb-3.5">
              Advisory Pillars
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'EIA & Environmental Clearance', href: '/services/environmental-impact-assessments/' },
                { label: 'Waste & Pollution Management', href: '/services/environmental-compliance/' },
                { label: 'Monitoring & Field Studies', href: '/services/environmental-monitoring/' },
                { label: 'ESG, BRSR & Training', href: '/services/esg-disclosure-reporting/' },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    onClick={() => trackFooterLink(l.label, 'services')}
                    className="text-cream/75 hover:text-cream text-xs transition-colors block py-0.5"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="font-mono font-semibold text-[11px] uppercase tracking-widest text-cream/55 mt-6 mb-3">
              Legal
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'Privacy Policy', href: '/policies/privacy-policy/' },
                { label: 'Terms & Conditions', href: '/policies/terms-conditions/' },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    onClick={() => trackFooterLink(l.label, 'legal')}
                    className="text-cream/75 hover:text-cream text-xs transition-colors block py-0.5"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-mono font-semibold text-[11px] uppercase tracking-widest text-cream/55 mb-3.5">
              Guwahati Office
            </h4>
            <ul className="space-y-2.5 text-xs text-cream/80">
              <li>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  onClick={trackEmail}
                  className="hover:text-gold-light transition-colors whitespace-nowrap font-medium"
                >
                  {SITE_INFO.email}
                </a>
              </li>
              <li className="flex flex-col gap-1 font-mono">
                {SITE_INFO.phones.map((phone) => (
                  <a
                    key={phone.display}
                    href={phone.href}
                    onClick={() => trackPhone(phone.display)}
                    className="hover:text-gold-light transition-colors"
                  >
                    {phone.display}
                  </a>
                ))}
              </li>
              <li className="text-cream/65 leading-relaxed">
                {SITE_INFO.address.line1}
                <br />
                {SITE_INFO.address.line2}
                <br />
                {SITE_INFO.address.cityStatePin}
              </li>
              <li className="text-cream/55">{SITE_INFO.hours}</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-cream/15 mt-10 pt-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 text-xs md:pr-44">
            <span className="text-cream/60">
              © {year} {SITE_INFO.name}. All rights reserved.
            </span>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] text-cream/65">
              <span className="inline-flex items-center gap-1.5">
                <Logo variant="icon" size={16} color="light" />
                <span>DIPP243892</span>
              </span>
              <span className="text-cream/25" aria-hidden="true">·</span>
              <span>UDYAM-AS-16-0061467</span>
              <span className="text-cream/25" aria-hidden="true">·</span>
              <span>GSTIN 18ABDFG6856C1ZC</span>
              <span className="text-cream/25" aria-hidden="true">·</span>
              <span>LLP ID: ACS-2757</span>
              <span className="text-cream/25" aria-hidden="true">·</span>
              <span>ISO 9001 · 14001 · 29990</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
