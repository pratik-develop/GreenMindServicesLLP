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

function trackFooterLink(label: string, section: 'pages' | 'legal') {
  trackEvent('footer_link_click', { label, section, location: 'footer' })
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-[1] bg-forest-deep text-cream">
      <div className="container-custom pt-10 pb-24 md:pt-12 md:pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8">
          {/* Brand — Light logo lockup for dark footer */}
          <div className="sm:col-span-2 md:col-span-1 text-center md:text-left">
            <div className="mb-4 flex justify-center md:justify-start">
              <Logo variant="large" size="lg" color="light" />
            </div>
            <p className="text-cream/70 text-xs leading-relaxed mx-auto md:mx-0 max-w-[260px]">
              Environmental consultancy for sustainable growth across Northeast India.
            </p>
            <a
              href={SITE_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GreenMind on LinkedIn"
              onClick={trackLinkedIn}
              className="mt-3 inline-flex items-center justify-center w-10 h-10 rounded-full border border-cream/25 text-cream/85 hover:text-cream hover:bg-cream/10 transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.327-.024-3.037-1.851-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>

          {/* Pages */}
          <div>
            <h4 className="font-body font-semibold text-[11px] uppercase tracking-widest text-cream/60 mb-3">
              Pages
            </h4>
            <ul className="space-y-1.5">
              {[
                { label: 'Home', href: '/' },
                { label: 'About', href: '/about/' },
                { label: 'Services', href: '/services/' },
                { label: 'Industries', href: '/industries/' },
                { label: 'Projects', href: '/projects/' },
                { label: 'Clients', href: '/clients/' },
                { label: 'Resources', href: '/resources/' },
                { label: 'Contact', href: '/contact/' },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    onClick={() => trackFooterLink(l.label, 'pages')}
                    className="text-cream/75 hover:text-cream text-xs transition-colors py-0.5 block"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-body font-semibold text-[11px] uppercase tracking-widest text-cream/60 mb-3">
              Legal
            </h4>
            <ul className="space-y-1.5">
              {[
                { label: 'Privacy Policy', href: '/policies/privacy-policy/' },
                { label: 'Terms & Conditions', href: '/policies/terms-conditions/' },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    onClick={() => trackFooterLink(l.label, 'legal')}
                    className="text-cream/75 hover:text-cream text-xs transition-colors py-0.5 block"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body font-semibold text-[11px] uppercase tracking-widest text-cream/60 mb-3">
              Contact
            </h4>
            <ul className="space-y-2 text-xs text-cream/75">
              <li>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  onClick={trackEmail}
                  className="hover:text-cream transition-colors whitespace-nowrap"
                >
                  {SITE_INFO.email}
                </a>
              </li>
              <li className="flex flex-col gap-0.5">
                {SITE_INFO.phones.map((phone) => (
                  <a
                    key={phone.display}
                    href={phone.href}
                    onClick={() => trackPhone(phone.display)}
                    className="hover:text-cream transition-colors"
                  >
                    {phone.display}
                  </a>
                ))}
              </li>
              <li className="text-cream/60 leading-snug">
                {SITE_INFO.address.line1}
                <br />
                {SITE_INFO.address.line2}, {SITE_INFO.address.cityStatePin}
              </li>
              <li className="text-cream/55">Mon–Fri · 9 AM – 6 PM IST</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar with credentials */}
        <div className="border-t border-cream/15 mt-8 pt-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs md:pr-16 md:pl-14">
            <span className="text-cream/60">
              © {year} {SITE_INFO.name}. All rights reserved.
            </span>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-cream/65">
              <span className="flex items-center gap-1.5">
                <Logo variant="icon" size={16} color="light" />
                <span>DIPP243892</span>
              </span>
              <span className="hidden sm:inline text-cream/30" aria-hidden="true">·</span>
              <span>UDYAM-AS-16-0061467</span>
              <span className="hidden sm:inline text-cream/30" aria-hidden="true">·</span>
              <span>GSTIN 18ABDFG6856C1ZC</span>
              <span className="hidden sm:inline text-cream/30" aria-hidden="true">·</span>
              <span>LLP ID: ACS-2757</span>
              <span className="hidden sm:inline text-cream/30" aria-hidden="true">·</span>
              <span>ISO 9001 · ISO 14001 · ISO 29990</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
