"use client"

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ReactNode } from 'react'
import { trackEvent } from '@/lib/analytics'

interface CtaButtonProps {
  children: ReactNode
  onClick?: () => void
  href?: string
  className?: string
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  eventName?: string
  eventParams?: Record<string, any>
}

export default function CtaButton({
  children,
  onClick,
  href,
  className = '',
  variant = 'primary',
  size = 'md',
  eventName,
  eventParams,
}: CtaButtonProps) {
  const sizeStyles: Record<string, string> = {
    sm: 'px-6 py-2.5 text-sm min-h-[44px]',
    md: 'px-8 py-3 text-base min-h-[44px]',
    lg: 'px-10 py-4 text-lg min-h-[44px]',
  }

  const variantStyles: Record<string, string> = {
    primary:
      'bg-gradient-to-br from-forest-mid to-forest-deep text-cream font-semibold shadow-xl hover:shadow-2xl hover:shadow-forest-deep/40',
    secondary:
      'bg-transparent border-2 border-secondary text-secondary font-semibold hover:bg-secondary hover:text-cream hover:border-secondary',
    outline:
      'bg-transparent border-2 border-cream/60 text-cream font-semibold hover:bg-secondary hover:border-secondary hover:text-cream',
  }

  const combinedClass = `inline-flex items-center justify-center font-body font-medium transition-all duration-200 rounded-xl hover:scale-[1.03] active:scale-[0.98] ${sizeStyles[size]} ${variantStyles[variant]} ${className}`

  const handleClick = () => {
    if (eventName) {
      trackEvent(eventName, eventParams)
    }
    onClick?.()
  }

  if (href) {
    const isExternal =
      href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')
    if (isExternal) {
      return (
        <a href={href} className={combinedClass} onClick={handleClick}>
          <span className="relative z-10">{children}</span>
        </a>
      )
    }
    return (
      <Link href={href} className={combinedClass} onClick={handleClick}>
        <span className="relative z-10">{children}</span>
      </Link>
    )
  }

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      className={combinedClass}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.16, type: 'spring', stiffness: 420, damping: 24 }}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  )
}
