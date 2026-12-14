import { ShieldCheck } from 'lucide-react';
import { CREDENTIALS, PARTNERS } from '../data/firmData';

export function TeamSection() {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="bg-[#142923] text-[#efe8da] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 id="team-heading" className="type-heading text-[#efe8da]">
            Real advisors in Medford who know your name.
          </h2>
          <p className="mt-4 type-body text-[#c2cdc8]">
            Your return is never handed off to an anonymous call center. Every client works directly
            with a licensed senior partner who stays with your business and family year after year.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {PARTNERS.map((partner) => (
            <article
              key={partner.name}
              className="rounded-lg border border-[#efe8da]/[0.14] bg-[#1b362e] p-7 sm:p-8"
            >
              <div className="flex items-center gap-5">
                <div className="h-[72px] w-[72px] shrink-0 overflow-hidden rounded-full border border-[#9ad1bd]/35 bg-[#142923]">
                  <img
                    src={partner.photo}
                    alt={`${partner.name}, ${partner.credentials}`}
                    width={72}
                    height={72}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div>
                  <h3 className="font-serif-editorial text-xl font-medium text-[#efe8da]">
                    {partner.name},{' '}
                    <span className="font-sans text-sm font-medium text-[#9ad1bd]">
                      {partner.credentials}
                    </span>
                  </h3>
                  <p className="type-sm text-[#c2cdc8]">{partner.role}</p>
                </div>
              </div>

              <p className="mt-5 type-sm font-medium text-[#efe8da]">{partner.focus}</p>
              <p className="mt-2 type-sm text-[#c2cdc8]">{partner.bio}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#efe8da]/[0.14] pt-8">
          {CREDENTIALS.map((credential) => (
            <span
              key={credential}
              className="inline-flex items-center gap-2 type-sm text-[#c2cdc8]"
            >
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#9ad1bd]" />
              <span>{credential}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
