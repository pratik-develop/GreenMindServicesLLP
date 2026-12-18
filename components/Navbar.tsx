"use client"

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Phone } from 'lucide-react'
import CtaButton from './CtaButton'
import Logo from './Logo'
import { trackEvent } from '@/lib/analytics'
import { useTheme } from 'next-themes'
import { SITE_INFO } from '@/lib/site'

const navLinks = [
  { name: 'About', href: '/about/' },
  { name: 'Services', href: '/services/' },
  { name: 'Industries', href: '/industries/' },
  { name: 'Projects', href: '/projects/' },
  { name: 'Resources', href: '/resources/' },
  { name: 'Contact', href: '/contact/' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  const logoColor = mounted && resolvedTheme === 'dark' ? 'light' : 'dark'
  const activeHref = navLinks.find((l) =>
    l.href === '/' ? pathname === '/' : pathname.startsWith(l.href.replace(/\/$/, ''))
  )?.href

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-forest-deep/95 md:bg-page/90 md:dark:bg-forest-deep/92 backdrop-blur-xl border-b border-cream/10 md:border-card-border shadow-sm'
          : 'bg-forest-deep/90 md:bg-page/75 md:dark:bg-forest-deep/80 backdrop-blur-md border-b border-cream/10 md:border-card-border/60'
      }`}
    >
      <nav aria-label="Primary">
        <div className="container-custom">
          <div className="relative flex items-center h-16 md:h-[74px]">
            {/* Mobile layout */}
            <div className="grid grid-cols-[44px_1fr_44px] items-center w-full md:hidden">
              <Link
                href="/"
                className="contents"
                aria-label={`${SITE_INFO.name} - Home`}
                onClick={() => trackEvent('logo_click', { location: 'navbar' })}
              >
                <span className="flex items-center justify-start">
                  <Logo variant="icon" size="sm" color="light" />
                </span>
                <span className="flex items-center justify-center">
                  <Logo variant="wordmark" size="sm" color="light" />
                </span>
              </Link>

              <button
                type="button"
                className="flex items-center justify-center min-h-[44px] min-w-[44px] text-cream"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-nav-menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>

            {/* Desktop layout */}
            <div className="hidden md:flex items-center justify-between w-full gap-4">
              <Link
                href="/"
                className="flex items-center shrink-0 hover:opacity-85 transition-opacity"
                aria-label={`${SITE_INFO.name} - Home`}
                onClick={() => trackEvent('logo_click', { location: 'navbar' })}
              >
                <Logo variant="full" size="md" color={logoColor} />
              </Link>

              <div className="flex items-center gap-1 lg:gap-2">
                {navLinks.map((link) => {
                  const isActive = link.href === activeHref
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={`relative text-sm font-body font-medium transition-colors py-2 px-2.5 rounded-lg whitespace-nowrap ${
                        isActive
                          ? 'text-secondary font-semibold bg-secondary/8'
                          : 'text-primary/80 hover:text-primary hover:bg-primary/5'
                      }`}
                      onClick={() => trackEvent('nav_link_click', { label: link.name, location: 'desktop' })}
                    >
                      {link.name}
                    </Link>
                  )
                })}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={SITE_INFO.phones[0].href}
                  aria-label="Call us"
                  onClick={() =>
                    trackEvent('phone_click', { location: 'navbar', number: SITE_INFO.phones[0].display })
                  }
                  className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-medium text-primary/75 hover:text-secondary hover:bg-primary/5 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                  <span>{SITE_INFO.phones[0].display}</span>
                </a>
                <CtaButton
                  href="/contact/"
                  size="sm"
                  className="whitespace-nowrap"
                  eventName="cta_click"
                  eventParams={{ location: 'navbar', label: 'Book a Consultation' }}
                >
                  <span className="hidden lg:inline">Book a Consultation</span>
                  <span className="lg:hidden">Consult Us</span>
                </CtaButton>
              </div>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden bg-forest-deep/98 border-t border-cream/10 overflow-y-auto max-h-[calc(100dvh-4rem)] backdrop-blur-lg"
            >
              <div className="container-custom py-5 space-y-1">
                {navLinks.map((link) => {
                  const isActive = link.href === activeHref
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center min-h-[44px] text-sm font-body font-medium px-3 rounded-lg transition-colors ${
                        isActive
                          ? 'text-gold-light bg-cream/10 font-semibold'
                          : 'text-cream hover:text-gold-light hover:bg-cream/10'
                      }`}
                      onClick={() => {
                        setIsMobileMenuOpen(false)
                        trackEvent('nav_link_click', { label: link.name, location: 'mobile' })
                      }}
                    >
                      {link.name}
                    </Link>
                  )
                })}
                <div className="pt-4">
                  <CtaButton
                    href="/contact/"
                    className="w-full"
                    onClick={() => setIsMobileMenuOpen(false)}
                    eventName="cta_click"
                    eventParams={{ location: 'navbar_mobile', label: 'Book a Consultation' }}
                  >
                    Book a Consultation
                  </CtaButton>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
