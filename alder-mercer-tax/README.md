# Alder & Mercer CPAs | Southern Oregon Small Business & Family Tax Website

Calm, editorial single-page demonstration website for a Medford and Southern Oregon CPA practice serving small businesses, relocating families, and IRS or Oregon DOR notice clients. Built with React 19, TypeScript, Vite, and Tailwind CSS v4.

## Key Features

- **Calm Editorial Design System**: Warm alabaster (`#faf9f6`), soft linen (`#f2f0ea`), and deep Pacific Northwest evergreen (`#142923` / `#1e5645`) paired with `Newsreader` editorial serif headings and `Inter` body text.
- **Seasonal Availability Bar & Single-Line Header**: Whisper-quiet top bar announcing 2026 filing season availability with direct access to the **Client Portal**, tap-to-call phone `(541) 772-4180`, and a single primary CTA.
- **Plain-English Services & Transparent Starting Fees (`#services`)**: Three clear engagement columns (Small business tax & planning from `$2,400/yr`, Personal & relocating family returns from `$850/yr`, IRS & Oregon DOR notice support from `$1,500`) without interactive clutter.
- **Who We Serve & 3-Step Onboarding (`#who-we-serve`)**: Familiar Rogue Valley client profiles paired with a clear 3-step onboarding walkthrough.
- **Named Medford Advisors (`#team`)**: Four licensed partner profiles with locally optimized natural-light WebP headshots (`public/images/partners/`) plus Oregon Board of Accountancy, AICPA, OSCPA, and QuickBooks ProAdvisor credentials.
- **Rogue Valley Stories & FAQ (`#faq`)**: Local client quotes and a 5-question plain-English FAQ accordion.
- **Consultation Request with 20-Minute Call Slot Picker (`#contact`)**: Direct Medford office details, warm architectural Downtown Medford vector map (`201 West Main Street, Suite 300`), Phone/Zoom vs. Medford office format selector, 4 Pacific time slots, and a 1-click **Preview confirmation screen** option.
- **Encrypted Client Portal (`ClientPortalModal`)**: Passwordless sign-in screen + 1-click **Explore demo portal** workspace featuring a 4-step 2026 return progress tracker, interactive encrypted document checklist and file upload, electronic signature authorization, and fixed-fee invoice billing.
- **Local SEO**: `AccountingService` JSON-LD schema in `index.html`.

## Getting Started

```bash
npm install
npm run dev
```

## Build & Preview

```bash
npm run typecheck
npm run build
npm run preview
```

Customize firm details, services, starting fees, partners, reviews, FAQs, and call slots in `src/data/firmData.ts`.
