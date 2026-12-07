// Single source of facts about AureonCare, used by page metadata, structured
// data (JSON-LD), the sitemap and llms.txt. Keep claims here in line with the
// product: if a feature isn't shipped, it doesn't belong in this file.

export const SITE_URL = 'https://www.aureoncare.tech'

export const site = {
  name: 'AureonCare', // the product
  company: 'RAJ Technologies', // the company that makes it
  tagline: 'Health | Efficiency | Growth',
  shortDescription:
    'AureonCare is an all-in-one practice management platform for clinics: electronic health records, scheduling, e-prescribing, telehealth, patient portal and revenue cycle management in one system.',
  description:
    'AureonCare is an all-in-one healthcare practice management platform for private practices, multi-specialty clinics and healthcare groups. It combines electronic health records (EHR), appointment scheduling with reminders and waitlists, e-prescribing with interaction checks, telehealth video visits, a patient portal, claims and revenue cycle management, analytics and CRM in a single system. It supports FHIR R4 and HL7 interoperability, role-based access control, 5 languages, and runs in the cloud or on-premises. AureonCare is developed by RAJ Technologies, based in Lohr am Main, Bavaria, Germany.',
  email: 'info@aureoncare.tech',
  phone: '+49 176 203 80706',
  phoneE164: '+4917620380706',
  address: {
    street: 'Ostlandstr. 35',
    locality: 'Lohr am Main',
    postalCode: '97816',
    region: 'Bavaria',
    country: 'DE',
  },
  // Impressum details (§ 5 DDG). The trade registration number is deliberately not published.
  legal: {
    form: 'Einzelunternehmen',
    owner: 'Khadijah Mufaddal Khandwala',
    vatId: 'DE461558924',
  },
  logo: `${SITE_URL}/logos/aureoncare-full-logo.png`,
  // Google Calendar booking page used by the Contact page and demo buttons.
  bookingUrl: 'https://calendar.app.google/GZvUpMgM9w8poYh5A',
  // AureonCare Insights newsletter; LinkedIn handles the actual subscription.
  newsletterUrl: 'https://www.linkedin.com/newsletters/aureoncare-insights-7438224014591938560',
  sameAs: [
    'https://www.linkedin.com/company/aureoncare',
    'https://www.facebook.com/aureoncare',
    'https://x.com/aureoncare',
    'https://www.instagram.com/aureoncare',
    'https://www.youtube.com/@aureoncare',
  ],
}

export const audiences = [
  'Private medical practices',
  'Multi-specialty clinics',
  'Healthcare groups with multiple sites',
  'Telehealth providers',
  'Ambulatory care centers',
]

export const features = [
  'Electronic health records (EHR) with templates and complete patient history',
  'Appointment scheduling with day, week and month calendars, reminders, waitlist and double-booking prevention',
  'E-prescribing with drug interaction checks',
  'Telehealth video visits',
  'Patient portal for appointments, medical records and prescriptions',
  'Revenue cycle management: claims lifecycle tracking, denial follow-up and payments',
  'Reports and analytics for revenue, appointments, claims and patients',
  'CRM, tasks and workflow, and real-time notifications',
  'FHIR R4 and HL7 interoperability',
  'Role-based access control with granular permissions',
  'GDPR and HIPAA ready security',
  'Available in 5 languages (English, German, French, Spanish, Arabic)',
  'Cloud-based or on-premises deployment',
]

// FAQs live in the dictionaries (src/i18n/en.ts and de.ts).

// Pages for the sitemap and llms.txt. The team page is left out on purpose.
export const pages = [
  { path: '/', title: 'Home', priority: 1.0, summary: 'Overview of AureonCare for owners, clinicians, front desk teams, patients and healthcare groups.' },
  { path: '/product', title: 'Product', priority: 0.9, summary: 'All AureonCare platform features and integrations.' },
  { path: '/resources', title: 'Free resources', priority: 0.8, summary: 'Free tools for practice leaders.' },
  { path: '/resources/revenue-leak-checklist', title: 'The Revenue Leak Checklist', priority: 0.8, summary: '15 places medical practices lose revenue between booking and payment, and how to fix each one.' },
  { path: '/resources/no-show-calculator', title: 'No-show cost calculator', priority: 0.8, summary: 'Calculate what missed appointments cost a practice per month and per year.' },
  { path: '/about', title: 'About', priority: 0.6, summary: 'The story, mission and values of RAJ Technologies, the company behind AureonCare.' },
  { path: '/contact', title: 'Contact', priority: 0.7, summary: 'Book a demo, request a free assessment, talk to sales, partner with RAJ Technologies or get support.' },
  { path: '/privacy-policy', title: 'Privacy policy', priority: 0.3, summary: 'How RAJ Technologies handles personal data under GDPR and HIPAA.' },
  { path: '/terms-of-service', title: 'Terms of service', priority: 0.3, summary: 'Terms governing use of AureonCare.' },
  { path: '/impressum', title: 'Legal notice (Impressum)', priority: 0.3, summary: 'Legal notice for RAJ Technologies under § 5 DDG: owner, address, contact and VAT ID.' },
]
