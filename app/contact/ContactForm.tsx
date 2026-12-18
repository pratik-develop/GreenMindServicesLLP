"use client"

import { useEffect, useId, useRef, useState } from 'react'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import SectionReveal from '@/components/SectionReveal'
import CtaButton from '@/components/CtaButton'
import FaqAccordion from '@/components/FaqAccordion'
import { trackEvent } from '@/lib/analytics'
import { SITE_INFO } from '@/lib/site'

const contactFaqs = [
  {
    question: 'What information should I prepare before the call?',
    answer:
      "A brief description of your project or facility, the regulatory obligation you're facing (e.g., EC clearance, CTO renewal, BRSR reporting), your industry and approximate scale, and your desired timeline. Don't worry if you're unsure — we ask the right questions.",
  },
  {
    question: 'Can I reschedule or cancel a consultation?',
    answer:
      "Yes. We understand that schedules change. Simply reply to the confirmation email or call us and we'll arrange a new time. We ask for at least 4 hours' notice where possible.",
  },
  {
    question: 'Do you handle urgent compliance matters?',
    answer:
      'Yes. For time-sensitive matters — an NGT notice, an expiring CTO, or an imminent inspection — please call us directly on +91 91810 18810 or mention the urgency in your message. We prioritise urgent enquiries.',
  },
  {
    question: 'Do you work with clients outside Assam and Northeast India?',
    answer:
      'Yes. While our physical office is in Guwahati, we serve clients across India. Field surveys are conducted with our partner network; reporting, advisory, and documentation work can be handled remotely.',
  },
  {
    question: 'What happens after I submit this form?',
    answer:
      'You will receive an acknowledgement email within minutes. A GreenMind consultant will call or email you within 24 business hours to discuss your requirement and schedule a free 30-minute scoping call.',
  },
]

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^[+\d\s\-().]{7,30}$/

