export const FIRM = {
  name: 'Alder & Mercer CPAs',
  shortName: 'Alder & Mercer',
  tagline: 'Southern Oregon Tax & Advisory',
  seasonalNotice:
    'Now welcoming new business & household clients for the 2026 filing season · Year-end Oregon planning open',
  phoneDisplay: '(541) 772-4180',
  phoneHref: 'tel:+15417724180',
  email: 'hello@aldermercercpa.com',
  addressLine1: '201 West Main Street, Suite 300',
  addressLine2: 'Medford, OR 97501',
  hours: 'Monday to Friday, 8:30 am to 5:00 pm',
  serviceArea: 'Medford, Ashland, Grants Pass, Jacksonville, and clients across Oregon',
  ratingSummary: '4.9 average from 64 Rogue Valley client reviews',
  yearsLocal: '22 years in Southern Oregon',
};

export interface ServicePillar {
  id: string;
  title: string;
  lead: string;
  summary: string;
  includes: string[];
  startingFee: string;
  feeNote: string;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'small-business',
    title: 'Small business tax & planning',
    lead: 'Year-round guidance so tax season never surprises you.',
    summary:
      'We work alongside Rogue Valley business owners throughout the year, coordinating S-Corp elections, reasonable officer pay, Oregon pass-through elections, and clean year-end returns.',
    includes: [
      'Federal & Oregon business returns (S-Corp, LLC, Partnership)',
      'Mid-year and November tax planning meetings',
      'Oregon PTE-E and Corporate Activity Tax review',
      'Quarterly estimated payment schedules',
    ],
    startingFee: 'From $2,400 / yr',
    feeNote: 'Fixed annual or monthly engagement',
  },
  {
    id: 'personal-family',
    title: 'Personal & relocating family returns',
    lead: 'Careful preparation for households with more than a simple W-2.',
    summary:
      'Whether you own rental properties, manage equity compensation, plan retirement distributions, or recently moved from California to Southern Oregon, we keep every detail accurate and clear.',
    includes: [
      'Federal 1040 and Oregon OR-40 preparation',
      'California-to-Oregon part-year residency transitions',
      'Rental property depreciation and K-1 reporting',
      'Multi-year retirement and Roth conversion planning',
    ],
    startingFee: 'From $850 / yr',
    feeNote: 'Confirmed in writing before we begin',
  },
  {
    id: 'audit-notices',
    title: 'IRS & Oregon DOR notice support',
    lead: 'Calm, direct representation when a letter arrives.',
    summary:
      'If you received an IRS notice, an Oregon Department of Revenue inquiry, or need help catching up on prior-year filings, our CPAs and Enrolled Agents step in and speak with the agencies for you.',
    includes: [
      'Direct agency communication under Power of Attorney',
      'Notice review and transcript analysis',
      'Audit documentation preparation and representation',
      'Clean resolution of unfiled or amended returns',
    ],
    startingFee: 'From $1,500',
    feeNote: 'Flat scope after reviewing your notice',
  },
];

export interface ClientProfile {
  title: string;
  detail: string;
}

export const CLIENT_PROFILES: ClientProfile[] = [
  {
    title: 'Medical, dental & wellness practices',
    detail:
      'S-Corp structuring, equipment depreciation timing, and coordinated owner personal returns across the Rogue Valley.',
  },
  {
    title: 'Contractors, trades & local businesses',
    detail:
      'Practical guidance on vehicle deductions, subcontractor reporting, quarterly estimates, and Oregon CAT thresholds.',
  },
  {
    title: 'Vineyards, timber & agricultural owners',
    detail:
      'Seasonal cash-flow tax planning, land and equipment schedules, and multi-generational transition support.',
  },
  {
    title: 'Families & retirees moving to Oregon',
    detail:
      'Clean California-to-Oregon residency transitions, rental portfolios, and thoughtful retirement withdrawal planning.',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  detail: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '1',
    title: 'A complimentary 20-minute call',
    detail:
      'Meet with a senior partner by phone, video, or in our downtown Medford office. We listen to your situation, answer immediate questions, and confirm whether we are the right fit.',
  },
  {
    number: '2',
    title: 'Prior-return review & clear written fee',
    detail:
      'Before you commit, we review your most recent return or notice and give you a plain-English scope with a fixed written fee. No hourly surprises.',
  },
  {
    number: '3',
    title: 'Year-round support, not just April',
    detail:
      'You know the exact partner handling your account. We check in ahead of year-end while decisions can still reduce your tax bill, and we stay reachable when questions come up.',
  },
];

export interface PartnerBio {
  initials: string;
  photo: string;
  name: string;
  credentials: string;
  role: string;
  focus: string;
  bio: string;
}

