"use client"

import Image from "next/image"
import { motion } from "framer-motion"

interface LogoProps {
  variant?: "full" | "icon" | "wordmark" | "large"
  color?: "dark" | "light"
  size?: "sm" | "md" | "lg" | "xl" | number
  animate?: boolean
  className?: string
}

const theme = {
  dark: {
    tag: "#5A8F73",
  },
  light: {
    tag: "#A5D4BB",
  },
}

// Intrinsic optimised PNG dimensions
const INTRINSIC = {
  emblem:   { w: 360, h: 352 }, // logo-sm.png / logo-sm-light.png
  wordmark: { w: 640, h: 158 }, // logo-txt.png / logo-txt-light.png
  large:    { w: 640, h: 389 }, // logo-lg.png / logo-lg-light.png
}

const emblemSize = { sm: 36, md: 44, lg: 56, xl: 72 }
const lockupEmblemSize = { sm: 34, md: 40, lg: 50, xl: 64 }
const wordmarkHeight = { sm: 28, md: 34, lg: 42, xl: 54 }
const largeHeight = { sm: 56, md: 72, lg: 96, xl: 128 }

function sizeKey(size: NonNullable<LogoProps["size"]>): "sm" | "md" | "lg" | "xl" {
  return typeof size === "number" ? "md" : size
}

function Emblem({
  size,
  color = "dark",
  animate: anim,
}: {
  size: number
  color?: "dark" | "light"
  animate?: boolean
}) {
  const src = color === "light" ? "/logo-sm-light.png" : "/logo-sm.png"
  const img = (
    <Image
      src={src}
      alt="GreenMind emblem"
      width={size}
      height={Math.round((size * INTRINSIC.emblem.h) / INTRINSIC.emblem.w)}
      priority
      className="object-contain shrink-0"
      style={{ width: size, height: size }}
    />
  )

  if (!anim) return <span className="inline-block shrink-0 self-center">{img}</span>

  return (
    <motion.span
      className="inline-block shrink-0 self-center"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {img}
    </motion.span>
  )
}

function Wordmark({
  size,
  color = "dark",
}: {
  size: "sm" | "md" | "lg" | "xl"
  color?: "dark" | "light"
}) {
  const h = wordmarkHeight[size]
  const w = Math.round((h * INTRINSIC.wordmark.w) / INTRINSIC.wordmark.h)
  const src = color === "light" ? "/logo-txt-light.png" : "/logo-txt.png"

  return (
    <Image
      src={src}
      alt="GreenMind Services LLP"
      width={w}
      height={h}
      priority
      style={{ height: h, width: w }}
      className="shrink-0 self-center object-contain"
    />
  )
}

function LargeLockup({
  size,
  color = "dark",
}: {
  size: "sm" | "md" | "lg" | "xl"
  color?: "dark" | "light"
}) {
  const h = largeHeight[size]
  const w = Math.round((h * INTRINSIC.large.w) / INTRINSIC.large.h)
  const src = color === "light" ? "/logo-lg-light.png" : "/logo-lg.png"

  return (
    <Image
      src={src}
      alt="GreenMind Services LLP"
      width={w}
      height={h}
      style={{ height: h, width: w }}
      className="object-contain"
    />
  )
}

export default function Logo({
  variant   = "full",
  color     = "dark",
  size      = "md",
  animate   = false,
  className = "",
}: LogoProps) {
  const key   = sizeKey(size)
  const eSize = typeof size === "number" ? size : emblemSize[key]
  const lockupEmblem = typeof size === "number" ? size : lockupEmblemSize[key]

  const gap = {
    sm: 6,
    md: 8,
    lg: 10,
    xl: 12,
  }[key]

  if (variant === "icon") {
    return (
      <span className={`inline-block ${className}`} aria-label="GreenMind">
        <Emblem size={eSize} color={color} animate={animate} />
      </span>
    )
  }

  if (variant === "wordmark") {
    return (
      <span className={`inline-block ${className}`} aria-label="GreenMind Services LLP">
        <Wordmark size={key} color={color} />
      </span>
    )
  }

  if (variant === "large") {
    return (
      <span className={`inline-block ${className}`} aria-label="GreenMind Services LLP">
        <LargeLockup size={key} color={color} />
      </span>
    )
  }

  return (
    <span
      className={`inline-flex items-center ${className}`}
      style={{ gap }}
      aria-label="GreenMind Services LLP"
    >
      <Emblem size={lockupEmblem} color={color} animate={animate} />
      <Wordmark size={key} color={color} />
    </span>
  )
}

export function LogoLoader({
  size = 80,
  color = "dark",
  className = "",
}: {
  size?: number
  color?: "dark" | "light"
  className?: string
}) {
  const t = theme[color]
  return (
    <div className={`inline-flex flex-col items-center gap-3 ${className}`}>
      <Emblem size={size} color={color} animate />
      <motion.p
        className="text-xs font-body uppercase tracking-widest"
        style={{ color: t.tag }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.5, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Loading…
      </motion.p>
    </div>
  )
}

export function LogoWatermark({
  opacity   = 0.06,
  size      = 400,
  color     = "dark",
  className = "",
}: {
  opacity?: number
  size?: number
  color?: "dark" | "light"
  className?: string
}) {
  const src = color === "light" ? "/logo-sm-light.png" : "/logo-sm.png"
  return (
    <div
      className={`absolute pointer-events-none select-none ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <Image
        src={src}
        alt=""
        width={size}
        height={size}
        style={{ width: size, height: size, objectFit: "contain" }}
      />
    </div>
  )
}
