import { defineGuide } from '../../lib/guide-types';
import { rcmp, slow, fast } from '../_t';

export default defineGuide({
  id: 'vulnerable-sector-check', group: 'ca', order: 11, tool: 'ca-vsc',
  related: ['criminal-record-check', 'rcmp-criminal-record-check', 'police-information-check'],
  sources: ['rcmpVsc', 'rcmpFees', 'rcmpTypes'],
  en: {
    slug: 'vulnerable-sector-check', nav: 'Vulnerable sector check', card: 'When fingerprints add the RCMP fee and months of waiting.',
    title: 'Vulnerable sector check 2026: cost, wait, fingerprints',
    description: 'Vulnerable sector check in Canada: who must request it, the local fee, when fingerprints add the RCMP fee, how long it can take, and the volunteer rule.',
    h1: 'Vulnerable sector check: what it costs and why it can take months',
    intro: 'Say whether the police asked for your fingerprints and whether the role is unpaid: you see what a vulnerable sector check adds in federal cost, and the wait.',
    resume: (h) => `A vulnerable sector check is the Canadian check for jobs and volunteer roles that give a position of trust or authority over children or vulnerable people; the RCMP says simple contact with them is not enough. It describes the check as a police information check plus a check for record suspensions for sexual offences, and only the hiring organisation can request it: you give consent. Your local police service runs it and charges its own fee; in British Columbia the provincial Criminal Records Review Program handles it. Without fingerprints, the check stays local. In some cases the police ask for fingerprints to confirm identity, and then the file goes to the RCMP: the federal fee of ${rcmp(h)} is added, unless the role is unpaid volunteer work, and the RCMP’s published time for files needing manual processing or with a possible match is ${slow(h)} business days, about ${h.M.weeks(slow(h))} weeks, against ${fast(h)} days or less when nothing matches. That is why a check needed for a start date should be requested as soon as the offer arrives.`,
    faqs: (h) => [
      { q: 'Can I request a vulnerable sector check myself?', open: true, a: 'No. The RCMP says the hiring organisation must make the request; you only consent. Ask the organisation for its request letter or form, then go to your local police service. In British Columbia the provincial Criminal Records Review Program handles it instead.' },
      { q: 'How long does a vulnerable sector check take with fingerprints?', a: `Up to ${slow(h)} business days at the RCMP when manual processing is needed, against ${fast(h)} business days or less when nothing matches. Without fingerprints, the timing is set by your local police service, which publishes no national figure. Request the check as soon as the offer arrives.` },
      { q: 'Do volunteers pay for a vulnerable sector check?', a: `Volunteers do not pay the RCMP’s ${rcmp(h)} federal fee, with a letter from the organisation confirming the role is unpaid. Your local police service may still charge its own fee. The letter must give the organisation’s name and address, your name, and the reason for the check.` },
    ],
    body: (h) => `
<h2>Vulnerable sector check: what adds cost and time</h2>
${h.table(['Situation', 'Extra federal fee', 'RCMP wait'], [['No fingerprints asked', 'none', 'none (local only)'], ['Fingerprints, paid role', rcmp(h), `${fast(h)} to ${slow(h)} business days`], ['Fingerprints, unpaid volunteer', 'none', `${fast(h)} to ${slow(h)} business days`]], 'Vulnerable sector check, federal part', ['l', 'r', 'l'])}

<h2>Who asks, who checks</h2>
<p>The ${h.src('rcmpVsc', 'RCMP page on vulnerable sector checks')} sets the roles: the organisation requests, you consent, your local police service does the search. Residents of British Columbia use the provincial Criminal Records Review Program.</p>

<h2>The volunteer letter</h2>
<p>To avoid the federal fee, bring a letter from the organisation giving its name and address, your name, the reason for the check, and a statement that you will not be paid nor compensated for expenses, as the ${h.src('rcmpFees', 'RCMP fee page')} requires.</p>

<h2>What it can reveal</h2>
<p>For private, volunteer and other roles, the ${h.src('rcmpTypes', 'RCMP list of purposes')} shows convictions, active discharges (only if a conviction is also on file) and suspended, or pardoned, records when the minister approves their release. Results go only to organisations in Canada.</p>
`,
  },
});
