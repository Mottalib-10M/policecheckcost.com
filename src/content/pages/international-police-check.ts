import { defineGuide } from '../../lib/guide-types';
import { afpFee, afpFp, rcmp, nz } from '../_t';

export default defineGuide({
  id: 'international-police-check', group: 'ienz', order: 20, tool: 'abroad',
  related: ['national-police-clearance', 'canadian-criminal-record-check', 'police-vetting', 'how-can-i-get-a-police-clearance'],
  sources: ['afpNpc', 'rcmpTypes', 'rcmpFees', 'nzOwn', 'nzCleanSlate', 'nzPoliceClear', 'gardaFaq'],
  en: {
    slug: 'international-police-check', nav: 'Police certificate for abroad', card: 'Which certificate to ask for when a visa or job abroad needs one.',
    title: 'International police check 2026: certificate for a visa',
    description: 'International police check: which certificate to request from Australia, Canada, Ireland or New Zealand for a visa abroad, what it shows and the cost.',
    h1: 'International police check: the certificate to ask for, country by country',
    intro: 'International police check for a visa: choose the country whose certificate the embassy wants: you see the exact name of the check to request, the cost and what it will show.',
    resume: (h) => `An embassy that asks for a police certificate decides which document it accepts from each country, and asking for the wrong one can mean paying twice. From Australia, the certificate is the national police check of the Australian Federal Police, ${afpFee(h)}, or ${afpFp(h)} when fingerprints are needed. From Canada it is a fingerprint-based certified criminal record check for “visa, border crossing, foreign travel or work”, which the RCMP says shows convictions only; the federal fee is ${rcmp(h)}, plus whatever the fingerprinting service charges. From New Zealand it is your criminal record from the Ministry of Justice, ${nz(h).moj.fee === 0 ? 'free' : 'charged'} and answered within ${nz(h).moj.workingDays} working days, but in full: the Clean Slate scheme does not apply outside New Zealand, and the Ministry says New Zealand has no separate “police clearance certificate”. From Ireland, it is not Garda vetting, which is only done for registered organisations and never for an individual: we could not read the Garda page on certificates for individuals, so ask your local Garda station.`,
    faqs: (h) => [
      { q: 'Does Clean Slate hide my New Zealand convictions from a foreign embassy?', open: true, a: 'No. The Ministry of Justice says the scheme does not apply outside New Zealand, so a foreign authority may ask for and see your full record, concealed convictions included. Ask the embassy whether it wants the full record before you send the request, so you apply only once.' },
      { q: 'What does a Canadian police certificate for a visa show?', a: `For the purpose “visa, border crossing, foreign travel or work”, the RCMP lists convictions only. The federal fee is ${rcmp(h)}; there is no exemption for this purpose. A check for permanent residence in Canada, by contrast, also lists outstanding charges, discharges and non-conviction information.` },
      { q: 'Can I use Garda vetting as a police certificate for a visa?', a: 'No. The Vetting Bureau only vets on behalf of registered organisations and never for individuals. A vetting disclosure goes to the organisation that asked for it. For a visa, ask your local Garda station which document it issues to individuals: we could not read the Garda page on that, so nothing about it is verified here.' },
      { q: 'Do I need an apostille on my police certificate?', a: 'Only if the destination country asks for one. For a New Zealand record, the Ministry of Justice points to the apostille service of the Department of Internal Affairs. The embassy’s instructions say whether the certificate must be authenticated, and by whom; ask before paying for it.' },
    ],
    body: (h) => `
<h2>International police check: the right document, country by country</h2>
${h.table(['Country', 'Ask for', 'Official cost'], [['Australia', 'AFP national police check', `${afpFee(h)} (${afpFp(h)} with fingerprints)`], ['Canada', 'RCMP certified check, visa or foreign travel', `${rcmp(h)} + fingerprints`], ['New Zealand', 'Ministry of Justice criminal record, in full', nz(h).moj.fee === 0 ? 'free' : String(nz(h).moj.fee)], ['Ireland', 'not Garda vetting: ask your Garda station', 'not verified here']], 'Police certificates for use abroad', ['l', 'l', 'r'])}

<h2>Australia</h2>
<p>Apply to the ${h.src('afpNpc', 'Australian Federal Police')} and choose the purpose the embassy names. If the embassy wants fingerprints, the application goes by post. The certificate speaks from the date you applied; the embassy decides how recent it must be.</p>

<h2>Canada</h2>
<p>The fingerprint-based certified check has a purpose of its own for visas. The ${h.src('rcmpTypes', 'RCMP list of purposes')} shows that the visa or foreign travel purpose reveals convictions only, while a permanent residence application in Canada reveals far more.</p>

<h2>New Zealand</h2>
<p>Request your record from the ${h.src('nzOwn', 'Ministry of Justice')}. Because ${h.src('nzCleanSlate', 'Clean Slate')} stops at the border, you may need to ask for your full record, including concealed convictions. If the embassy’s list says “police clearance certificate”, the ${h.src('nzPoliceClear', 'Ministry')} explains that in New Zealand this is the same thing as your criminal record.</p>

<h2>Ireland</h2>
<p>The ${h.src('gardaFaq', 'Garda Vetting Bureau')} vets only for registered organisations. For a visa, ask your local Garda station which document it issues to individuals; we could not read the Garda page on it, so its name, fee and processing time are not verified here.</p>
`,
  },
});
