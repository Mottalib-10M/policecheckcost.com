import { defineGuide } from '../../lib/guide-types';
import { rcmp, fast, slow } from '../_t';

export default defineGuide({
  id: 'canadian-criminal-record-check', group: 'ca', order: 12, tool: 'ca-certified',
  related: ['rcmp-criminal-record-check', 'criminal-record-check', 'international-police-check'],
  sources: ['rcmpTypes', 'rcmpFees', 'rcmpChecks'],
  en: {
    slug: 'canadian-criminal-record-check', nav: 'Certified check (fingerprints)', card: 'The fingerprint check: fee by purpose and what each purpose reveals.',
    title: 'Criminal record check with fingerprints: Canada fees 2026',
    description: 'Criminal record check with fingerprints in Canada: the RCMP federal fee by purpose, who is exempt, and what a job, immigration or visa check reveals in 2026.',
    h1: 'Canadian certified criminal record check: fee and what it reveals, by purpose',
    intro: 'Criminal record check with fingerprints: choose what it is for, and you see the federal fee and exactly what it will reveal.',
    resume: (h) => `A certified Canadian criminal record check is the one based on fingerprints, run by the RCMP’s Canadian Criminal Real Time Identification Services and used for purposes such as immigration, citizenship or a foreign visa. You have your prints taken by a police service or by a fingerprinting company accredited by the RCMP, which collects the federal processing fee of ${rcmp(h)} for each check and adds its own fee. The federal fee is waived for unpaid volunteer work, for people applying to immigrate to Canada and for Canadian citizenship applicants. What the check reveals depends on the purpose you choose: for a visa, border crossing or foreign travel, only convictions; for permanent residence, convictions, outstanding charges, active discharges, non-conviction and immigration information; for citizenship, all of that plus youth records. The RCMP answers in ${fast(h)} business days or less when nothing matches, and up to ${slow(h)} business days when the file needs manual processing.`,
    faqs: (h) => [
      { q: 'Is the RCMP fingerprint check free for immigration?', open: true, a: `The federal ${rcmp(h)} is waived when you apply to immigrate to Canada or for Canadian citizenship. The fingerprinting service still charges for taking your prints. Sponsoring a family member to come to Canada is not exempt, and neither is a check for a visa, travel or work abroad is not exempt and pays the full federal fee.` },
      { q: 'What does a certified check for a private job show?', a: 'Convictions and active discharges, with discharges released only if a conviction is also on file. Police employment shows far more, including youth information and non-conviction information. For a private job the purpose to choose is private industry, volunteer or other employment; the RCMP list of purposes gives the full grid.' },
      { q: 'Where can I get fingerprinted for an RCMP check?', a: 'At a police service that offers the service or at a private fingerprinting company accredited by the RCMP. The RCMP lists the accredited companies on its site. The company or police service collects the federal fee on behalf of the RCMP and adds its own price, which varies from one provider to the next.' },
    ],
    body: (h) => `
<h2>Criminal record check with fingerprints: fee and disclosure by purpose</h2>
${h.table(['Purpose', 'Federal fee', 'Reveals'], [['Paid job (private sector)', rcmp(h), 'convictions, active discharges'], ['Unpaid volunteer work', 'none', 'convictions, active discharges'], ['Immigrating to Canada (permanent residence)', 'none', 'convictions, outstanding charges, active discharges, non-conviction and immigration information'], ['Canadian citizenship', 'none', 'as permanent residence, plus youth information'], ['Visa, border crossing, foreign travel or work', rcmp(h), 'convictions only']], 'RCMP certified criminal record check', ['l', 'r', 'l'])}
<p>Sources: ${h.src('rcmpFees', 'RCMP fees and exemptions')}, ${h.src('rcmpTypes', 'RCMP types of certified checks')}.</p>

<h2>Personal use</h2>
<p>A check for personal use can show nearly every type of record and goes only to you. Two narrower personal purposes exist: one shows only suspended (pardoned) records, the other active criminal record information. The fee page lists no exemption for personal use, apart from a request made under the Privacy Act.</p>

<h2>Electronic prints</h2>
<p>The RCMP times are given for electronic submissions. Even then some files need manual work, so the ${slow(h)}-business-day figure is the one to plan around when a date matters.</p>
`,
  },
});
