"use client"

import { motion, useAnimation, useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'

interface SectionRevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

export default function SectionReveal({ children, className = '', delay = 0 }: SectionRevealProps) {
  const prefersReducedMotion = useReducedMotion()
  const controls = useAnimation()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReducedMotion) {
      controls.set('visible')
      return
    }

    const node = ref.current
    if (!node) return

    // Reveal immediately if already near or above the viewport
    const rect = node.getBoundingClientRect()
    if (rect.top < window.innerHeight + 120) {
      controls.start('visible')
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          controls.start('visible')
          observer.unobserve(node)
        }
      },
      { threshold: 0.01, rootMargin: '120px 0px' }
    )

    observer.observe(node)

    return () => {
      observer.unobserve(node)
    }
  }, [controls, prefersReducedMotion])

  const variants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
        delay: Math.min(delay, 0.2),
      },
    },
  }

  return (
    <motion.div
      ref={ref}
      initial={prefersReducedMotion ? 'visible' : 'hidden'}
      animate={controls}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  )
}
