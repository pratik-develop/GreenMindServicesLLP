export const SITE_URL =
  (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.greenmindservices.in').replace(/\/+$/, '')

export const SITE_INFO = {
  name: 'GreenMind Services LLP',
  tagline: 'Preserve · Protect · Prosper',
  email: 'enquiries@greenmindservices.in',
  phones: [
    { display: '+91 91810 18810', href: 'tel:+919181018810' },
    { display: '+91 91810 18811', href: 'tel:+919181018811' },
  ],
  whatsappUrl:
    'https://wa.me/919181018811?text=Hi%20GreenMind%2C%20I%27d%20like%20to%20discuss%20my%20environmental%20compliance%20requirements.',
  linkedinUrl: 'https://www.linkedin.com/company/greenmind-services-llp',
  address: {
    line1: 'House No. 45, Jai Ram Boro Path',
    line2: 'Garchuk, Kamrup (M)',
    cityStatePin: 'Guwahati, Assam — 781035',
    short: 'House No. 45, Jai Ram Boro Path, Garchuk, Kamrup (M), Assam 781035',
    jurisdictionCity: 'Guwahati, Assam',
  },
  hours: 'Monday – Friday · 9:00 AM – 6:00 PM IST',
} as const

export const COMPANY_STATS = [
  { value: 50, label: 'Clients Served', suffix: '+' },
  { value: 35, label: 'Years Combined Exp.', suffix: '+' },
  { value: 10, label: 'Full-Time Team Members', suffix: '' },
  { value: 4, label: 'States Served', suffix: '+' },
]

export const CLIENT_TESTIMONIALS = [
  {
    quote:
      'GreenMind transformed our approach to environmental compliance. Their expertise in EIA helped us navigate complex regulatory requirements with complete confidence — we secured EC clearance 3 months ahead of schedule.',
    author: 'A.K.',
    role: 'Managing Director',
    company: 'Infrastructure Developer',
    sector: 'Infrastructure · Assam',
  },
  {
    quote:
      'The BRSR disclosure framework they built for us impressed our institutional investors and significantly simplified our annual ESG reporting cycle. Highly recommended for listed companies.',
    author: 'R.S.',
    role: 'Chief Financial Officer',
    company: 'Listed Manufacturing Company',
    sector: 'Manufacturing · NSE Listed',
  },
  {
    quote:
      'Professional, thorough, and deeply knowledgeable. GreenMind navigated us through a complex CRZ clearance that had stalled for 18 months with another consultant. They are now our permanent environmental partner.',
    author: 'P.M.',
    role: 'Operations Head',
    company: 'Real Estate Developer',
    sector: 'Real Estate · Northeast India',
  },
]
