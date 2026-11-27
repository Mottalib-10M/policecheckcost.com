import { defineGuide } from '../../lib/guide-types';
import { A, afpFee, days, vol, std } from '../_t';

export default defineGuide({
  id: 'western-australian-police-clearance', group: 'au', order: 5, tool: 'au-fee', defaults: { prov: 3 }, locked: ['prov'],
  related: ['national-police-check', 'police-check-online', 'victoria-police-check'],
  sources: ['waFees', 'waApply', 'waVolunteer', 'afpNpc'],
  en: {
    slug: 'western-australian-police-clearance', nav: 'WA police clearance', card: 'WA National Police Certificate: fee, volunteer certificate and speed.',
    title: 'Western Australian police clearance 2026: fee and wait',
    description: 'Western Australian police clearance (National Police Certificate) in 2026-27: the WA Police fee, the volunteer certificate, online speed and the AFP option.',
    h1: 'Western Australian police clearance: the certificate fee and how fast it comes',
    intro: (h) => `A Western Australian police clearance (a National Police Certificate) costs ${std(h, 'wa')} at WA Police. Say whether it is for a paid job or volunteering.`,
    resume: (h) => `In Western Australia the police clearance is called a National Police Certificate, and WA Police issues it online. Its fee, set under the Police (Fees) Regulations 1981, is ${std(h, 'wa')} including GST on the fee page updated on ${h.date(A(h, 'wa').updated!)}, and the application page states that no discounts or concessions are available on it. The ${vol(h, 'wa')} Volunteer National Police Certificate is a separate programme, run by WA Police and the Department of Communities for volunteer organisations registered with it: the organisation submits the application for its volunteer and is billed by WA Police, so you cannot choose that price yourself. Speed is WA’s strength: the government page says a certificate can be delivered within minutes when it is submitted online and needs no further investigation, and otherwise allows up to ${A(h, 'wa').days[1]} business days. The AFP, at ${afpFee(h)}, is the cheaper option for a paid job; both certificates list court outcomes from every Australian police jurisdiction.`,
    faqs: (h) => [
      { q: 'Is a WA police clearance the same as a national police check?', open: true, a: 'Yes. “National Police Certificate” is the WA name for a national police check: it searches records held by every Australian police force, not only WA ones. WA Police issues it online, and the AFP issues the same kind of national check under its own name.' },
      { q: 'Can I get a WA police clearance in minutes?', a: `When you apply online and nothing in your details needs further enquiry, WA Police says the certificate can be delivered within minutes. Otherwise allow up to ${A(h, 'wa').days[1]} business days, plus the post for a paper certificate. WA Police asks you to wait ${A(h, 'wa').contactDays} business days before asking about progress.` },
      { q: 'Is the WA police clearance cheaper than the AFP?', a: `Not for a paid job: ${std(h, 'wa')} in WA against ${afpFee(h)} at the AFP. For a volunteer role, the volunteer certificate costs ${vol(h, 'wa')}, but only through an organisation registered with the programme, which is billed for it. Ask the organisation whether it is registered before you pay for a standard certificate yourself.` },
    ],
    body: (h) => `
<h2>Western Australian police clearance fees</h2>
${h.table(['Certificate', 'Fee, GST included'], [['National Police Certificate', std(h, 'wa')], ['Volunteer National Police Certificate', vol(h, 'wa')]], 'WA Police National Police Certificate fees', ['l', 'r'])}
<p>Both figures are on the ${h.src('waFees', 'WA Police information access fees page')}. The ${h.src('waApply', 'application page')} says no discounts or concessions are available on the certificate you apply for yourself. The volunteer certificate comes only through the ${h.src('waVolunteer', 'Volunteer National Police Certificate Program')}: the organisation registers with the Department of Communities, submits the application and is billed monthly by WA Police.</p>

<h2>Applying online</h2>
<ol>
<li>Apply online: WA Police takes no applications at a police station, and only you can apply for yourself.</li>
<li>Prove your identity online with the documents the form asks for. You need an Australian residential and postal address.</li>
<li>Pay online and keep the reference. An application made in error is not refunded.</li>
<li>Receive the certificate in your Australia Post Secure Document Vault: within minutes when no investigation is needed. A certificate with court outcomes to show is posted.</li>
</ol>

<h2>WA Police or AFP?</h2>
<p>If speed matters, WA’s online delivery is hard to beat when your details raise no question. If price matters for a paid job, the ${h.src('afpNpc', 'AFP')} charges ${afpFee(h)}. A certificate from either lists court outcomes from every Australian police jurisdiction.</p>
`,
  },
});
