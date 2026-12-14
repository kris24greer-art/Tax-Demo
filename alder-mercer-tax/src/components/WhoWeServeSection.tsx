import { CLIENT_PROFILES, PROCESS_STEPS } from '../data/firmData';

export function WhoWeServeSection() {
  return (
    <section
      id="who-we-serve"
      aria-labelledby="who-heading"
      className="border-t border-[#19201d]/[0.1] bg-[#eae2d2] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <h2 id="who-heading" className="type-heading text-[#142923]">
              Local clients we know well.
            </h2>
            <p className="mt-4 max-w-[50ch] type-body text-[#444e49]">
              Southern Oregon businesses and households face distinct Oregon tax rules. We work
              closely with owners and families across four familiar situations.
            </p>

            <div className="mt-9 divide-y divide-[#19201d]/[0.12] border-t border-b border-[#19201d]/[0.12]">
              {CLIENT_PROFILES.map((profile) => (
                <div key={profile.title} className="py-5">
                  <h3 className="type-body font-semibold text-[#142923]">{profile.title}</h3>
                  <p className="mt-1.5 type-sm text-[#444e49]">{profile.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 lg:border-l lg:border-[#19201d]/[0.12] lg:pl-12">
            <h2 className="type-heading text-[#142923]">What working with us looks like.</h2>
            <p className="mt-4 max-w-[50ch] type-body text-[#444e49]">
              Switching accountants should feel reassuring, not complicated. Here is how every new
              relationship starts.
            </p>

            <ol className="mt-9 space-y-8">
              {PROCESS_STEPS.map((step) => (
                <li key={step.number} className="flex items-start gap-5">
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#1e5645]/35 bg-[#dfd6c3] font-serif-editorial text-lg font-medium text-[#142923]"
                  >
                    {step.number}
                  </span>
                  <div>
                    <h3 className="type-body font-semibold text-[#142923]">{step.title}</h3>
                    <p className="mt-1.5 type-sm text-[#444e49]">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
