import { FIRM } from '../data/firmData';

interface FooterProps {
  onNavigateSection: (id: string) => void;
  onOpenPortal: () => void;
}

export function Footer({ onNavigateSection, onOpenPortal }: FooterProps) {
  return (
    <footer className="bg-[#142923] text-[#c2cdc8] py-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-[#efe8da]/[0.14] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-serif-editorial text-xl font-medium text-[#efe8da]">{FIRM.name}</p>
            <p className="mt-2 type-sm text-[#c2cdc8]">
              {FIRM.addressLine1}, {FIRM.addressLine2} ·{' '}
              <a
                href={FIRM.phoneHref}
                className="text-[#efe8da] hover:text-[#9ad1bd] tabular t-surface"
              >
                {FIRM.phoneDisplay}
              </a>
            </p>
            <p className="mt-1 type-sm text-[#c2cdc8]/80">Serving {FIRM.serviceArea}</p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-6 type-sm">
            {[
              { id: 'services', label: 'Services & fees' },
              { id: 'who-we-serve', label: 'Who we serve' },
              { id: 'team', label: 'Our team' },
              { id: 'faq', label: 'FAQ' },
              { id: 'contact', label: 'Schedule a call' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection(item.id);
                }}
                className="text-[#c2cdc8] hover:text-[#efe8da] t-surface"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenPortal}
              className="font-medium text-[#9ad1bd] hover:text-[#efe8da] t-surface cursor-pointer"
            >
              Client Portal
            </button>
          </nav>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 type-sm text-[#c2cdc8]/80 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {FIRM.name}. Licensed in the State of Oregon.
          </p>
          <p>Information on this site is general in nature and is not individual tax advice.</p>
        </div>
      </div>
    </footer>
  );
}
