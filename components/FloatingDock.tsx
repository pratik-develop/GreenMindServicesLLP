"use client"

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import { ArrowUp, MessageCircle, Moon, Phone, Sun } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'
import { SITE_INFO } from '@/lib/site'

export default function FloatingDock() {
  const pathname = usePathname()
  const { setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const [showMobileConsult, setShowMobileConsult] = useState(false)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setShowTop(y > 650)
      setShowMobileConsult(y > 360)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isDark = mounted && resolvedTheme === 'dark'
  const isContact = pathname.startsWith('/contact')

  return (
    <div
      className="fixed bottom-4 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:bottom-6 md:right-6 z-40
        flex items-center gap-1 p-1.5 rounded-full
        bg-forest-deep/92 dark:bg-page-elevated/92 text-cream dark:text-primary
        border border-cream/15 dark:border-card-border
        backdrop-blur-xl shadow-2xl shadow-forest-deep/30"
      role="region"
      aria-label="Quick actions"
    >
      {/* Theme Toggle */}
      <button
        type="button"
        onClick={() => setTheme(isDark ? 'light' : 'dark')}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        className="w-10 h-10 rounded-full flex items-center justify-center text-cream/85 dark:text-primary/85 hover:bg-cream/10 dark:hover:bg-primary/10 transition-colors"
      >
        {mounted ? (
          isDark ? <Sun className="w-4 h-4" aria-hidden="true" /> : <Moon className="w-4 h-4" aria-hidden="true" />
        ) : (
          <span className="w-4 h-4" aria-hidden="true" />
        )}
      </button>

      {/* Call */}
      <a
        href={SITE_INFO.phones[0].href}
        aria-label="Call GreenMind"
        onClick={() =>
          trackEvent('phone_click', { location: 'floating_dock', number: SITE_INFO.phones[0].display })
        }
        className="w-10 h-10 rounded-full flex items-center justify-center text-cream/85 dark:text-primary/85 hover:bg-cream/10 dark:hover:bg-primary/10 transition-colors"
      >
        <Phone className="w-4 h-4" aria-hidden="true" />
      </a>

      {/* WhatsApp */}
      <a
        href={SITE_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        onClick={() => trackEvent('whatsapp_click', { location: pathname, number: '+919181018811' })}
        className="w-10 h-10 rounded-full flex items-center justify-center bg-[#25D366] text-white hover:brightness-110 transition-all shadow-sm"
      >
        <MessageCircle className="w-4 h-4" aria-hidden="true" />
      </a>

      {/* Mobile inline Consult CTA when scrolled */}
      {!isContact && showMobileConsult && (
        <Link
          href="/contact/"
          onClick={() => trackEvent('cta_click', { location: 'floating_dock', label: 'Consult' })}
          className="md:hidden inline-flex items-center justify-center h-10 px-4 rounded-full bg-gold text-forest-deep font-body font-semibold text-xs whitespace-nowrap hover:brightness-105 transition-all"
        >
          Consult Us
        </Link>
      )}

      {/* Scroll to top */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="w-10 h-10 rounded-full flex items-center justify-center text-cream/85 dark:text-primary/85 hover:bg-cream/10 dark:hover:bg-primary/10 transition-colors border-l border-cream/15 dark:border-card-border ml-0.5 pl-0.5"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
