"use client"

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import CtaButton from './CtaButton'
import Logo from './Logo'
import { trackEvent } from '@/lib/analytics'
import { useTheme } from 'next-themes'
import { SITE_INFO } from '@/lib/site'

const navLinks = [
  { name: 'About', href: '/about/' },
  { name: 'Services', href: '/services/' },
  { name: 'Industries', href: '/industries/' },
  { name: 'Resources', href: '/resources/' },
  { name: 'Contact', href: '/contact/' },
]

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const logoColor = mounted && resolvedTheme === 'dark' ? 'light' : 'dark'

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      setIsVisible(y < lastScrollY || y < 100)
      setLastScrollY(y)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  const activeHref = navLinks.find((l) =>
    l.href === '/' ? pathname === '/' : pathname.startsWith(l.href.replace(/\/$/, ''))
  )?.href

  return (
    <motion.header
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 bg-forest-deep/90 md:bg-page/85 md:dark:bg-forest-deep/90 backdrop-blur-lg border-b border-cream/10 md:border-card-border shadow-sm"
    >
      <nav aria-label="Primary">
        <div className="container-custom">
          <div className="relative flex items-center h-16 md:h-20">
            {/* Mobile layout: emblem left, wordmark center, hamburger right */}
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

            {/* Desktop layout: full lockup left, nav right */}
            <div className="hidden md:flex items-center justify-between w-full gap-4">
              <Link
                href="/"
                className="flex items-center shrink-0 hover:opacity-85 transition-opacity"
                aria-label={`${SITE_INFO.name} - Home`}
                onClick={() => trackEvent('logo_click', { location: 'navbar' })}
              >
                <Logo variant="full" size="lg" color={logoColor} />
              </Link>

              <div className="flex items-center gap-2 lg:gap-4">
                {navLinks.map((link) => {
                  const isActive = link.href === activeHref
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={`relative text-sm font-body font-medium transition-colors py-2 px-1.5 whitespace-nowrap ${
                        isActive ? 'text-secondary font-semibold' : 'text-primary hover:text-secondary'
                      }`}
                      onClick={() => trackEvent('nav_link_click', { label: link.name, location: 'desktop' })}
                    >
                      {link.name}
                      {isActive && (
                        <span className="absolute bottom-0.5 left-1.5 right-1.5 h-[2.5px] bg-secondary rounded-full" />
                      )}
                    </Link>
                  )
                })}
                <a
                  href={SITE_INFO.phones[0].href}
                  aria-label="Call us"
                  onClick={() =>
                    trackEvent('phone_click', { location: 'navbar', number: SITE_INFO.phones[0].display })
                  }
                  className="hidden lg:flex items-center justify-center text-sm font-body text-primary/70 hover:text-secondary transition-colors min-h-[44px] min-w-[44px]"
                >
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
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
              className="md:hidden bg-forest-deep/95 border-t border-cream/10 overflow-y-auto max-h-[calc(100dvh-4rem)] backdrop-blur-lg"
            >
              <div className="container-custom py-6 space-y-1">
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
    </motion.header>
  )
}
