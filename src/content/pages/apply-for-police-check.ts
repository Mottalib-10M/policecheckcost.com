import { defineGuide } from '../../lib/guide-types';
import { A, days, fpDays, afpFee } from '../_t';

export default defineGuide({
  id: 'apply-for-police-check', group: 'au', order: 3, tool: 'au-wait',
  related: ['national-police-check', 'police-check-online', 'how-can-i-get-a-police-clearance'],
  sources: ['afpNpc', 'vicApply', 'waApply', 'tasNpc'],
  en: {
    slug: 'apply-for-police-check', nav: 'Apply and track a check', card: 'After applying: is your result late, by provider?',
    title: 'Apply for police check 2026: steps and when it arrives',
    description: 'Apply for a police check in Australia: the steps, what slows a check down, and whether your result is late against the wait each police service publishes.',
    h1: 'Applying for a police check, and knowing when it is late',
    intro: 'Already applied? Pick the police service and count the business days since: you see whether the wait is still normal.',
    resume: (h) => `Applying for a national police check takes three things: an application form with your full name and every other name you have used; identity documents that prove who you are; and the fee, ${afpFee(h)} at the AFP. After that, the published waits are the yardstick. The AFP says ${days(h, 'afp')}, but a name and fingerprint check takes ${fpDays(h, 'afp')}. Victoria Police asks you to allow ${days(h, 'vic')}, WA Police gives ${days(h, 'wa')}, and Tasmania Police reports ${days(h, 'tas')}. A check is not late just because a friend got theirs faster: WA Police lists what sends a file to further investigation (confirming your identity, a common name, licences or permits, other contact with police), and the AFP and Victoria Police say a check takes longer when information is needed from other states. The tool compares the business days you have waited with the published figure, and tells you when the service accepts to be chased: the AFP and WA Police ask you to wait ${A(h, 'wa').contactDays} business days first.`,
    faqs: (h) => [
      { q: 'What slows down a police check?', open: true, a: 'WA Police names the causes of a further investigation: confirming your identity, a common name, licences or permits, or other information from contact with police. The AFP and Victoria Police add that a check takes longer when information is needed from other states. Give every name you have been known by, as the forms ask, and check your details before you submit.' },
      { q: 'Do weekends count in the police check wait?', a: 'No, for the AFP, Victoria Police and WA Police: they publish their waits in business days, so count Monday to Friday only. Tasmania Police gives average turnaround times in days, without saying which days. The tool counts the business days you enter, not calendar days.' },
      { q: 'What happens if my police check finds a record?', a: `It can take longer. Tasmania Police publishes separate averages (${days(h, 'tas')}). WA Police posts a paper certificate when there are court outcomes or pending charges to show, and says to allow extra days for the post. At the AFP, a name and fingerprint check takes ${fpDays(h, 'afp')}.` },
    ],
    body: (h) => `
<h2>Apply for police check: the steps, in order</h2>
<ol>
<li>Check with the organisation which provider and purpose it accepts.</li>
<li>Gather the identity documents the service lists.</li>
<li>Fill in the application form, with every name you have used. WA Police takes applications online only; Tasmania Police forms are lodged at a Service Tasmania centre.</li>
<li>Pay the fee; keep the reference number.</li>
<li>Receive the certificate, then send it to the organisation.</li>
</ol>

<h2>Published waits</h2>
${h.table(['Police service', 'Published wait'], h.M.AU_IDS.map((id) => [A(h, id).name, days(h, id)]), 'Wait each service publishes', ['l', 'l'])}
<p>Victoria Police adds that a check with fingerprints needs ${h.M.auDaysText(A(h, 'vic').fpDays!)}.</p>

<h2>When to chase</h2>
<p>The AFP asks you to wait at least ${A(h, 'afp').contactDays} business days before asking about the status of a check sent by post, and WA Police asks for ${A(h, 'wa').contactDays} business days. For Tasmania Police, Service Tasmania is the contact. Chase with your reference, not by applying again: the AFP says not to lodge a new application unless it tells you to.</p>
<p>Sources: ${h.src('afpNpc')}, ${h.src('vicApply')}, ${h.src('waApply')} and ${h.src('tasNpc')}.</p>
`,
  },
});
