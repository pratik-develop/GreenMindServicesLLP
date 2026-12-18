"use client"

import { useEffect, useId, useRef, useState } from 'react'
import Link from 'next/link'
import { CheckCircle2, FileText, X } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'

interface ChecklistModalProps {
  open: boolean
  onClose: () => void
}

export default function ChecklistModal({ open, onClose }: ChecklistModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const headingId = useId()
  const nameId = useId()
  const emailId = useId()

  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'fallback' | 'error'>('idle')
  const [errorText, setErrorText] = useState('')

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  // Safari fallback for closedby="any" light dismiss
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => onClose()
    dialog.addEventListener('close', handleClose)

    let cleanupFallback: (() => void) | undefined
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect()
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
      }
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e)
      }
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close()
      }
      dialog.addEventListener('pointerdown', onDown)
      dialog.addEventListener('pointerup', onUp)
      cleanupFallback = () => {
        dialog.removeEventListener('pointerdown', onDown)
        dialog.removeEventListener('pointerup', onUp)
      }
    }

    return () => {
      dialog.removeEventListener('close', handleClose)
      cleanupFallback?.()
    }
  }, [onClose])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorText('Please enter a valid email address.')
      setStatus('error')
      return
    }

    setStatus('submitting')
    setErrorText('')
    try {
      const res = await fetch('/api/subscribe/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), firstName: firstName.trim() || undefined }),
      })
      if (res.ok) {
        setStatus('success')
        trackEvent('newsletter_subscribe', { source: 'compliance_checklist_modal' })
      } else if (res.status === 503) {
        setStatus('fallback')
      } else {
        const data = (await res.json().catch(() => null)) as { error?: string } | null
        setErrorText(data?.error || 'Could not process your request. Please try again.')
        setStatus('error')
      }
    } catch {
      setStatus('fallback')
    }
  }

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby={headingId}
      className="m-auto w-[min(92vw,32rem)] rounded-3xl border border-card-border bg-page-elevated text-primary p-0 shadow-2xl"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-secondary/12 border border-secondary/20 flex items-center justify-center text-secondary shrink-0">
              <FileText className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-secondary font-semibold">
                Free 2-Page PDF Guide
              </p>
              <h1 id={headingId} className="font-display font-semibold text-2xl text-primary leading-tight">
                Compliance Checklist
              </h1>
            </div>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full flex items-center justify-center text-primary/65 hover:text-primary hover:bg-primary/8 transition-colors shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {status === 'success' ? (
          <div className="rounded-2xl bg-sage/15 border border-sage/35 p-5 text-center space-y-3">
            <CheckCircle2 className="w-9 h-9 text-secondary mx-auto" aria-hidden="true" />
            <p className="font-display font-semibold text-xl text-primary">You&apos;re on the list!</p>
            <p className="text-sm text-primary/75 leading-relaxed">
              We&apos;ve sent a welcome email to <strong className="text-primary">{email}</strong>. Need a tailored facility audit?
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <Link
                href="/contact/?ref=checklist"
                onClick={() => dialogRef.current?.close()}
                className="px-4 py-2.5 rounded-xl bg-secondary text-cream dark:text-forest-deep text-xs font-semibold"
              >
                Request Custom Audit
              </Link>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="px-4 py-2.5 rounded-xl border border-card-border text-xs font-semibold text-primary"
              >
                Done
              </button>
            </div>
          </div>
        ) : status === 'fallback' ? (
          <div className="rounded-2xl bg-primary/[0.04] border border-card-border p-5 space-y-3">
            <p className="text-sm text-primary/80 leading-relaxed">
              Direct newsletter delivery is currently routed through our consultant desk. Request your PDF checklist via our quick enquiry form and we&apos;ll email it right away.
            </p>
            <Link
              href="/contact/?ref=checklist"
              onClick={() => dialogRef.current?.close()}
              className="inline-flex items-center justify-center w-full min-h-[44px] px-5 py-2.5 rounded-xl bg-secondary text-cream dark:text-forest-deep text-sm font-semibold"
            >
              Continue to Request Form →
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <p className="text-sm text-primary/70 leading-relaxed">
              Enter your email to receive the Environmental Compliance Checklist (CTE/CTO, EIA Schedule triggers, BRSR Core, and Waste Authorisations) plus regulatory updates.
            </p>

            {status === 'error' && (
              <div role="alert" className="p-3 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-300 dark:border-red-800 text-xs text-red-800 dark:text-red-200">
                {errorText}
              </div>
            )}

            <div>
              <label htmlFor={nameId} className="form-label">
                First name <span className="text-primary/50 font-normal">(optional)</span>
              </label>
              <input
                id={nameId}
                type="text"
                autoComplete="given-name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Your first name"
                className="form-input"
              />
            </div>

            <div>
              <label htmlFor={emailId} className="form-label">
                Work email <span className="text-secondary" aria-hidden="true">*</span>
              </label>
              <input
                id={emailId}
                type="email"
                required
                autoFocus
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.in"
                className="form-input"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full min-h-[46px] px-6 py-3 rounded-xl bg-forest-deep text-cream dark:bg-secondary dark:text-forest-deep font-body font-semibold text-sm hover:brightness-110 transition-all disabled:opacity-60"
            >
              {status === 'submitting' ? 'Sending…' : 'Send Me the Checklist'}
            </button>

            <p className="text-center text-xs text-primary/60">
              Prefer direct contact?{' '}
              <Link
                href="/contact/?ref=checklist"
                onClick={() => dialogRef.current?.close()}
                className="text-secondary underline hover:text-primary"
              >
                Use the enquiry form instead
              </Link>
            </p>
          </form>
        )}
      </div>
    </dialog>
  )
}
