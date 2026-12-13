import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const htmlPath = path.resolve(process.cwd(), 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

function extractScriptBlocks() {
  const configMatch = html.match(/const FIRM_CONFIG = \{[\s\S]*?\n    \};/);
  assert.ok(configMatch, 'FIRM_CONFIG must exist in index.html');

  const pureMatch = html.match(/\/\* PURE_LOGIC_START \*\/([\s\S]*?)\/\* PURE_LOGIC_END \*\//);
  assert.ok(pureMatch, 'PURE_LOGIC block must exist in index.html');

  const sandbox: Record<string, unknown> = { Intl, Date, Math, encodeURIComponent };
  const scriptSource = `
    ${configMatch[0]}
    ${pureMatch[1]}
    globalThis.__exported = {
      FIRM_CONFIG,
      DIAGNOSTIC_QUESTIONS,
      computePacificOfficeStatus,
      evaluateReadinessDiagnostic,
      validateConsultationInput,
      buildConsultationDossier,
      buildMailtoHref
    };
  `;
  vm.runInNewContext(scriptSource, sandbox);
  return sandbox.__exported as {
    FIRM_CONFIG: any;
    DIAGNOSTIC_QUESTIONS: any[];
    computePacificOfficeStatus: (d: Date) => { isOpen: boolean; weekday: string; clockText: string; statusLabel: string };
    evaluateReadinessDiagnostic: (a: Record<string, string>) => any;
    validateConsultationInput: (p: any) => { valid: boolean; errors: Record<string, string> };
    buildConsultationDossier: (p: any, f: any, seed?: string) => { refId: string; subject: string; body: string };
    buildMailtoHref: (email: string, subject: string, body: string) => string;
  };
}

const logic = extractScriptBlocks();

test('staging robots noindex guard exists in index.html', () => {
  assert.match(html, /<meta\s+name="robots"\s+content="noindex,\s*nofollow"\s*\/>/i);
});

test('FIRM_CONFIG contains all 3 complete vertical presets and 3 accent themes', () => {
  const { FIRM_CONFIG } = logic;
  assert.ok(FIRM_CONFIG.intakeEmail.includes('@'));
  assert.deepEqual(Object.keys(FIRM_CONFIG.accentThemes).sort(), ['bronze', 'emerald', 'steel']);

  for (const key of ['cpa', 'law', 'cre']) {
    const p = FIRM_CONFIG.presets[key];
    assert.ok(p, `Preset ${key} must exist`);
    assert.equal(p.metrics.length, 4, `${key} should have 4 metrics`);
    assert.equal(p.pillars.length, 3, `${key} should have 3 pillars`);
    assert.equal(p.practices.length, 6, `${key} should have 6 practices`);
    assert.equal(p.advisors.length, 4, `${key} should have 4 advisors`);
    assert.equal(p.dossiers.length, 4, `${key} should have 4 dossiers`);
    assert.equal(p.quotes.length, 4, `${key} should have 4 executive quotes`);
    assert.equal(p.roadmapPhases.length, 4, `${key} should have 4 roadmap phases`);
    assert.equal(p.vaultFiles.length, 4, `${key} should have 4 vault files`);
  }
});

test('computePacificOfficeStatus evaluates America/Los_Angeles open & closed hours accurately', () => {
  // Wednesday, July 15, 2026 11:00 AM PDT (UTC-7 -> 18:00 UTC)
  const openMidday = logic.computePacificOfficeStatus(new Date('2026-07-15T18:00:00Z'));
  assert.equal(openMidday.isOpen, true);
  assert.match(openMidday.clockText, /11:00 AM PT/);

  // Wednesday, July 15, 2026 7:30 AM PDT (UTC-7 -> 14:30 UTC)
  const beforeOpen = logic.computePacificOfficeStatus(new Date('2026-07-15T14:30:00Z'));
  assert.equal(beforeOpen.isOpen, false);
  assert.match(beforeOpen.statusLabel, /Opening Today at 8:30 AM PT/);

  // Saturday, July 18, 2026 12:00 PM PDT (UTC-7 -> 19:00 UTC)
  const weekend = logic.computePacificOfficeStatus(new Date('2026-07-18T19:00:00Z'));
  assert.equal(weekend.isOpen, false);
  assert.match(weekend.statusLabel, /Monday 8:30 AM PT/);
});

test('evaluateReadinessDiagnostic maps complexity answers to deterministic tiers', () => {
  const partial = logic.evaluateReadinessDiagnostic({ footprint: 'single' });
  assert.equal(partial.complete, false);
  assert.equal(partial.answeredCount, 1);

  const focused = logic.evaluateReadinessDiagnostic({
    footprint: 'single',
    horizon: 'annual',
    infrastructure: 'founder',
    priority: 'efficiency'
  });
  assert.equal(focused.complete, true);
  assert.equal(focused.tier, 'Focused Advisory Mandate');

  const integrated = logic.evaluateReadinessDiagnostic({
    footprint: 'multi',
    horizon: 'transition',
    infrastructure: 'controller',
    priority: 'deal'
  });
  assert.equal(integrated.complete, true);
  assert.equal(integrated.tier, 'Integrated Partner Counsel');

  const retainer = logic.evaluateReadinessDiagnostic({
    footprint: 'institutional',
    horizon: 'event90',
    infrastructure: 'family_office',
    priority: 'comprehensive'
  });
  assert.equal(retainer.complete, true);
  assert.equal(retainer.tier, 'Dedicated Principal Retainer');
});

test('default preset targets Southern Oregon personal taxes and business audits without abstract 3D canvas', () => {
  const { FIRM_CONFIG } = logic;
  const cpa = FIRM_CONFIG.presets.cpa;
  assert.match(cpa.city, /Medford|Ashland|OR/i);
  assert.match(cpa.region, /Southern Oregon/i);
  assert.match(cpa.phone, /\(541\)/);
  assert.equal(cpa.heroTracks.length, 2);
  assert.match(cpa.heroTracks[0].title, /Personal Tax/i);
  assert.match(cpa.heroTracks[1].title, /Business Taxes & Audit/i);
  assert.ok(cpa.practiceCategories.includes('Personal Taxes'));
  assert.ok(cpa.practiceCategories.includes('Business Taxes'));
  assert.ok(cpa.practiceCategories.includes('Audit & Defense'));
  assert.doesNotMatch(html, /hero3dMount|createHeroSculptureEngine/);
});

test('validateConsultationInput enforces required fields and compiles formatted dossier + mailto URI', () => {
  const emptyCheck = logic.validateConsultationInput({});
  assert.equal(emptyCheck.valid, false);
  assert.ok(emptyCheck.errors.fullName);
  assert.ok(emptyCheck.errors.email);
  assert.ok(emptyCheck.errors.practices);
  assert.ok(emptyCheck.errors.summary);

  const validPayload = {
    fullName: 'Catherine Halvorsen',
    titleCompany: 'Owner, Rogue Valley Builders',
    phone: '(541) 555-0194',
    email: 'chalvorsen@roguevalley.com',
    contactMethod: 'Direct Telephone',
    preferredPartner: 'Julian Mercer',
    selectedPractices: ['IRS & Oregon DOR Audit Representation'],
    dynamicFields: { 'Audit or Taxing Authority Involved': 'Both IRS & Oregon DOR' },
    diagnosticSummary: 'Recommended Level: Integrated Partner Counsel',
    summary: 'Seeking immediate representation for a 2023–2025 business audit notice in Medford.'
  };

  const ok = logic.validateConsultationInput(validPayload);
  assert.equal(ok.valid, true);

  const dossier = logic.buildConsultationDossier(
    validPayload,
    { firmName: 'Alder & Mercer Tax Advisory', intakeEmail: 'advisors@aldermercer-tax.example' },
    '4021'
  );
  assert.match(dossier.refId, /^BRIEF-\d{4}-4021$/);
  assert.match(dossier.body, /Catherine Halvorsen/);
  assert.match(dossier.body, /IRS & Oregon DOR Audit Representation/);
  assert.match(dossier.body, /Both IRS & Oregon DOR/);

  const href = logic.buildMailtoHref('advisors@aldermercer-tax.example', dossier.subject, dossier.body);
  assert.ok(href.startsWith('mailto:advisors%40aldermercer-tax.example?subject='));
  assert.ok(href.includes('&body='));
});
