import { defineGuide } from '../../lib/guide-types';
import { A, afpFee, days, fpDays, vol, std } from '../_t';

export default defineGuide({
  id: 'victoria-police-check', group: 'au', order: 4, tool: 'au-fee', defaults: { prov: 2 }, locked: ['prov'],
  related: ['national-police-check', 'police-check-online', 'western-australian-police-clearance'],
  sources: ['vicFees', 'vicApply', 'afpNpc'],
  en: {
    slug: 'victoria-police-check', nav: 'Victoria police check', card: 'Victoria Police fee for a job or volunteering, fingerprints and wait.',
    title: 'Victoria police check 2026-27: fee, volunteer rate, wait',
    description: 'Victoria police check for 2026-27: the standard and volunteer fees set from 1 July 2026, fingerprint checks, the minimum wait to allow and the AFP alternative.',
    h1: 'Victoria Police check: the 2026-27 fee and how long it takes',
    intro: (h) => `Victoria Police charges ${std(h, 'vic')} for a standard check and ${vol(h, 'vic')} for volunteers. Say whether it is unpaid work.`,
    resume: (h) => `Victoria Police runs national police checks through its online application service. Its fees rise every 1 July: from ${h.date(A(h, 'vic').from)} a standard check costs ${std(h, 'vic')}, and the reduced fee for a volunteer or a student placement is ${vol(h, 'vic')}. A check that also searches fingerprint records costs more, up to ${h.mc(h.P.au.providers.vic.livescan, 'AUD')} through Livescan. The force asks applicants to allow ${days(h, 'vic')} from the date they apply, and ${fpDays(h, 'vic')} when fingerprints are involved. For a paid job the AFP is cheaper at ${afpFee(h)} and takes applications from Victorians too, so the choice comes down to what the employer accepts. A Victoria Police certificate is a national check: it covers records held by every Australian police force, not only Victorian ones, with outcomes released under the spent convictions rules of the place where each matter was decided.`,
    faqs: (h) => [
      { q: 'Who can get the Victoria Police volunteer rate?', open: true, a: `People doing unpaid volunteer work and students on a placement pay ${vol(h, 'vic')} instead of ${std(h, 'vic')}. A paid casual job, even a short one, is charged the standard fee. The AFP has no volunteer rate, so for unpaid work Victoria Police is the cheaper public option for Victorians.` },
      { q: 'Is a Victoria Police check accepted in other states?', a: 'Yes, as a national police check it covers records across Australia. Whether a given employer accepts one issued by Victoria Police rather than the AFP is the employer’s call: ask before applying. Victoria Police and the AFP certificates search the same national records.' },
      { q: 'How much is a Victoria Police check with fingerprints?', a: `Up to ${h.mc(h.P.au.providers.vic.livescan, 'AUD')} for the Livescan national police and fingerprint records check, and allow ${fpDays(h, 'vic')}. Ink fingerprint options cost less; the full list is on the Victoria Police fees page. Fingerprints are needed only when the police ask for them.` },
    ],
    body: (h) => `
<h2>Victoria Police fees from ${h.date(A(h, 'vic').from)}</h2>
${h.table(['Check', 'Fee'], [['Standard national police check', std(h, 'vic')], ['Volunteer or student placement', vol(h, 'vic')], ['Name and fingerprint check by Livescan', h.mc(h.P.au.providers.vic.livescan, 'AUD')]], 'Victoria Police national police check fees, Australian dollars', ['l', 'r'])}
<p>The full schedule, including ink fingerprint checks, is on the ${h.src('vicFees', 'Victoria Police fees page')}. Fees go up every 1 July, so an application paid in June is charged at the old rate.</p>

<h2>How to apply</h2>
<p>Apply on the ${h.src('vicApply', 'Victoria Police application page')} with your identity documents and the reason for the check. The result is sent once the search is complete; allow ${days(h, 'vic')}, counted from the day you apply, not from the day you send documents.</p>

<h2>Victoria Police or AFP?</h2>
<p>For a paid job the ${h.src('afpNpc', 'AFP')} costs ${afpFee(h)} and says ${days(h, 'afp')}. For volunteer work Victoria Police is cheaper at ${vol(h, 'vic')}, because the AFP has a single price.</p>
`,
  },
});
