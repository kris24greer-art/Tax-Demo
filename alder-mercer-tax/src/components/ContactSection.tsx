import { useEffect, useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import {
  CALL_FORMATS,
  FIRM,
  INQUIRY_TOPICS,
  UPCOMING_CALL_SLOTS,
} from '../data/firmData';

interface ContactSectionProps {
  preselectedTopic?: string;
}

interface SubmissionRecord {
  name: string;
  contact: string;
  topic: string;
  format: string;
  slot: string;
  notes: string;
  isSample?: boolean;
}

function MedfordOfficeMap() {
  return (
    <div className="mt-8 overflow-hidden rounded-lg border border-[#19201d]/[0.1] bg-[#f2f0ea]">
      <svg
        viewBox="0 0 480 220"
        role="img"
        aria-label="Map showing Alder & Mercer CPAs at 201 West Main Street in downtown Medford, Oregon"
        className="w-full h-auto block"
      >
        <rect width="480" height="220" fill="#efede6" />
        {/* Quiet downtown street grid */}
        <g stroke="#d8d4c8" strokeWidth="1.2">
          <line x1="0" y1="62" x2="480" y2="62" />
          <line x1="0" y1="158" x2="480" y2="158" />
          <line x1="110" y1="0" x2="110" y2="220" />
          <line x1="215" y1="0" x2="215" y2="220" />
          <line x1="330" y1="0" x2="330" y2="220" />
        </g>
        {/* Bear Creek waterway */}
        <path
          d="M 412 0 C 402 74, 424 142, 405 220"
          fill="none"
          stroke="#c5dad3"
          strokeWidth="12"
        />
        {/* West Main Street & Central Ave */}
        <line x1="0" y1="110" x2="480" y2="110" stroke="#c8c2b2" strokeWidth="7" />
        <line x1="274" y1="0" x2="274" y2="220" stroke="#c8c2b2" strokeWidth="5.5" />

        {/* Street Labels */}
        <text x="20" y="102" fill="#505b56" fontSize="11" fontFamily="Inter, sans-serif">
          West Main St
        </text>
        <text x="282" y="28" fill="#505b56" fontSize="11" fontFamily="Inter, sans-serif">
          Central Ave
        </text>
        <text x="355" y="205" fill="#505b56" fontSize="10.5" fontFamily="Inter, sans-serif">
          Bear Creek
        </text>

        {/* Office Marker */}
        <circle cx="215" cy="110" r="14" fill="#1e5645" fillOpacity="0.16" />
        <circle cx="215" cy="110" r="6" fill="#1e5645" stroke="#faf9f6" strokeWidth="2" />
        <rect x="130" y="128" width="170" height="32" rx="5" fill="#142923" />
        <text
          x="215"
          y="148"
          textAnchor="middle"
          fill="#faf9f6"
          fontSize="11.5"
          fontWeight="500"
          fontFamily="Inter, sans-serif"
        >
          201 W Main St · Suite 300
        </text>
      </svg>
    </div>
  );
}

export function ContactSection({ preselectedTopic }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [format, setFormat] = useState<string>(CALL_FORMATS[0]);
  const [slot, setSlot] = useState<string>(UPCOMING_CALL_SLOTS[0]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<SubmissionRecord | null>(null);

  useEffect(() => {
    if (!preselectedTopic) return;
    const lower = preselectedTopic.toLowerCase();
    if (lower.includes('personal')) {
      setTopic(INQUIRY_TOPICS[1]);
    } else if (lower.includes('notice') || lower.includes('audit') || lower.includes('irs')) {
      setTopic(INQUIRY_TOPICS[3]);
    } else {
      setTopic(INQUIRY_TOPICS[0]);
    }
    setSubmitted(null);
  }, [preselectedTopic]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setError('Please enter your name and an email address or phone number so we can reach you.');
      return;
    }
    setError('');
    setSubmitted({
      name: name.trim(),
      contact: contact.trim(),
      topic,
      format,
      slot,
      notes: notes.trim(),
    });
  };

  const handlePreviewSample = () => {
    setError('');
    setSubmitted({
      name: 'Claire Bennett',
      contact: 'claire@roguevalleywellness.com',
      topic: INQUIRY_TOPICS[0],
      format,
      slot,
      notes:
        'Looking for a local Medford CPA to coordinate our S-Corp and personal returns ahead of year-end.',
      isSample: true,
    });
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[#19201d]/[0.08] bg-[#faf9f6] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Office Information */}
          <div className="lg:col-span-5">
            <h2 id="contact-heading" className="type-heading text-[#142923]">
              Start with a quiet conversation.
            </h2>
            <p className="mt-4 type-body text-[#505b56]">
              No sales pressure and no need to upload documents today. Pick a convenient time below,
              and a senior partner will confirm your complimentary 20-minute introductory call
              within one business day.
            </p>

            <dl className="mt-8 space-y-4 border-t border-[#19201d]/[0.1] pt-6 type-sm">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#1e5645]" />
                <div>
                  <dt className="sr-only">Phone</dt>
                  <dd>
                    <a
                      href={FIRM.phoneHref}
                      className="font-medium text-[#142923] hover:text-[#1e5645] tabular t-surface"
                    >
                      {FIRM.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#1e5645]" />
                <div>
                  <dt className="sr-only">Email</dt>
                  <dd>
                    <a
                      href={`mailto:${FIRM.email}`}
                      className="font-medium text-[#142923] hover:text-[#1e5645] t-surface"
                    >
                      {FIRM.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1e5645]" />
                <div>
                  <dt className="sr-only">Address</dt>
                  <dd className="text-[#19201d]">
                    {FIRM.addressLine1}, {FIRM.addressLine2}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#1e5645]" />
                <div>
                  <dt className="sr-only">Hours</dt>
                  <dd className="text-[#505b56]">{FIRM.hours}</dd>
                </div>
              </div>
            </dl>

            <MedfordOfficeMap />
          </div>

          {/* Right Column: Simple, Calm Consultation Request with 20-Min Slot Picker */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#19201d]/[0.12] bg-[#f2f0ea] p-7 sm:p-10">
              {submitted ? (
                <div>
                  <div className="flex items-center gap-3 text-[#1e5645]">
                    <CheckCircle2 className="h-6 w-6 shrink-0" />
                    <h3 className="type-subhead text-[#142923]">
                      Introductory call requested.
                    </h3>
                  </div>

                  <p className="mt-4 type-body text-[#505b56]">
                    Thank you, <span className="font-medium text-[#19201d]">{submitted.name}</span>.
                    We have reserved your preferred time window and will send a calendar confirmation
                    to <span className="font-medium text-[#19201d]">{submitted.contact}</span>{' '}
                    within one business day.
                  </p>

                  <dl className="mt-6 space-y-3 rounded-md border border-[#19201d]/[0.1] bg-[#faf9f6] p-5 type-sm">
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="text-[#505b56]">Requested time</dt>
                      <dd className="font-medium text-[#142923]">
                        {submitted.slot} ({submitted.format})
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 border-t border-[#19201d]/[0.08] pt-3">
                      <dt className="text-[#505b56]">Topic</dt>
                      <dd className="font-medium text-[#142923]">{submitted.topic}</dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 border-t border-[#19201d]/[0.08] pt-3">
                      <dt className="text-[#505b56]">Assigned partner</dt>
                      <dd className="font-medium text-[#142923]">
                        {submitted.topic.includes('IRS')
                          ? 'Julian Mercer, CPA, EA'
                          : submitted.topic.includes('Personal') ||
                              submitted.topic.includes('California')
                            ? 'Sarah Chen, CPA'
                            : 'David Mercer, CPA, MST'}
                      </dd>
                    </div>
                    {submitted.notes && (
                      <div className="border-t border-[#19201d]/[0.08] pt-3">
                        <dt className="text-[#505b56]">Your note</dt>
                        <dd className="mt-1 text-[#19201d]">{submitted.notes}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <p className="type-sm text-[#505b56]">
                      {submitted.isSample
                        ? 'Sample confirmation preview for demonstration.'
                        : 'Need to speak sooner? Call (541) 772-4180.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="type-sm font-medium text-[#1e5645] underline underline-offset-4 hover:text-[#142923] t-surface cursor-pointer"
                    >
                      Back to form
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="type-subhead text-[#142923]">
                      Request a complimentary 20-minute call
                    </h3>
                    <p className="mt-1.5 type-sm text-[#505b56]">
                      Choose a preferred time window and how you would like to meet.
                    </p>
                  </div>

                  {/* Meeting Format + Upcoming 20-Min Time Slots */}
                  <div className="space-y-3 rounded-md border border-[#19201d]/[0.1] bg-[#faf9f6] p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 type-sm font-medium text-[#142923]">
                        <Calendar className="h-4 w-4 text-[#1e5645]" />
                        <span>Preferred time (Pacific)</span>
                      </span>

                      <div
                        role="radiogroup"
                        aria-label="Meeting format"
                        className="inline-flex rounded-md border border-[#19201d]/[0.14] bg-[#f2f0ea] p-0.5"
                      >
                        {CALL_FORMATS.map((item) => {
                          const active = format === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              role="radio"
                              aria-checked={active}
                              onClick={() => setFormat(item)}
                              className={`rounded px-2.5 py-1 text-[13px] font-medium t-surface cursor-pointer ${
                                active
                                  ? 'bg-[#142923] text-[#faf9f6]'
                                  : 'text-[#505b56] hover:text-[#142923]'
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div
                      role="radiogroup"
                      aria-label="Preferred 20-minute call slot"
                      className="grid grid-cols-1 gap-2 sm:grid-cols-2"
                    >
                      {UPCOMING_CALL_SLOTS.map((item) => {
                        const active = slot === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setSlot(item)}
                            className={`rounded-md border px-3 py-2 text-left type-sm font-medium tabular t-surface cursor-pointer ${
                              active
                                ? 'border-[#1e5645] bg-[#1e5645]/[0.08] text-[#142923]'
                                : 'border-[#19201d]/[0.12] bg-[#faf9f6] text-[#505b56] hover:border-[#1e5645]/40 hover:text-[#142923]'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block type-sm font-medium text-[#142923]"
                      >
                        Your name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Miller"
                        className="mt-1.5 w-full rounded-md border border-[#19201d]/[0.18] bg-[#faf9f6] px-3.5 py-2.5 type-body text-[#19201d] placeholder:text-[#78837e] focus:border-[#1e5645] focus:outline-none focus:ring-2 focus:ring-[#1e5645]/25"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-method"
                        className="block type-sm font-medium text-[#142923]"
                      >
                        Email or phone number
                      </label>
                      <input
                        id="contact-method"
                        type="text"
                        autoComplete="email"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="jane@example.com"
                        className="mt-1.5 w-full rounded-md border border-[#19201d]/[0.18] bg-[#faf9f6] px-3.5 py-2.5 type-body text-[#19201d] placeholder:text-[#78837e] focus:border-[#1e5645] focus:outline-none focus:ring-2 focus:ring-[#1e5645]/25"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block type-sm font-medium text-[#142923]"
                    >
                      How can we help?
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#19201d]/[0.18] bg-[#faf9f6] px-3.5 py-2.5 type-body text-[#19201d] focus:border-[#1e5645] focus:outline-none focus:ring-2 focus:ring-[#1e5645]/25"
                    >
                      {INQUIRY_TOPICS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-notes"
                      className="block type-sm font-medium text-[#142923]"
                    >
                      A brief note <span className="font-normal text-[#505b56]">(optional)</span>
                    </label>
                    <textarea
                      id="contact-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share anything helpful, such as your business type or questions. Please do not include Social Security numbers or sensitive files here."
                      className="mt-1.5 w-full rounded-md border border-[#19201d]/[0.18] bg-[#faf9f6] px-3.5 py-2.5 type-body text-[#19201d] placeholder:text-[#78837e] focus:border-[#1e5645] focus:outline-none focus:ring-2 focus:ring-[#1e5645]/25"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="type-sm font-medium text-[#9f2c2c]">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#1e5645] px-6 py-3 type-body font-medium text-[#faf9f6] hover:bg-[#164234] t-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1e5645] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2f0ea]"
                    >
                      Request an introductory call
                    </button>

                    <button
                      type="button"
                      onClick={handlePreviewSample}
                      className="type-sm font-medium text-[#505b56] underline decoration-[#505b56]/40 underline-offset-4 hover:text-[#142923] t-surface cursor-pointer text-left sm:text-right"
                    >
                      Preview confirmation screen
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
