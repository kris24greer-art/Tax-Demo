import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  CreditCard,
  FileCheck2,
  FileText,
  FileUp,
  Lock,
  LogOut,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import { FIRM } from '../data/firmData';

interface ClientPortalModalProps {
  open: boolean;
  onClose: () => void;
}

type PortalTab = 'documents' | 'returns' | 'invoices';

interface VaultDocument {
  id: string;
  title: string;
  category: string;
  status: 'received' | 'needed';
  meta: string;
}

interface TaxFilingItem {
  id: string;
  title: string;
  period: string;
  status: 'ready_to_sign' | 'signed' | 'filed';
  detail: string;
}

interface InvoiceItem {
  id: string;
  title: string;
  date: string;
  amount: string;
  status: 'open' | 'paid';
}

const INITIAL_DOCUMENTS: VaultDocument[] = [
  {
    id: 'doc-prior',
    title: '2025 Prior-Year Business & Personal Returns',
    category: 'Prior filings',
    status: 'received',
    meta: 'Received · Nov 18, 2026',
  },
  {
    id: 'doc-qbo',
    title: 'QuickBooks Year-to-Date Trial Balance',
    category: 'Bookkeeping',
    status: 'received',
    meta: 'Received · Dec 4, 2026',
  },
  {
    id: 'doc-w2',
    title: '2026 S-Corp Officer Payroll Summary (W-2)',
    category: 'Payroll',
    status: 'received',
    meta: 'Received · Dec 9, 2026',
  },
  {
    id: 'doc-ptee',
    title: 'Oregon PTE-E Fourth-Quarter Payment Receipt',
    category: 'Oregon state tax',
    status: 'needed',
    meta: 'Requested before Dec 28',
  },
];

const INITIAL_FILINGS: TaxFilingItem[] = [
  {
    id: 'ret-8879',
    title: 'Form OR-PTE-E Voucher & Authorization',
    period: '2026 Tax Year',
    status: 'ready_to_sign',
    detail: 'Prepared by David Mercer, CPA, MST · Ready for your electronic signature',
  },
  {
    id: 'ret-1120s',
    title: 'Federal Form 1120-S & Oregon Form OR-20-S',
    period: '2025 Tax Year',
    status: 'filed',
    detail: 'Accepted by IRS & Oregon DOR · Mar 12, 2026',
  },
  {
    id: 'ret-1040',
    title: 'Federal Form 1040 & Oregon Form OR-40',
    period: '2025 Tax Year',
    status: 'filed',
    detail: 'Accepted by IRS & Oregon DOR · Apr 1, 2026',
  },
];

const INITIAL_INVOICES: InvoiceItem[] = [
  {
    id: 'inv-2026-q4',
    title: '2026 Year-End Tax Planning & Oregon PTE-E Review',
    date: 'Issued Dec 10, 2026',
    amount: '$850.00',
    status: 'open',
  },
  {
    id: 'inv-2025-annual',
    title: '2025 S-Corp & Personal Tax Preparation (Fixed Fee)',
    date: 'Paid Apr 2, 2026',
    amount: '$3,200.00',
    status: 'paid',
  },
];

