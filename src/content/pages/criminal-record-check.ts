import { defineGuide } from '../../lib/guide-types';
import { rcmp, fast, slow } from '../_t';

export default defineGuide({
  id: 'criminal-record-check', group: 'ca', order: 10, tool: 'ca-level',
  related: ['vulnerable-sector-check', 'canadian-criminal-record-check', 'rcmp-criminal-record-check', 'police-information-check'],
  sources: ['rcmpChecks', 'rcmpVsc', 'rcmpFees', 'rcmpTypes'],
  en: {
    slug: 'criminal-record-check', nav: 'Criminal record check (Canada)', card: 'Which of Canada’s checks you need, who does it and what it costs.',
    title: 'Criminal record check Canada 2026: which one you need',
    description: 'Criminal record check in Canada: name check, vulnerable sector check or RCMP fingerprint check, who runs each one, the federal fee and when it takes longer.',
    h1: 'Criminal record check in Canada: which one you need and who does it',
    intro: 'Criminal record check, Canada: choose what the check is for, and you see which Canadian check to ask for, where, and what it costs.',
    resume: (h) => `Canada has no single criminal record check. The basic one is a name-based criminal record check from your local police service; its price is set by that service. When the job or volunteer role is a position of trust or authority over children or vulnerable people, the organisation can ask for a vulnerable sector check, which the RCMP describes as a police information check plus a search for record suspensions for sexual offences; your local police service runs it, and residents of British Columbia go through the provincial Criminal Records Review Program. For immigration, citizenship, adoption, a visa or anything that must be certified, the check is fingerprint-based and goes through the RCMP’s Canadian Criminal Real Time Identification Services: the federal fee is ${rcmp(h)}, waived for unpaid volunteers, people immigrating to Canada and citizenship applicants, and the result comes in ${fast(h)} business days or less when nothing matches, up to ${slow(h)} business days when the file needs manual processing.`,
    faqs: (h) => [
      { q: 'What is the difference between a criminal record check and a vulnerable sector check?', open: true, a: 'A vulnerable sector check adds a search for record suspensions (pardons) for sexual offences, and only an organisation working with children or vulnerable people can request it. You consent; you cannot order one for yourself. Residents of British Columbia go through the provincial Criminal Records Review Program for a vulnerable sector check.' },
      { q: 'Who pays for a criminal record check in Canada?', a: `The official pages name fees, not who must bear them: ask the employer whether it reimburses you. The local police fee is set by each service; when fingerprints are needed, the RCMP adds ${rcmp(h)}, except for unpaid volunteers, immigration to Canada and citizenship. The police service or company that takes your prints collects both.` },
      { q: 'Why does my criminal record check need fingerprints?', a: `Because a name-based check could not confirm your identity for certain, says the RCMP, or because the purpose requires a certified check. With a possible match to a record, the RCMP’s published time is ${slow(h)} business days; with no match, ${fast(h)} business days or less.` },
    ],
    body: (h) => `
<h2>Criminal record check in Canada: the three routes</h2>
${h.table(['Check', 'Who asks', 'Who runs it', 'Federal fee'], [['Criminal record check (name)', 'you or the employer', 'local police service', 'none'], ['Vulnerable sector check', 'the organisation only', 'local police service', `${rcmp(h)} if fingerprints needed`], ['Certified check (fingerprints)', 'you', 'RCMP, through police or an accredited company', `${rcmp(h)}, or none if exempt`]], 'Criminal record checks in Canada', ['l', 'l', 'l', 'r'])}

<h2>Local fees</h2>
<p>Each police service sets its own fee for name checks and vulnerable sector checks, and the RCMP says local fees come on top of its own. They are not published nationally; check your service’s page or counter before you go.</p>

<h2>Exemptions from the federal fee</h2>
<p>The ${h.src('rcmpFees', 'RCMP fee page')} waives the ${rcmp(h)} for unpaid volunteer work, with a letter from the organisation, for people applying to immigrate to Canada and for citizenship applicants. A household where everyone needs a vulnerable sector check pays it.</p>

<h2>What each purpose shows</h2>
<p>The certified check returns different information depending on its purpose: convictions only for a visa or foreign travel; convictions, outstanding charges, discharges, non-conviction and immigration information for permanent residence. The ${h.src('rcmpTypes', 'RCMP list of purposes')} gives the full grid.</p>
`,
  },
});