export const PARTNERS: PartnerBio[] = [
  {
    initials: 'DM',
    photo: '/images/partners/david-mercer.webp',
    name: 'David Mercer',
    credentials: 'CPA, MST',
    role: 'Managing Partner',
    focus: 'Small businesses, medical practices & S-Corp planning',
    bio: 'Twenty-two years advising Southern Oregon business owners on entity structure, Oregon PTE-E strategy, and business succession.',
  },
  {
    initials: 'SC',
    photo: '/images/partners/sarah-chen.webp',
    name: 'Sarah Chen',
    credentials: 'CPA',
    role: 'Partner, Individual & Multi-State Tax',
    focus: 'Families, rental owners & California-to-Oregon moves',
    bio: 'Helps high-earning households, retirees, and relocating families navigate Oregon residency rules and retirement tax planning with clarity.',
  },
  {
    initials: 'JM',
    photo: '/images/partners/julian-mercer.webp',
    name: 'Julian Mercer',
    credentials: 'CPA, EA',
    role: 'Partner, Audit & Controversy',
    focus: 'IRS & Oregon Department of Revenue representation',
    bio: 'Represents individuals and small businesses directly before the IRS and Oregon DOR so clients never have to handle an agency letter alone.',
  },
  {
    initials: 'EV',
    photo: '/images/partners/elena-vance.webp',
    name: 'Elena Vance',
    credentials: 'CPA',
    role: 'Senior Tax Manager',
    focus: 'Vineyards, agriculture, trusts & estates',
    bio: 'Leads tax preparation and multi-generational planning for Rogue Valley vineyards, timber properties, and family trusts.',
  },
];

export const CREDENTIALS: string[] = [
  'Oregon Board of Accountancy',
  'AICPA Member Firm',
  'Oregon Society of CPAs',
  'QuickBooks ProAdvisor',
];

export interface ClientQuote {
  quote: string;
  author: string;
  context: string;
}

export const CLIENT_QUOTES: ClientQuote[] = [
  {
    quote:
      'For the first time in ten years of owning a business, we knew what our tax bill would be in November instead of finding out in April. David explains everything in plain English.',
    author: 'Dr. Hannah Brooks',
    context: 'Dental practice owner, Ashland',
  },
  {
    quote:
      'When we moved our family and two rental properties from California to Jacksonville, Sarah walked us through every residency step so nothing fell through the cracks.',
    author: 'Mark & Linda Navarro',
    context: 'Relocating homeowners, Jacksonville',
  },
  {
    quote:
      'Receiving an Oregon Department of Revenue audit letter was stressful. Julian stepped in the same week, organized our records, and brought the whole matter to a quiet close.',
    author: 'Garrett Cole',
    context: 'Electrical contractor, Medford',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'Do you work with clients outside of Medford?',
    answer:
      'Yes. While our office is on West Main Street in downtown Medford and many clients enjoy meeting in person, we work seamlessly via video and encrypted client portal with business owners and families across Ashland, Grants Pass, Bend, Portland, and out-of-state.',
  },
  {
    question: 'How do your fees work?',
    answer:
      'We price engagements upfront with a written fixed fee based on the complexity of your return and planning needs, rather than billing surprise hourly increments for quick questions. Individual returns start at $850 and ongoing small business engagements start at $2,400 per year.',
  },
  {
    question: 'Do I have to upload my tax documents before our first call?',
    answer:
      'No. Our introductory 20-minute conversation is simply a chance to talk through your goals and see if we are a good fit. If you decide to move forward, we will send a private, encrypted link to share your prior return safely.',
  },
  {
    question: 'Can you handle both my small business return and my personal taxes?',
    answer:
      'Yes, and we strongly prefer coordinating both together. Looking at your S-Corp or LLC alongside your household return ensures your officer salary, retirement contributions, and Oregon state elections actually work in harmony.',
  },
  {
    question: 'When is the best time to switch CPAs?',
    answer:
      'Summer and fall are ideal because there is still time to make tax-saving decisions before December 31, though we welcome new clients year-round. We also handle requesting prior-year depreciation schedules and records smoothly so switching feels effortless.',
  },
];

export const INQUIRY_TOPICS: string[] = [
  'Small business tax & S-Corp planning',
  'Personal or family tax return',
  'Moving from California to Oregon',
  'IRS or Oregon DOR letter / notice',
  'General question or second opinion',
];

export const CALL_FORMATS = ['Phone or Zoom', 'Medford office'] as const;

export const UPCOMING_CALL_SLOTS: string[] = [
  'Tue · 10:00 AM',
  'Wed · 2:00 PM',
  'Thu · 9:30 AM',
  'Flexible / email times',
];
