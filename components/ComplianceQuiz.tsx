"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import CtaButton from '@/components/CtaButton'

const questions = [
  {
    id: 'industry',
    short: 'Sector',
    question: 'What best describes your organisation?',
    options: [
      { label: 'Manufacturing / Industrial unit', value: 'manufacturing' },
      { label: 'Construction / Infrastructure project', value: 'construction' },
      { label: 'Healthcare / Hospital / Clinic', value: 'healthcare' },
      { label: 'Government / Public sector body', value: 'government' },
      { label: 'MSME / Small business', value: 'msme' },
      { label: 'Other', value: 'other' },
    ],
  },
  {
    id: 'size',
    short: 'Scale',
    question: 'What is your approximate annual turnover or project cost?',
    options: [
      { label: 'Under ₹1 crore', value: 'tiny' },
      { label: '₹1–10 crore', value: 'small' },
      { label: '₹10–100 crore', value: 'medium' },
      { label: 'Over ₹100 crore', value: 'large' },
    ],
  },
  {
    id: 'consent',
    short: 'CTO Status',
    question: 'Do you have a valid Consent to Operate (CTO) from your State Pollution Control Board?',
    options: [
      { label: 'Yes, valid and current', value: 'yes_valid' },
      { label: 'Yes, but it has expired', value: 'yes_expired' },
      { label: 'No / Not applicable', value: 'no' },
      { label: 'Not sure', value: 'unsure' },
    ],
  },
  {
    id: 'eia',
    short: 'EIA / EC',
    question: 'Has your project undergone a formal Environmental Impact Assessment (EIA)?',
    options: [
      { label: 'Yes, EC clearance obtained', value: 'yes' },
      { label: 'In progress', value: 'in_progress' },
      { label: 'Not yet — we need to check', value: 'no' },
      { label: 'Not required for our project', value: 'not_required' },
    ],
  },
  {
    id: 'esg',
    short: 'ESG / BRSR',
    question: 'Are you required to report on ESG or sustainability performance?',
    options: [
      { label: 'Yes — SEBI BRSR mandated', value: 'brsr' },
      { label: 'Yes — supply chain / lender requirement', value: 'voluntary' },
      { label: 'No, but we want to start', value: 'aspiring' },
      { label: 'Not currently', value: 'no' },
    ],
  },
]

function getRiskLevel(answers: Record<string, string>): {
  level: 'low' | 'medium' | 'high'
  summary: string
  services: string[]
  primarySlug: string
} {
  let score = 0
  if (answers.consent === 'yes_expired' || answers.consent === 'unsure') score += 2
  if (answers.consent === 'no') score += 3
  if (answers.eia === 'no') score += 2
  if (answers.size === 'large' || answers.size === 'medium') score += 1
  if (answers.esg === 'brsr') score += 1

  const services: string[] = []
  let primarySlug = 'environmental-compliance'

  if (answers.eia === 'no' || answers.eia === 'in_progress') {
    services.push('Environmental Impact Assessment')
    primarySlug = 'environmental-impact-assessments'
  }
  if (answers.consent !== 'yes_valid') {
    services.push('Consent to Operate (CTO) Advisory')
  }
  if (answers.esg === 'brsr' || answers.esg === 'voluntary') {
    services.push('ESG Consultancy & BRSR Reporting')
    if (services.length === 1) primarySlug = 'esg-disclosure-reporting'
  }
  if (answers.industry === 'healthcare') {
    services.push('Biomedical Waste Management Advisory')
  }
  if (services.length === 0) {
    services.push('Environmental Compliance Audit', 'Ongoing Monitoring Programme')
    primarySlug = 'environmental-monitoring'
  }

  if (score >= 5) {
    return {
      level: 'high',
      summary:
        'Your responses indicate significant compliance gaps that may expose your organisation to regulatory risk, NGT action, or operational disruption. We recommend a compliance audit as a priority.',
      services,
      primarySlug,
    }
  }
  if (score >= 2) {
    return {
      level: 'medium',
      summary:
        'Your organisation has some compliance gaps worth addressing proactively. Early action is significantly cheaper than reactive remediation.',
      services,
      primarySlug,
    }
  }
  return {
    level: 'low',
    summary:
      'Your compliance position appears reasonably strong. A periodic audit will confirm this and identify any emerging obligations.',
    services,
    primarySlug,
  }
}