export function ClientPortalModal({ open, onClose }: ClientPortalModalProps) {
  const [signedIn, setSignedIn] = useState(false);
  const [clientName, setClientName] = useState('Claire Bennett');
  const [emailInput, setEmailInput] = useState('');
  const [activeTab, setActiveTab] = useState<PortalTab>('documents');
  const [documents, setDocuments] = useState<VaultDocument[]>(INITIAL_DOCUMENTS);
  const [filings, setFilings] = useState<TaxFilingItem[]>(INITIAL_FILINGS);
  const [invoices, setInvoices] = useState<InvoiceItem[]>(INITIAL_INVOICES);
  const [activityMessage, setActivityMessage] = useState<string | null>(null);
  const [signingId, setSigningId] = useState<string | null>(null);
  const [signatureName, setSignatureName] = useState('Claire Bennett');

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const receivedCount = documents.filter((d) => d.status === 'received').length;
  const allDocsReceived = receivedCount === documents.length;
  const openSignatureCount = filings.filter((f) => f.status === 'ready_to_sign').length;
  const openInvoiceCount = invoices.filter((i) => i.status === 'open').length;

  const enterDemoPortal = (nameOverride?: string) => {
    setClientName(nameOverride || 'Claire Bennett');
    setSignatureName(nameOverride || 'Claire Bennett');
    setSignedIn(true);
    setActiveTab('documents');
    setActivityMessage(null);
  };

  const handleSignInSubmit = (e: FormEvent) => {
    e.preventDefault();
    const raw = emailInput.trim();
    if (raw) {
      const localPart = raw.split('@')[0].replace(/[._-]+/g, ' ');
      const pretty = localPart
        .split(' ')
        .filter(Boolean)
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
      enterDemoPortal(pretty || 'Claire Bennett');
    } else {
      enterDemoPortal('Claire Bennett');
    }
  };

  const handleSignOut = () => {
    setSignedIn(false);
    setSigningId(null);
    setActivityMessage(null);
  };

  const markUploadComplete = (filename: string) => {
    setDocuments((prev) => {
      const hasNeeded = prev.some((d) => d.status === 'needed');
      if (hasNeeded) {
        let updatedFirst = false;
        return prev.map((doc) => {
          if (!updatedFirst && doc.status === 'needed') {
            updatedFirst = true;
            return {
              ...doc,
              status: 'received',
              meta: `Uploaded (${filename}) · Encrypted`,
            };
          }
          return doc;
        });
      }
      return [
        {
          id: `doc-${Date.now()}`,
          title: filename,
          category: 'Client upload',
          status: 'received',
          meta: 'Uploaded just now · Encrypted',
        },
        ...prev,
      ];
    });
    setActivityMessage(
      `${filename} was encrypted and added to your private folder. David Mercer's desk has been notified.`
    );
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    markUploadComplete(file.name);
    e.target.value = '';
  };

  const handleConfirmSignature = (filingId: string) => {
    const signer = signatureName.trim() || clientName;
    setFilings((prev) =>
      prev.map((item) =>
        item.id === filingId
          ? {
              ...item,
              status: 'signed',
              detail: `Electronically signed by ${signer} · Dec 13, 2026`,
            }
          : item
      )
    );
    setSigningId(null);
    setActivityMessage(
      `Electronic authorization recorded for ${signer}. A signed PDF copy is archived in your vault.`
    );
  };

  const handlePayInvoice = (invoiceId: string) => {
    setInvoices((prev) =>
      prev.map((inv) =>
        inv.id === invoiceId
          ? {
              ...inv,
              status: 'paid',
              date: 'Paid Dec 13, 2026 · ACH Receipt Sent',
            }
          : inv
      )
    );
    setActivityMessage('Payment received via encrypted ACH transfer. A receipt has been saved to your account.');
  };

  const allSigned = openSignatureCount === 0;
  const progressSteps = [
    {
      label: 'Engagement',
      state: 'done' as const,
      sub: 'Completed',
    },
    {
      label: 'Documents',
      state: allDocsReceived ? ('done' as const) : ('current' as const),
      sub: allDocsReceived ? 'Completed' : 'In progress',
    },
    {
      label: 'CPA review',
      state:
        allDocsReceived && allSigned
          ? ('done' as const)
          : allDocsReceived
            ? ('current' as const)
            : ('upcoming' as const),
      sub:
        allDocsReceived && allSigned
          ? 'Completed'
          : allDocsReceived
            ? 'In progress'
            : 'Upcoming',
    },
    {
      label: 'E-Sign & file',
      state: allDocsReceived && allSigned ? ('done' as const) : ('upcoming' as const),
      sub:
        allDocsReceived && allSigned
          ? 'Ready to file'
          : allSigned
            ? 'Voucher signed'
            : 'Upcoming',
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="portal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#142923]/65 p-3 sm:p-6 backdrop-blur-xs"
    >
      <div
        className={`relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-xl border border-[#19201d]/[0.18] bg-[#eae2d2] shadow-2xl ${
          signedIn ? 'max-w-4xl' : 'max-w-xl'
        }`}
      >
        {/* Top Portal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#efe8da]/[0.14] bg-[#142923] px-5 py-4 text-[#efe8da] sm:px-8">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#9ad1bd] whitespace-nowrap">
              <Lock className="h-3.5 w-3.5 shrink-0" />
              <span className="sm:hidden">Encrypted · 256-bit TLS</span>
              <span className="hidden sm:inline">Encrypted Client Portal · 256-bit TLS</span>
            </p>
            <h2
              id="portal-modal-title"
              className="mt-0.5 font-serif-editorial text-xl font-medium text-[#efe8da]"
            >
              <span className="hidden sm:inline">{FIRM.name} </span>
              {signedIn ? 'Client Vault' : 'Client Portal'}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {signedIn && (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#efe8da]/20 px-3 py-1.5 text-[13px] font-medium text-[#dfd8c8] hover:bg-[#efe8da]/10 t-surface cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Sign out</span>
              </button>
            )}
            <button
              type="button"
              aria-label="Close client portal"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#efe8da]/20 text-[#dfd8c8] hover:bg-[#efe8da]/10 t-surface cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
          {!signedIn ? (
            /* VIEW 1: Calm, Welcoming Sign-In Screen */
            <div>
              <p className="type-body text-[#444e49]">
                A private place to share tax documents, track your 2026 return progress, sign
                authorizations electronically, and view fixed-fee invoices without sending sensitive
                files over email.
              </p>

              <form onSubmit={handleSignInSubmit} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="portal-email" className="block type-sm font-medium text-[#142923]">
                    Client email address
                  </label>
                  <input
                    id="portal-email"
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="claire@roguevalleywellness.com"
                    className="mt-1.5 w-full rounded-md border border-[#19201d]/[0.2] bg-[#efe8da] px-3.5 py-2.5 type-body text-[#19201d] placeholder:text-[#636d68] focus:border-[#1e5645] focus:outline-none focus:ring-2 focus:ring-[#1e5645]/25"
                  />
                  <p className="mt-1.5 text-[13px] text-[#444e49]">
                    Passwordless sign-in: returning clients receive a secure one-time link by email.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-md bg-[#1e5645] px-5 py-2.5 type-body font-medium text-[#efe8da] hover:bg-[#164234] t-surface cursor-pointer"
                  >
                    <span>Sign in to portal</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => enterDemoPortal('Claire Bennett')}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-[#1e5645]/35 bg-[#dfd6c3] px-5 py-2.5 type-sm font-medium text-[#142923] hover:border-[#1e5645] hover:bg-[#d4c9b3] t-surface cursor-pointer"
                  >
                    Explore demo portal
                  </button>
                </div>
              </form>

              {/* What clients can do inside */}
              <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#19201d]/[0.12] pt-6 sm:grid-cols-3">
                <div className="rounded-md border border-[#19201d]/[0.12] bg-[#dfd6c3] p-4">
                  <FileUp className="h-4 w-4 text-[#1e5645]" />
                  <p className="mt-2 type-sm font-semibold text-[#142923]">Secure uploads</p>
                  <p className="mt-1 text-[13px] text-[#444e49]">
                    Drop W-2s, K-1s, and notices directly into your encrypted folder.
                  </p>
                </div>
                <div className="rounded-md border border-[#19201d]/[0.12] bg-[#dfd6c3] p-4">
                  <FileCheck2 className="h-4 w-4 text-[#1e5645]" />
                  <p className="mt-2 type-sm font-semibold text-[#142923]">Return tracking</p>
                  <p className="mt-1 text-[13px] text-[#444e49]">
                    See exactly where your filing stands and e-sign from any device.
                  </p>
                </div>
                <div className="rounded-md border border-[#19201d]/[0.12] bg-[#dfd6c3] p-4">
                  <CreditCard className="h-4 w-4 text-[#1e5645]" />
                  <p className="mt-2 type-sm font-semibold text-[#142923]">Clear billing</p>
                  <p className="mt-1 text-[13px] text-[#444e49]">
                    Review fixed-fee statements and pay online via ACH or card.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            /* VIEW 2: Inside the Proper Client Portal Workspace */
            <div className="space-y-6">
              {/* Welcome & Assigned Partner Summary */}
              <div className="flex flex-col justify-between gap-4 rounded-lg border border-[#19201d]/[0.12] bg-[#dfd6c3] p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[13px] font-medium text-[#1e5645]">
                    Interactive client portal preview
                  </p>
                  <h3 className="mt-0.5 font-serif-editorial text-2xl font-medium text-[#142923]">
                    Welcome back, {clientName}
                  </h3>
                  <p className="mt-1 type-sm text-[#444e49]">
                    Rogue Valley Wellness Clinic (S-Corp &amp; Household 1040)
                  </p>
                </div>

                <div className="flex items-center gap-3 rounded-md border border-[#19201d]/[0.11] bg-[#efe8da] px-4 py-3 shrink-0">
                  <img
                    src="/images/partners/david-mercer.webp"
                    alt="David Mercer, CPA, MST"
                    width={42}
                    height={42}
                    className="h-10 w-10 rounded-full object-cover object-top border border-[#1e5645]/25"
                  />
                  <div className="text-[13px]">
                    <p className="font-semibold text-[#142923]">David Mercer, CPA, MST</p>
                    <p className="text-[#444e49]">Your Medford partner · {FIRM.phoneDisplay}</p>
                  </div>
                </div>
              </div>

              {/* 2026 Return Progress Stepper */}
              <div className="rounded-lg border border-[#19201d]/[0.12] bg-[#efe8da] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="type-sm font-semibold text-[#142923]">
                    2026 Tax Return &amp; Year-End Planning Status
                  </p>
                  <p className="text-[13px] font-medium text-[#1e5645] tabular">
                    {receivedCount} of {documents.length} checklist items received
                  </p>
                </div>

                <ol className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
                  {progressSteps.map((step, index) => (
                    <li
                      key={step.label}
                      className={`rounded-md border px-3 py-2.5 text-[13px] ${
                        step.state === 'done'
                          ? 'border-[#1e5645]/30 bg-[#1e5645]/[0.08] text-[#142923]'
                          : step.state === 'current'
                            ? 'border-[#142923] bg-[#142923] text-[#efe8da]'
                            : 'border-[#19201d]/[0.12] bg-[#eae2d2] text-[#444e49]'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 font-medium">
                        {step.state === 'done' ? (
                          <Check className="h-3.5 w-3.5 text-[#1e5645] shrink-0" />
                        ) : (
                          <span className="tabular opacity-80 shrink-0">{index + 1}.</span>
                        )}
                        <span>{step.label}</span>
                      </div>
                      <p
                        className={`mt-0.5 text-[12px] ${
                          step.state === 'current' ? 'text-[#c2cdc8]' : 'text-[#444e49]'
                        }`}
                      >
                        {step.sub}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Live Feedback Banner */}
              {activityMessage && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-md border border-[#1e5645]/30 bg-[#1e5645]/[0.09] px-4 py-3 type-sm text-[#142923]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1e5645]" />
                  <p>{activityMessage}</p>
                </div>
              )}

              {/* Clean 3-Tab Navigation */}
              <div
                role="tablist"
                aria-label="Client portal sections"
                className="flex flex-wrap gap-2 border-b border-[#19201d]/[0.14] pb-3"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'documents'}
                  onClick={() => setActiveTab('documents')}
                  className={`inline-flex items-center gap-2 rounded-md px-4 py-2 type-sm font-medium t-surface cursor-pointer ${
                    activeTab === 'documents'
                      ? 'bg-[#142923] text-[#efe8da]'
                      : 'bg-[#dfd6c3] text-[#444e49] hover:text-[#142923]'
                  }`}
                >
                  <FileUp className="h-4 w-4" />
                  <span>Documents ({receivedCount}/{documents.length})</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'returns'}
                  onClick={() => setActiveTab('returns')}
                  className={`inline-flex items-center gap-2 rounded-md px-4 py-2 type-sm font-medium t-surface cursor-pointer ${
                    activeTab === 'returns'
                      ? 'bg-[#142923] text-[#efe8da]'
                      : 'bg-[#dfd6c3] text-[#444e49] hover:text-[#142923]'
                  }`}
                >
                  <FileCheck2 className="h-4 w-4" />
                  <span>
                    Returns &amp; E-Sign{openSignatureCount > 0 ? ` (${openSignatureCount})` : ''}
                  </span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'invoices'}
                  onClick={() => setActiveTab('invoices')}
                  className={`inline-flex items-center gap-2 rounded-md px-4 py-2 type-sm font-medium t-surface cursor-pointer ${
                    activeTab === 'invoices'
                      ? 'bg-[#142923] text-[#efe8da]'
                      : 'bg-[#dfd6c3] text-[#444e49] hover:text-[#142923]'
                  }`}
                >
                  <CreditCard className="h-4 w-4" />
                  <span>Invoices{openInvoiceCount > 0 ? ` (${openInvoiceCount} open)` : ''}</span>
                </button>
              </div>

              {/* TAB 1: Documents & Secure Upload */}
              {activeTab === 'documents' && (
                <div className="space-y-4">
                  {/* Secure Upload Box */}
                  <div className="flex flex-col justify-between gap-4 rounded-lg border border-dashed border-[#1e5645]/45 bg-[#dfd6c3]/80 p-5 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-3">
                      <FileUp className="mt-0.5 h-5 w-5 shrink-0 text-[#1e5645]" />
                      <div>
                        <p className="type-sm font-semibold text-[#142923]">
                          Upload tax documents securely
                        </p>
                        <p className="mt-0.5 text-[13px] text-[#444e49]">
                          PDF, JPG, PNG, or Excel files go straight into your encrypted folder.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,.png,.jpg,.jpeg,.xlsx,.csv"
                        onChange={handleFileChange}
                        className="sr-only"
                        aria-label="Choose a file to upload securely"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#1e5645] px-4 py-2 type-sm font-medium text-[#efe8da] hover:bg-[#164234] t-surface cursor-pointer"
                      >
                        Choose file
                      </button>
                      <button
                        type="button"
                        onClick={() => markUploadComplete('OR-PTE-E-Q4-Receipt.pdf')}
                        className="inline-flex min-h-[40px] items-center justify-center rounded-md border border-[#19201d]/[0.2] bg-[#efe8da] px-3.5 py-2 text-[13px] font-medium text-[#142923] hover:border-[#1e5645] t-surface cursor-pointer"
                      >
                        Upload sample PDF
                      </button>
                    </div>
                  </div>

                  {/* Checklist */}
                  <ul className="divide-y divide-[#19201d]/[0.1] rounded-lg border border-[#19201d]/[0.12] bg-[#efe8da]">
                    {documents.map((doc) => (
                      <li
                        key={doc.id}
                        className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center"
                      >
                        <div className="flex items-start gap-3">
                          <FileText
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              doc.status === 'received' ? 'text-[#1e5645]' : 'text-[#8a611c]'
                            }`}
                          />
                          <div>
                            <p className="type-sm font-medium text-[#142923]">{doc.title}</p>
                            <p className="text-[13px] text-[#444e49]">
                              {doc.category} · {doc.meta}
                            </p>
                          </div>
                        </div>

                        {doc.status === 'received' ? (
                          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1e5645] shrink-0">
                            <CheckCircle2 className="h-4 w-4" />
                            <span>Received</span>
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => markUploadComplete('OR-PTE-E-Q4-Receipt.pdf')}
                            className="inline-flex items-center justify-center rounded-md border border-[#1e5645]/40 bg-[#dfd6c3] px-3 py-1.5 text-[13px] font-medium text-[#142923] hover:border-[#1e5645] t-surface cursor-pointer shrink-0 self-start sm:self-auto"
                          >
                            Upload item
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* TAB 2: Returns & E-Sign */}
              {activeTab === 'returns' && (
                <ul className="divide-y divide-[#19201d]/[0.1] rounded-lg border border-[#19201d]/[0.12] bg-[#efe8da]">
                  {filings.map((filing) => (
                    <li key={filing.id} className="px-5 py-4">
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div>
                          <p className="type-sm font-semibold text-[#142923]">
                            {filing.title}{' '}
                            <span className="font-normal text-[#444e49]">· {filing.period}</span>
                          </p>
                          <p className="mt-0.5 text-[13px] text-[#444e49]">{filing.detail}</p>
                        </div>

                        {filing.status === 'ready_to_sign' ? (
                          <button
                            type="button"
                            onClick={() =>
                              setSigningId(signingId === filing.id ? null : filing.id)
                            }
                            className="inline-flex min-h-[38px] items-center justify-center rounded-md bg-[#1e5645] px-4 py-1.5 text-[13px] font-medium text-[#efe8da] hover:bg-[#164234] t-surface cursor-pointer shrink-0 self-start sm:self-auto"
                          >
                            Review &amp; e-sign
                          </button>
                        ) : filing.status === 'signed' ? (
                          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1e5645] shrink-0">
                            <CheckCircle2 className="h-4 w-4" />
                            <span>Signed</span>
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              setActivityMessage(
                                `Demo preview: ${filing.title} (${filing.period}) PDF copy is stored permanently in your client vault.`
                              )
                            }
                            className="text-[13px] font-medium text-[#1e5645] underline underline-offset-4 hover:text-[#142923] t-surface cursor-pointer shrink-0 self-start sm:self-auto"
                          >
                            View archived copy
                          </button>
                        )}
                      </div>

                      {signingId === filing.id && (
                        <div className="mt-4 rounded-md border border-[#1e5645]/30 bg-[#dfd6c3] p-4">
                          <p className="text-[13px] text-[#142923]">
                            Confirm your full name below to authorize electronic filing of your 2026
                            Oregon PTE-E election voucher.
                          </p>
                          <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                            <input
                              type="text"
                              value={signatureName}
                              onChange={(e) => setSignatureName(e.target.value)}
                              aria-label="Typed electronic signature"
                              className="flex-1 rounded-md border border-[#19201d]/[0.2] bg-[#efe8da] px-3 py-2 font-serif-editorial text-lg text-[#142923] focus:border-[#1e5645] focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => handleConfirmSignature(filing.id)}
                              className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#1e5645] px-5 py-2 type-sm font-medium text-[#efe8da] hover:bg-[#164234] t-surface cursor-pointer"
                            >
                              Apply signature
                            </button>
                          </div>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              )}

              {/* TAB 3: Transparent Fixed-Fee Invoices */}
              {activeTab === 'invoices' && (
                <ul className="divide-y divide-[#19201d]/[0.1] rounded-lg border border-[#19201d]/[0.12] bg-[#efe8da]">
                  {invoices.map((invoice) => (
                    <li
                      key={invoice.id}
                      className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="type-sm font-semibold text-[#142923]">{invoice.title}</p>
                        <p className="mt-0.5 text-[13px] text-[#444e49]">{invoice.date}</p>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <span className="font-serif-editorial text-lg font-medium tabular text-[#142923]">
                          {invoice.amount}
                        </span>
                        {invoice.status === 'open' ? (
                          <button
                            type="button"
                            onClick={() => handlePayInvoice(invoice.id)}
                            className="inline-flex min-h-[38px] items-center justify-center rounded-md bg-[#1e5645] px-4 py-1.5 text-[13px] font-medium text-[#efe8da] hover:bg-[#164234] t-surface cursor-pointer"
                          >
                            Pay via ACH / card
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1e5645]">
                            <CheckCircle2 className="h-4 w-4" />
                            <span>Paid</span>
                          </span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Calm Security & Direct Help Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#19201d]/[0.12] bg-[#dfd6c3] px-6 py-3.5 text-[13px] text-[#444e49] sm:px-8">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#1e5645]" />
            <span>SOC 2 Type II encrypted vault · Files are never sent over plain email</span>
          </span>
          <a
            href={FIRM.phoneHref}
            className="inline-flex items-center gap-1.5 font-medium text-[#142923] hover:text-[#1e5645] tabular t-surface"
          >
            <Phone className="h-3.5 w-3.5 text-[#1e5645]" />
            <span>Need help? {FIRM.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
