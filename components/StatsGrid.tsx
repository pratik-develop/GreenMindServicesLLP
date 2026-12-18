"use client"

import { motion, useReducedMotion } from 'framer-motion'

interface Stat {
  value: number
  label: string
  suffix?: string
  prefix?: string
}

interface StatsGridProps {
  stats: Stat[]
}

export default function StatsGrid({ stats }: StatsGridProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.18), ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-primary mb-1 md:mb-2 leading-none">
            {stat.prefix ?? ''}
            {stat.value}
            {stat.suffix ?? ''}
          </p>
          <p className="text-primary/70 text-xs sm:text-sm md:text-base font-body font-medium mt-1">
            {stat.label}
          </p>
        </motion.div>
      ))}
    </div>
  )
}