export default function ContactForm() {
  const searchParams = useSearchParams()
  const formId = useId()
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)

  const [formData, setFormData] = useState({
    name: '',
    organisation: '',
    email: '',
    phone: '',
    service: '',
    message: '',
    gm_verify_check: '',
  })
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    phone: false,
    message: false,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const refParam = searchParams?.get('ref')
    const serviceParam = searchParams?.get('service')
    const quizParam = searchParams?.get('quiz')

    if (!refParam && !serviceParam && !quizParam) return

    setFormData((prev) => {
      let nextService = prev.service || serviceParam || ''
      let nextMessage = prev.message

      if (!nextMessage && refParam === 'checklist') {
        nextService = nextService || 'environmental-compliance'
        nextMessage =
          'Please send me the Environmental Compliance Checklist (PDF) for Indian businesses.'
      } else if (!nextMessage && quizParam) {
        nextMessage = `Compliance Diagnostic Summary: ${quizParam}.\n\nPlease help us scope the recommended actions and timeline.`
      }

      return { ...prev, service: nextService, message: nextMessage }
    })
  }, [searchParams])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleBlur = (field: 'name' | 'email' | 'phone' | 'message') => {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  const computeErrors = (t = touched) => {
    const errors: { name?: string; email?: string; phone?: string; message?: string } = {}
    if (t.name && !formData.name.trim()) {
      errors.name = 'Name is required.'
    }
    if (t.email) {
      if (!formData.email.trim()) {
        errors.email = 'Email is required.'
      } else if (!EMAIL_RE.test(formData.email.trim())) {
        errors.email = 'Please enter a valid email address.'
      }
    }
    if (t.phone && formData.phone.trim() && !PHONE_RE.test(formData.phone.trim())) {
      errors.phone = 'Please enter a valid phone number.'
    }
    if (t.message && !formData.message.trim()) {
      errors.message = 'Message is required.'
    }
    return errors
  }

  const errors = computeErrors()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const allTouched = { name: true, email: true, phone: true, message: true }
    setTouched(allTouched)
    const submitErrors = computeErrors(allTouched)

    if (Object.keys(submitErrors).length > 0) {
      if (submitErrors.name) nameRef.current?.focus()
      else if (submitErrors.email) emailRef.current?.focus()
      else if (submitErrors.phone) phoneRef.current?.focus()
      else if (submitErrors.message) messageRef.current?.focus()
      return
    }

    setIsSubmitting(true)
    setSubmitStatus('idle')
    setErrorMessage('')

    const submittedService = formData.service || 'general'

    try {
      const payload = {
        ...formData,
        source: searchParams?.get('ref') || 'contact_form',
        utm_source: searchParams?.get('utm_source') || undefined,
        utm_medium: searchParams?.get('utm_medium') || undefined,
        utm_campaign: searchParams?.get('utm_campaign') || undefined,
      }

      const res = await fetch('/api/enquiry/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        setSubmitStatus('success')
        setFormData({
          name: '',
          organisation: '',
          email: '',
          phone: '',
          service: '',
          message: '',
          gm_verify_check: '',
        })
        setTouched({ name: false, email: false, phone: false, message: false })
        trackEvent('contact_form_success', { service: submittedService })
      } else {
        const data = (await res.json().catch(() => null)) as { error?: string } | null
        setErrorMessage(
          data?.error || 'Something went wrong. Please try again or email us directly.'
        )
        setSubmitStatus('error')
        trackEvent('contact_form_error', { status: res.status })
      }
    } catch {
      setErrorMessage('Network error while sending your message. Please try again or call us directly.')
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const getInputClasses = (hasError: boolean) =>
    hasError
      ? 'form-input border-red-500 focus:border-red-500 focus:ring-red-500/20'
      : 'form-input'

  return (
    <>
      {/* ── Hero ── */}
      <section className="section-padding pt-32">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <SectionReveal>
              <p className="label-section mb-4">Contact us</p>
              <h1 className="heading-display text-primary mb-4 md:mb-6">
                We&apos;d love to hear from you
              </h1>
              <p className="text-base md:text-xl text-primary/70 max-w-2xl leading-relaxed mb-6">
                Fill in the enquiry form below to schedule a free 30-minute consultation with an environmental expert, and we&apos;ll respond within 24 hours.
              </p>
              <CtaButton
                href="#enquiry-form"
                eventName="cta_click"
                eventParams={{ location: 'contact_hero', label: 'Send an enquiry' }}
              >
                Send an enquiry
              </CtaButton>
            </SectionReveal>
            <SectionReveal delay={0.1}>
              <div className="relative rounded-2xl overflow-hidden h-56 sm:h-72 lg:h-80 mt-4 lg:mt-0">
                <Image
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=900&q=80"
                  alt="Environmental consultants collaborating"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/25 to-transparent" />
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* ── What happens next ── */}
      <section className="section-padding-tight border-b border-card-border">
        <div className="container-custom">
          <SectionReveal>
            <p className="label-section mb-6 text-center">What to expect</p>
            <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-5 left-[calc(16.7%+1rem)] right-[calc(16.7%+1rem)] h-px bg-primary/15"
              />
              {[
                {
                  step: '01',
                  title: 'We call within 24 hrs',
                  desc: 'A consultant reviews your message and calls or emails to understand your requirements.',
                },
                {
                  step: '02',
                  title: 'Free 30-min scoping call',
                  desc: 'We clarify your project, timeline, and obligations — no obligation, no charge.',
                },
                {
                  step: '03',
                  title: 'Proposal within 48 hrs',
                  desc: 'You receive a clear, itemised proposal with scope, deliverables, and fixed fee.',
                },
              ].map((item, i) => (
                <SectionReveal key={item.step} delay={Math.min(i * 0.06, 0.15)}>
                  <div className="text-center px-2">
                    <div className="w-12 h-12 rounded-full bg-primary/5 border border-card-border flex items-center justify-center mx-auto mb-3">
                      <span className="font-display font-bold text-secondary text-lg">{item.step}</span>
                    </div>
                    <h2 className="font-display font-semibold text-primary text-base mb-1.5">{item.title}</h2>
                    <p className="text-primary/65 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ── Contact block ── */}
      <section id="enquiry-form" className="section-padding bg-primary/5 scroll-mt-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 md:gap-10 lg:gap-12">
            {/* Left — contact details */}
            <div className="lg:col-span-2">
              <SectionReveal>
                <div className="space-y-8">
                  {submitStatus !== 'success' && (
                    <div>
                      <h2 className="heading-card text-primary mb-3">Book a free consultation</h2>
                      <p className="text-primary/70 mb-5 leading-relaxed text-sm">
                        Schedule a complimentary 30-minute discovery call with one of our consultants to discuss your requirements.
                      </p>
                      <CtaButton
                        href={`mailto:${SITE_INFO.email}`}
                        eventName="email_click"
                        eventParams={{ location: 'contact_page' }}
                      >
                        Email us directly
                      </CtaButton>
                    </div>
                  )}

                  {/* Office details */}
                  <div className="border-t border-card-border pt-8 space-y-5">
                    <div className="flex items-start gap-4">
                      <span className="w-11 h-11 rounded-full bg-primary/8 flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </span>
                      <div>
                        <p className="font-body font-semibold text-primary text-sm mb-1">Office</p>
                        <p className="text-primary/70 text-sm leading-relaxed">
                          {SITE_INFO.address.line1}
                          <br />
                          {SITE_INFO.address.line2}
                          <br />
                          {SITE_INFO.address.cityStatePin}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <span className="w-11 h-11 rounded-full bg-primary/8 flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </span>
                      <div>
                        <p className="font-body font-semibold text-primary text-sm mb-1">Email</p>
                        <a
                          href={`mailto:${SITE_INFO.email}`}
                          className="text-secondary text-sm hover:underline"
                        >
                          {SITE_INFO.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <span className="w-11 h-11 rounded-full bg-primary/8 flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </span>
                      <div>
                        <p className="font-body font-semibold text-primary text-sm mb-1">Phone</p>
                        {SITE_INFO.phones.map((phone) => (
                          <a
                            key={phone.display}
                            href={phone.href}
                            className="text-secondary text-sm hover:underline block"
                          >
                            {phone.display}
                          </a>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <span className="w-11 h-11 rounded-full bg-primary/8 flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </span>
                      <div>
                        <p className="font-body font-semibold text-primary text-sm mb-1">Office hours</p>
                        <p className="text-primary/70 text-sm">
                          Monday – Friday
                          <br />
                          9:00 AM – 6:00 PM IST
                        </p>
                      </div>
                    </div>

                    {/* OpenStreetMap embed */}
                    <div className="mt-2 rounded-xl overflow-hidden border border-card-border">
                      <iframe
                        src="https://www.openstreetmap.org/export/embed.html?bbox=91.6762%2C26.0936%2C91.7362%2C26.1336&layer=mapnik&marker=26.1136%2C91.7062"
                        width="100%"
                        height="200"
                        loading="lazy"
                        title="GreenMind Services LLP office location map"
                        className="w-full h-48 block border-0"
                      />
                    </div>

                    <a
                      href="https://www.google.com/maps/dir/?api=1&destination=26.1136,91.7062"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-secondary text-sm font-body font-semibold hover:underline min-h-[44px]"
                    >
                      <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                      </svg>
                      Get directions
                    </a>
                  </div>
                </div>
              </SectionReveal>
            </div>

            {/* Right — form */}
            <div className="lg:col-span-3">
              <SectionReveal delay={0.1}>
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  aria-labelledby={`${formId}-heading`}
                  className="bg-card/85 backdrop-blur-sm rounded-2xl p-5 md:p-8 border border-card-border space-y-5"
                >
                  <h2 id={`${formId}-heading`} className="heading-card text-primary">
                    Send us a message
                  </h2>

                  <div role="status" aria-live="polite">
                    {submitStatus === 'success' && (
                      <div className="p-6 rounded-xl bg-sage/15 border border-sage/35 text-center">
                        <div className="w-12 h-12 rounded-full bg-sage/25 flex items-center justify-center mx-auto mb-3">
                          <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <h3 className="font-display font-semibold text-primary text-lg mb-1">Message received!</h3>
                        <p className="text-primary/75 text-sm">
                          We respond to all enquiries within 24 business hours. You&apos;ll hear from us soon.
                        </p>
                      </div>
                    )}
                    {submitStatus === 'error' && (
                      <div
                        role="alert"
                        className="p-4 md:p-5 bg-red-50 dark:bg-red-950/50 border border-red-300 dark:border-red-800 text-red-800 dark:text-red-200 rounded-xl text-sm md:text-base flex items-start gap-3"
                      >
                        <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{errorMessage}</span>
                      </div>
                    )}
                  </div>

                  {submitStatus !== 'success' && (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor={`${formId}-name`} className="form-label">
                            Name <span className="text-secondary" aria-hidden="true">*</span>
                          </label>
                          <input
                            ref={nameRef}
                            id={`${formId}-name`}
                            type="text"
                            name="name"
                            required
                            autoComplete="name"
                            value={formData.name}
                            onChange={handleChange}
                            onBlur={() => handleBlur('name')}
                            aria-invalid={errors.name ? 'true' : 'false'}
                            aria-describedby={errors.name ? `${formId}-name-error` : undefined}
                            placeholder="Your name"
                            className={getInputClasses(!!errors.name)}
                          />
                          {errors.name && (
                            <p id={`${formId}-name-error`} className="text-red-600 dark:text-red-300 text-xs mt-1.5">
                              {errors.name}
                            </p>
                          )}
                        </div>
                        <div>
                          <label htmlFor={`${formId}-organisation`} className="form-label">
                            Organisation
                          </label>
                          <input
                            id={`${formId}-organisation`}
                            type="text"
                            name="organisation"
                            autoComplete="organization"
                            value={formData.organisation}
                            onChange={handleChange}
                            placeholder="Company or org name"
                            className="form-input"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor={`${formId}-email`} className="form-label">
                            Email <span className="text-secondary" aria-hidden="true">*</span>
                          </label>
                          <input
                            ref={emailRef}
                            id={`${formId}-email`}
                            type="email"
                            name="email"
                            required
                            autoComplete="email"
                            autoCorrect="off"
                            autoCapitalize="none"
                            spellCheck={false}
                            value={formData.email}
                            onChange={handleChange}
                            onBlur={() => handleBlur('email')}
                            aria-invalid={errors.email ? 'true' : 'false'}
                            aria-describedby={errors.email ? `${formId}-email-error` : undefined}
                            placeholder="you@example.com"
                            className={getInputClasses(!!errors.email)}
                          />
                          {errors.email && (
                            <p id={`${formId}-email-error`} className="text-red-600 dark:text-red-300 text-xs mt-1.5">
                              {errors.email}
                            </p>
                          )}
                        </div>
                        <div>
                          <label htmlFor={`${formId}-phone`} className="form-label">
                            Phone
                          </label>
                          <input
                            ref={phoneRef}
                            id={`${formId}-phone`}
                            type="tel"
                            name="phone"
                            autoComplete="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            onBlur={() => handleBlur('phone')}
                            aria-invalid={errors.phone ? 'true' : 'false'}
                            aria-describedby={errors.phone ? `${formId}-phone-error` : undefined}
                            placeholder="+91 98765 43210"
                            className={getInputClasses(!!errors.phone)}
                          />
                          {errors.phone && (
                            <p id={`${formId}-phone-error`} className="text-red-600 dark:text-red-300 text-xs mt-1.5">
                              {errors.phone}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label htmlFor={`${formId}-service`} className="form-label">
                          Service of interest
                        </label>
                        <select
                          id={`${formId}-service`}
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="form-select"
                        >
                          <option value="">Select a service…</option>
                          <option value="environmental-impact-assessments">Environmental Impact Assessments</option>
                          <option value="environmental-compliance">Environmental Compliance</option>
                          <option value="environmental-monitoring">Environmental Monitoring</option>
                          <option value="esg-disclosure-reporting">ESG Disclosure &amp; Reporting</option>
                          <option value="other">Other / Not Sure</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor={`${formId}-message`} className="form-label">
                          Message <span className="text-secondary" aria-hidden="true">*</span>
                        </label>
                        <textarea
                          ref={messageRef}
                          id={`${formId}-message`}
                          name="message"
                          required
                          rows={5}
                          value={formData.message}
                          onChange={handleChange}
                          onBlur={() => handleBlur('message')}
                          aria-invalid={errors.message ? 'true' : 'false'}
                          aria-describedby={errors.message ? `${formId}-message-error` : undefined}
                          placeholder="Briefly describe your project or requirements…"
                          className={getInputClasses(!!errors.message)}
                        />
                        {errors.message && (
                          <p id={`${formId}-message-error`} className="text-red-600 dark:text-red-300 text-xs mt-1.5">
                            {errors.message}
                          </p>
                        )}
                      </div>

                      {/* Honeypot — hidden from humans & assistive tech */}
                      <input
                        type="text"
                        name="gm_verify_check"
                        value={formData.gm_verify_check}
                        onChange={handleChange}
                        className="visually-hidden"
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                      />

                      <p className="text-xs text-primary/65 flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        We respond to all enquiries within 24 business hours
                      </p>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full min-h-[48px] px-8 py-3.5 bg-gradient-to-br from-forest-mid to-forest-deep text-cream font-body font-semibold text-sm rounded-xl shadow-lg hover:shadow-xl transition-shadow disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <span className="flex items-center justify-center gap-2">
                            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            Sending…
                          </span>
                        ) : (
                          'Send Message'
                        )}
                      </button>
                    </>
                  )}
                </form>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionReveal>
            <div className="mb-12">
              <p className="label-section mb-4">FAQ</p>
              <h2 className="heading-section text-primary mb-4">Frequently asked questions</h2>
              <p className="text-primary/70 max-w-2xl leading-relaxed">
                Here are the questions our clients ask most before getting in touch.
              </p>
            </div>
          </SectionReveal>
          <div className="max-w-3xl">
            <FaqAccordion faqs={contactFaqs} />
          </div>
        </div>
      </section>

      {/* ── Closing CTA ── */}
      <section className="bg-forest-deep section-padding">
        <div className="container-custom">
          <SectionReveal>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 md:gap-12 text-center md:text-left">
              <div className="max-w-xl mx-auto md:mx-0">
                <h2 className="heading-section text-cream mb-2">Prefer to talk it through?</h2>
                <p className="text-cream/80 text-sm md:text-base leading-relaxed">
                  Skip the form and speak with an environmental expert directly. We respond to every enquiry within 24 business hours.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0 justify-center">
                <a
                  href={SITE_INFO.phones[0].href}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-gold text-forest-deep font-body font-semibold text-sm shadow-lg hover:shadow-xl transition-shadow"
                >
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {SITE_INFO.phones[0].display}
                </a>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl border border-cream/35 text-cream font-body font-semibold text-sm hover:bg-cream/10 transition-colors"
                >
                  Email us
                </a>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  )
}
