import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CLIENT_QUOTES, FAQS } from '../data/firmData';

export function StoriesAndFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="stories-heading"
      className="border-t border-[#19201d]/[0.1] bg-[#dfd6c3] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Part 1: Calm Local Client Stories */}
        <div className="max-w-2xl">
          <h2 id="stories-heading" className="type-heading text-[#142923]">
            Trusted by neighbors across the Rogue Valley.
          </h2>
          <p className="mt-4 type-body text-[#444e49]">
            Most of our new clients come from referrals by existing local business owners, doctors,
            and families.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CLIENT_QUOTES.map((item) => (
            <figure
              key={item.author}
              className="flex flex-col justify-between rounded-lg border border-[#19201d]/[0.12] bg-[#efe8da] p-7"
            >
              <blockquote className="font-serif-editorial text-[19px] leading-[1.52] text-[#19201d]">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t border-[#19201d]/[0.1] pt-4">
                <p className="type-sm font-semibold text-[#142923]">{item.author}</p>
                <p className="type-sm text-[#444e49]">{item.context}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Part 2: Plain-English FAQ */}
        <div className="mt-20 border-t border-[#19201d]/[0.12] pt-16 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="type-heading text-[#142923]">Common questions.</h2>
            <p className="mt-3 type-body text-[#444e49]">
              Straightforward answers before you pick up the phone.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#19201d]/[0.14] border-t border-b border-[#19201d]/[0.14]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1e5645] rounded-sm"
                  >
                    <span className="type-body font-medium text-[#142923]">{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#444e49] t-transform ${
                        isOpen ? 'rotate-180 text-[#1e5645]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 pr-8 type-sm text-[#444e49] leading-relaxed">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
