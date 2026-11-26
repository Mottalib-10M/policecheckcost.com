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
    resume: (h) => `Applying for a national police check takes three things: an online form with your full name and every previous name; identity documents that prove who you are; and the fee, ${afpFee(h)} at the AFP. After that, the published waits are the yardstick. The AFP says ${days(h, 'afp')}, but a name and fingerprint check takes ${fpDays(h, 'afp')}. Victoria Police asks you to allow ${days(h, 'vic')}, WA Police gives ${days(h, 'wa')}, and Tasmania Police reports ${days(h, 'tas')}. A check is not late just because a friend got theirs faster: when your details look like someone else’s record, a person must review the file by hand, and every service warns that this takes longer. The tool compares the business days you have waited with the published figure, and tells you when to chase the service with your reference number.`,
    faqs: (h) => [
      { q: 'What slows down a police check?', open: true, a: 'A possible match with someone else’s record, which sends the file to a person for a manual check. Every service says this takes longer. Typing your names exactly as they appear on your documents avoids needless mismatches. A missing previous name is another cause: the search runs on every name you give, so leave none out.' },
      { q: 'Do weekends count in the police check wait?', a: 'No. Police services count business days, so a check sent on a Friday afternoon starts on Monday, and public holidays add a day each. The tool counts the business days you enter, not calendar days. When you compare with a published wait, count only Monday to Friday and add a day for each public holiday in the state that runs the check.' },
      { q: 'What happens if my police check finds a record?', a: `The service checks whether the outcome can be released. Tasmania Police publishes a longer turnaround when there is a record (${days(h, 'tas')} in all). At the AFP, fingerprints may be requested, with a wait of ${fpDays(h, 'afp')}.` },
    ],
    body: (h) => `
<h2>Apply for police check: the steps, in order</h2>
<ol>
<li>Check with the organisation which provider and purpose it accepts.</li>
<li>Gather the identity documents the service lists.</li>
<li>Fill in the online form, with every name you have used.</li>
<li>Pay the fee; keep the reference number.</li>
<li>Receive the certificate, then send it to the organisation.</li>
</ol>

<h2>Published waits</h2>
${h.table(['Police service', 'Published wait'], h.M.AU_IDS.map((id) => [A(h, id).name, days(h, id)]), 'Wait each service publishes, in business days', ['l', 'l'])}
<p>Victoria Police adds that a check with fingerprints needs ${h.M.auDaysText(A(h, 'vic').fpDays!)}.</p>

<h2>When to chase</h2>
<p>Wait until the published limit has passed, then contact the service with your reference, not by applying again: a second application is charged again and starts a new queue.</p>
<p>Sources: ${h.src('afpNpc')}, ${h.src('vicApply')}, ${h.src('waApply')} and ${h.src('tasNpc')}.</p>
`,
  },
});
