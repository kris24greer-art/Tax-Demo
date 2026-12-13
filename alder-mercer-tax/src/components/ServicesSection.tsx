import { Check } from 'lucide-react';
import { SERVICE_PILLARS } from '../data/firmData';

interface ServicesSectionProps {
  onSelectTopic: (topic: string) => void;
}

export function ServicesSection({ onSelectTopic }: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-[#19201d]/[0.08] bg-[#f2f0ea] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 id="services-heading" className="type-heading text-[#142923]">
            Clear, year-round tax services with transparent starting fees.
          </h2>
          <p className="mt-4 type-body text-[#505b56]">
            Most clients come to us wanting two simple things: to know their numbers are right, and
            never to be caught off guard in April. Every engagement begins with a fixed written
            quote before work starts.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {SERVICE_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="flex flex-col justify-between rounded-lg border border-[#19201d]/[0.1] bg-[#faf9f6] p-7 sm:p-8"
            >
              <div>
                <h3 className="type-subhead text-[#142923]">{pillar.title}</h3>
                <p className="mt-2.5 type-sm font-medium text-[#1e5645]">{pillar.lead}</p>
                <p className="mt-4 type-sm text-[#505b56]">{pillar.summary}</p>

                <ul className="mt-6 space-y-2.5 border-t border-[#19201d]/[0.08] pt-5">
                  {pillar.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 type-sm text-[#19201d]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1e5645]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-[#19201d]/[0.08] pt-5">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-serif-editorial text-xl font-medium tabular text-[#142923]">
                    {pillar.startingFee}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectTopic(pillar.title)}
                    className="type-sm font-medium text-[#1e5645] underline decoration-[#1e5645]/40 underline-offset-4 hover:decoration-[#1e5645] t-surface cursor-pointer"
                  >
                    Inquire
                  </button>
                </div>
                <p className="mt-1 type-sm text-[#505b56]">{pillar.feeNote}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
