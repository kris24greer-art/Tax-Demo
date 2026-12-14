import { useState } from 'react';
import { Lock, Menu, Phone, X } from 'lucide-react';
import { FIRM } from '../data/firmData';

interface HeaderProps {
  onNavigateSection: (id: string) => void;
  onOpenPortal: () => void;
}

const NAV_LINKS = [
  { id: 'services', label: 'Services & fees' },
  { id: 'who-we-serve', label: 'Who we serve' },
  { id: 'team', label: 'Our team' },
  { id: 'faq', label: 'FAQ' },
];

export function Header({ onNavigateSection, onOpenPortal }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <div className="sticky top-0 z-40">
      {/* Whisper-quiet seasonal availability bar */}
      <div className="bg-[#142923] text-[#dfd8c8]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2 sm:px-8 text-[13px] leading-snug">
          <p className="truncate">{FIRM.seasonalNotice}</p>
          <button
            type="button"
            onClick={onOpenPortal}
            className="hidden sm:inline-flex items-center gap-1.5 font-medium text-[#9ad1bd] hover:text-[#efe8da] whitespace-nowrap shrink-0 t-surface cursor-pointer"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>Client Portal</span>
          </button>
        </div>
      </div>

      <header className="border-b border-[#19201d]/[0.11] bg-[#eae2d2]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[74px] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleLink('top');
            }}
            className="flex items-baseline gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1e5645] rounded-sm"
          >
            <span className="font-serif-editorial text-[21px] font-medium tracking-[-0.015em] text-[#142923]">
              {FIRM.name}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(link.id);
                }}
                className="type-sm font-medium text-[#444e49] hover:text-[#142923] whitespace-nowrap t-surface"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex shrink-0">
            <a
              href={FIRM.phoneHref}
              className="inline-flex items-center gap-2 type-sm tabular font-medium text-[#19201d] hover:text-[#1e5645] whitespace-nowrap t-surface"
            >
              <Phone className="h-3.5 w-3.5 text-[#1e5645]" />
              <span>{FIRM.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => handleLink('contact')}
              className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#1e5645] px-4 py-2 type-sm font-medium text-[#efe8da] hover:bg-[#164234] whitespace-nowrap t-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1e5645] focus-visible:ring-offset-2 focus-visible:ring-offset-[#eae2d2]"
            >
              Schedule a call
            </button>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <a
              href={FIRM.phoneHref}
              aria-label={`Call ${FIRM.phoneDisplay}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#19201d]/[0.16] text-[#142923] hover:bg-[#dfd6c3] t-surface"
            >
              <Phone className="h-4 w-4" />
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#19201d]/[0.16] text-[#142923] hover:bg-[#dfd6c3] t-surface cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-[#19201d]/[0.11] bg-[#eae2d2] px-5 py-6 lg:hidden">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLink(link.id);
                  }}
                  className="rounded-md px-2 py-3 type-body font-medium text-[#19201d] hover:bg-[#dfd6c3] t-surface"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPortal();
                }}
                className="flex items-center gap-2 rounded-md px-2 py-3 type-body font-medium text-[#1e5645] hover:bg-[#dfd6c3] text-left t-surface cursor-pointer"
              >
                <Lock className="h-4 w-4" />
                <span>Existing Client Portal</span>
              </button>
            </nav>

            <div className="mt-5 flex flex-col gap-3 border-t border-[#19201d]/[0.11] pt-5">
              <a
                href={FIRM.phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#19201d]/[0.18] px-4 py-2.5 type-body font-medium text-[#142923] tabular"
              >
                <Phone className="h-4 w-4 text-[#1e5645]" />
                <span>Call {FIRM.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={() => handleLink('contact')}
                className="inline-flex min-h-[46px] items-center justify-center rounded-md bg-[#1e5645] px-4 py-2.5 type-body font-medium text-[#efe8da] hover:bg-[#164234] t-surface cursor-pointer"
              >
                Schedule a 20-minute intro call
              </button>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
