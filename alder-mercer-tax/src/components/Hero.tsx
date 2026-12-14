import { ArrowRight, MapPin, Phone, Star } from 'lucide-react';
import { FIRM } from '../data/firmData';

interface HeroProps {
  onScheduleCall: () => void;
}

export function Hero({ onScheduleCall }: HeroProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="bg-[#eae2d2] pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 type-sm font-medium text-[#1e5645]">
              <MapPin className="h-4 w-4 shrink-0" />
              <span>Medford, Oregon · Licensed CPAs &amp; Enrolled Agents</span>
            </p>

            <h1 id="hero-heading" className="mt-5 type-display text-[#142923]">
              Steady tax counsel for Southern Oregon businesses and families.
            </h1>

            <p className="mt-6 max-w-[52ch] type-body text-[#444e49]">
              Year-round small business tax planning, personal and multi-state return preparation,
              and calm IRS or Oregon DOR representation from our office in downtown Medford.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <button
                type="button"
                onClick={onScheduleCall}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-md bg-[#1e5645] px-6 py-3 type-body font-medium text-[#efe8da] hover:bg-[#164234] t-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1e5645] focus-visible:ring-offset-2 focus-visible:ring-offset-[#eae2d2]"
              >
                <span>Schedule a 20-minute intro call</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={FIRM.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md px-2 py-2 type-body font-medium text-[#142923] hover:text-[#1e5645] tabular t-surface"
              >
                <Phone className="h-4 w-4 text-[#1e5645]" />
                <span>{FIRM.phoneDisplay}</span>
              </a>
            </div>

            <div className="mt-10 border-t border-[#19201d]/[0.12] pt-6">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 type-sm text-[#444e49]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#19201d]">
                  <Star className="h-4 w-4 fill-[#1e5645] text-[#1e5645]" />
                  <span>{FIRM.ratingSummary}</span>
                </span>
                <span>{FIRM.yearsLocal}</span>
                <span>In-person &amp; virtual appointments</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-lg border border-[#19201d]/[0.12] bg-[#dfd6c3]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/images/hero-office.webp"
                  alt="Alder & Mercer CPAs conference room in downtown Medford, Oregon"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#19201d]/[0.1] px-5 py-3.5 type-sm text-[#444e49]">
                <span className="font-medium text-[#19201d]">{FIRM.addressLine1}, Medford</span>
                <span>{FIRM.hours}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