export default function ComplianceQuiz() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [done, setDone] = useState(false)

  const q = questions[step]

  const handleAnswer = (value: string) => {
    const newAnswers = { ...answers, [q.id]: value }
    setAnswers(newAnswers)
    if (step < questions.length - 1) {
      setStep(step + 1)
    } else {
      setDone(true)
    }
  }

  const reset = () => {
    setStep(0)
    setAnswers({})
    setDone(false)
  }

  const result = done ? getRiskLevel(answers) : null

  const riskColors = {
    low: {
      bg: 'bg-sage/15 dark:bg-sage/10',
      border: 'border-sage/35',
      text: 'text-primary',
      badge: 'bg-secondary/15 text-secondary dark:bg-secondary/20',
    },
    medium: {
      bg: 'bg-gold/10 dark:bg-gold/15',
      border: 'border-gold/30 dark:border-gold/40',
      text: 'text-primary',
      badge: 'bg-gold/20 text-gold-dark dark:text-gold-light',
    },
    high: {
      bg: 'bg-red-50 dark:bg-red-950/45',
      border: 'border-red-200 dark:border-red-800/60',
      text: 'text-red-800 dark:text-red-200',
      badge: 'bg-red-100 text-red-800 dark:bg-red-900/70 dark:text-red-100',
    },
  }

  const contactHref = result
    ? `/contact/?service=${result.primarySlug}&quiz=${encodeURIComponent(
        `${result.level.toUpperCase()} risk (${result.services.join(', ')})`
      )}`
    : '/contact/'

  return (
    <div className="rounded-3xl border border-card-border bg-card/90 p-6 md:p-8 lg:p-10 shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left step rail */}
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-card-border pb-6 lg:pb-0 lg:pr-8">
          <p className="font-mono text-[11px] uppercase tracking-widest text-secondary font-semibold mb-4">
            Diagnostic Progress
          </p>
          <ol className="space-y-2.5">
            {questions.map((item, idx) => {
              const isCompleted = done || idx < step
              const isCurrent = !done && idx === step
              return (
                <li
                  key={item.id}
                  className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-body transition-colors ${
                    isCurrent
                      ? 'bg-secondary/12 text-primary font-semibold'
                      : isCompleted
                      ? 'text-primary/80'
                      : 'text-primary/45'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full font-mono text-[11px] flex items-center justify-center shrink-0 border ${
                      isCompleted
                        ? 'bg-secondary text-cream dark:text-forest-deep border-secondary'
                        : isCurrent
                        ? 'border-secondary text-secondary'
                        : 'border-card-border text-primary/45'
                    }`}
                  >
                    {isCompleted ? '✓' : idx + 1}
                  </span>
                  <span>{item.short}</span>
                </li>
              )
            })}
          </ol>
        </div>

        {/* Right interactive card */}
        <div className="lg:col-span-8">
          {!done ? (
            <div>
              <p className="font-mono text-xs font-semibold text-primary/60 uppercase tracking-wider mb-3">
                Question {step + 1} of {questions.length}
              </p>
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.16 }}
              >
                <h3 className="font-display font-semibold text-2xl md:text-3xl text-primary mb-6 leading-snug">
                  {q.question}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {q.options.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleAnswer(opt.value)}
                      className="text-left px-4 py-3.5 rounded-xl border border-card-border bg-page-elevated hover:border-secondary hover:bg-secondary/10 text-primary text-sm font-body transition-all min-h-[52px] active:scale-[0.98]"
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </motion.div>
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="mt-5 inline-flex items-center min-h-[36px] text-xs font-medium text-primary/70 hover:text-primary transition-colors"
                >
                  ← Previous question
                </button>
              )}
            </div>
          ) : result ? (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22 }}>
              <div
                className={`p-6 rounded-2xl border ${riskColors[result.level].bg} ${riskColors[result.level].border} mb-6`}
              >
                <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                  <h3 className="font-display font-semibold text-primary text-xl">
                    Your Compliance Assessment
                  </h3>
                  <span
                    className={`font-mono text-xs font-semibold px-3 py-1 rounded-full ${riskColors[result.level].badge}`}
                  >
                    {result.level === 'low'
                      ? 'Low Risk'
                      : result.level === 'medium'
                      ? 'Medium Risk'
                      : 'High Risk — Act Now'}
                  </span>
                </div>
                <p className={`text-sm leading-relaxed ${riskColors[result.level].text}`}>
                  {result.summary}
                </p>
              </div>
              <div className="mb-6">
                <p className="font-mono font-semibold text-xs uppercase tracking-wider text-primary/65 mb-3">
                  Recommended Services
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {result.services.map((s) => (
                    <li key={s} className="flex items-center gap-2.5 text-sm text-primary/85">
                      <span className="w-5 h-5 rounded-full bg-secondary/15 border border-secondary/25 flex items-center justify-center flex-shrink-0">
                        <svg className="w-2.5 h-2.5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex gap-3 flex-wrap">
                <CtaButton href={contactHref} size="sm">
                  Send Assessment to Consultant →
                </CtaButton>
                <CtaButton onClick={reset} variant="secondary" size="sm">
                  Retake Quiz
                </CtaButton>
              </div>
            </motion.div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
