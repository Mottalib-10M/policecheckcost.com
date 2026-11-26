import { defineGuide } from '../../lib/guide-types';
import { A, afpFee, days, fpDays, vol, std } from '../_t';

export default defineGuide({
  id: 'victoria-police-check', group: 'au', order: 4, tool: 'au-fee', defaults: { prov: 2 }, locked: ['prov'],
  related: ['national-police-check', 'police-check-online', 'western-australian-police-clearance'],
  sources: ['vicFees', 'vicApply', 'afpNpc'],
  en: {
    slug: 'victoria-police-check', nav: 'Victoria police check', card: 'Victoria Police fee for a job or volunteering, fingerprints and wait.',
    title: 'Victoria police check 2026-27: fee, volunteer rate, wait',
    description: 'Victoria police check for 2026-27: the standard and volunteer fees on the fee page, fingerprint checks, the minimum wait to allow and the AFP alternative.',
    h1: 'Victoria Police check: the 2026-27 fee and how long it takes',
    intro: (h) => `Victoria Police charges ${std(h, 'vic')} for a standard check and ${vol(h, 'vic')} for volunteers. Say whether it is unpaid work.`,
    resume: (h) => `Victoria Police takes national police check applications online or by post. It says its fees increase from 1 July each year: on its fee page, last updated on ${h.date(A(h, 'vic').updated!)}, a standard check costs ${std(h, 'vic')}, and the reduced fee for a volunteer or a student placement is ${vol(h, 'vic')}. A check that also searches fingerprint records costs ${h.mc(h.P.au.providers.vic.livescan, 'AUD')} by Livescan. The force asks applicants to allow ${days(h, 'vic')} from the date they apply, and ${fpDays(h, 'vic')} when fingerprints are involved. For a paid job the AFP is cheaper at ${afpFee(h)} and anyone can apply to it, so the choice comes down to what the employer accepts. A Victoria Police certificate is a national check: it lists disclosable court outcomes from all Australian states and territories, not only Victorian ones. For a visa, residency or citizenship, or if you live overseas, Victoria Police sends you to the AFP.`,
    faqs: (h) => [
      { q: 'Who can get the Victoria Police volunteer rate?', open: true, a: `Victorian volunteers and students on a placement pay ${vol(h, 'vic')} instead of ${std(h, 'vic')}. You need the Community Volunteer Fee number that Victoria Police gave the organisation or school: ask for it before you apply. The AFP has no volunteer rate, so for unpaid work Victoria Police is the cheaper public option for Victorians.` },
      { q: 'Is a Victoria Police check accepted in other states?', a: 'The certificate lists court outcomes from all Australian states and territories. But Victoria Police says you must apply to the police of the state or territory where you plan to work or volunteer. For a role in another state, apply there or to the AFP, and ask the employer which certificate it accepts.' },
      { q: 'How much is a Victoria Police check with fingerprints?', a: `${h.mc(h.P.au.providers.vic.livescan, 'AUD')} for the Livescan national police and fingerprint records check, and allow ${fpDays(h, 'vic')}. This check is for specific purposes: Victoria Police gives working with Victoria Police and employment with Corrections Victoria as examples. You book a fingerprinting appointment and pay there.` },
    ],
    body: (h) => `
<h2>Victoria Police fees (page updated ${h.date(A(h, 'vic').updated!)})</h2>
${h.table(['Check', 'Fee'], [['Standard national police check', std(h, 'vic')], ['Volunteer or student placement', vol(h, 'vic')], ['Name and fingerprint check by Livescan', h.mc(h.P.au.providers.vic.livescan, 'AUD')]], 'Victoria Police national police check fees, Australian dollars', ['l', 'r'])}
<p>The full schedule, including ink fingerprint checks, is on the ${h.src('vicFees', 'Victoria Police fees page')}. Victoria Police says its fees increase from 1 July each year.</p>

<h2>How to apply</h2>
<p>Apply on the ${h.src('vicApply', 'Victoria Police application page')}: online with a smartphone, your identity documents and a bank card, or by post with certified copies. The certificate comes by email after an online application and by post after a postal one; allow ${days(h, 'vic')} from the day you apply.</p>

<h2>Victoria Police or AFP?</h2>
<p>For a paid job the ${h.src('afpNpc', 'AFP')} costs ${afpFee(h)} and says ${days(h, 'afp')}. For volunteer work Victoria Police is cheaper at ${vol(h, 'vic')}, because the AFP has a single price.</p>
`,
  },
});
