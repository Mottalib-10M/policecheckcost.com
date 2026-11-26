import { defineGuide } from '../../lib/guide-types';
import { afpFee, days, rcmp, nz } from '../_t';

export default defineGuide({
  id: 'how-can-i-get-a-police-clearance', group: 'ienz', order: 21, tool: 'own-record',
  related: ['international-police-check', 'national-police-check', 'canadian-criminal-record-check', 'police-vetting'],
  sources: ['afpNpc', 'rcmpFees', 'rcmpChecks', 'nzOwn', 'nzPoliceClear', 'gardaVetting'],
  en: {
    slug: 'how-can-i-get-a-police-clearance', nav: 'Get your own clearance', card: 'Getting a clearance for yourself: where, how much, how long.',
    title: 'Police clearance for yourself: how to get one in 4 countries',
    description: 'Police clearance for yourself in Australia, Canada, Ireland or New Zealand: how to get one, where to apply, the identity proof asked for, the fee and wait.',
    h1: 'How to get a police clearance for yourself',
    intro: 'Choose the country: you see where to apply for your own clearance, what it costs and how long it takes.',
    resume: (h) => `Getting a police clearance for yourself, without an employer behind the request, works differently in each country. In New Zealand it is simplest: the Ministry of Justice sends your own criminal record ${nz(h).moj.fee === 0 ? 'free of charge' : 'for a fee'}, usually within a week and at most within ${nz(h).moj.workingDays} working days, after you send a request online or on paper with a copy of your ID and a signed authority form. In Australia you apply online to the Australian Federal Police for ${afpFee(h)}, and the AFP says ${days(h, 'afp')}. In Canada a name-based check comes from your local police service, while a certified check needs your fingerprints and a federal fee of ${rcmp(h)} for personal use, on top of the fingerprinting fee. Ireland is the exception: Garda vetting is never done for an individual, and we could not read the Garda page on what a person can obtain alone, so ask your local Garda station.`,
    faqs: (h) => [
      { q: 'Can I get a police clearance without a job offer?', open: true, a: 'Yes in Australia, Canada and New Zealand: each lets you apply for yourself. In Ireland vetting needs a registered organisation; what a Garda station issues to an individual is not verified here. In Australia you apply to the AFP or your state police; in New Zealand to the Ministry of Justice; in Canada to your local police service or a fingerprinting service.' },
      { q: 'What ID does New Zealand accept for a criminal record request?', a: 'A New Zealand or Australian driver licence (front and back), a New Zealand or overseas passport, or a New Zealand firearms licence. Without any of these, someone can confirm your identity or you can make a statutory declaration. Your name on the request must match your ID exactly.' },
      { q: 'Is a personal RCMP check free?', a: `No. Personal use is not among the RCMP exemptions (such as volunteers, immigration to Canada and citizenship), so the federal fee of ${rcmp(h)} applies, plus the fingerprinting fee. A name-based check from your local police service is the cheaper route when a certified check is not required.` },
    ],
    body: (h) => `
<h2>Police clearance for yourself: where to apply, country by country</h2>
${h.table(['Country', 'Where', 'Official cost', 'Wait'], [['Australia', 'Australian Federal Police, online', afpFee(h), days(h, 'afp')], ['Canada', 'local police (name check) or fingerprinting service (certified)', `local fee; ${rcmp(h)} RCMP fee for a certified check`, `${h.P.ca.rcmp.noMatchDays} to ${h.P.ca.rcmp.manualDays} business days (certified)`], ['New Zealand', 'Ministry of Justice, online or paper form', nz(h).moj.fee === 0 ? 'free' : String(nz(h).moj.fee), `up to ${nz(h).moj.workingDays} working days`], ['Ireland', 'your local Garda station (vetting is not for individuals)', 'not verified here', 'not verified here']], 'Getting your own police clearance', ['l', 'l', 'r', 'l'])}

<h2>New Zealand, step by step</h2>
<ol>
<li>Prepare your ID and sign the Authority to Release Information form.</li>
<li>Send the request online, or on the paper form if you cannot apply online.</li>
<li>Make sure the name on the request matches your ID exactly.</li>
</ol>
<p>The ${h.src('nzOwn', 'Ministry of Justice')} says around ${Math.round(nz(h).moj.oneWeekShare * 100)}% of requests are answered in under a week.</p>

<h2>Canada, two routes</h2>
<p>A name-based check comes from your local police service, at its own fee. When a certified check is required, the ${h.src('rcmpFees', 'RCMP')} adds its fee to the fingerprinting service’s, and answers in ${h.P.ca.rcmp.noMatchDays} business days or less when nothing matches.</p>

<h2>Australia and Ireland</h2>
<p>The ${h.src('afpNpc', 'AFP')} says anyone can apply for a check for their own use. In Ireland, the ${h.src('gardaVetting', 'Garda e-vetting service')} states that vetting is not done for individual persons on a personal basis; the personal route goes through your Garda station, and we could not verify its details.</p>
<p>In New Zealand, the ${h.src('nzPoliceClear', 'Ministry of Justice')} says there is no such document as a police clearance certificate: your criminal record is what an overseas authority means by it.</p>
`,
  },
});
