import { defineGuide } from '../../lib/guide-types';
import { A, afpFee, days, vol, std } from '../_t';

export default defineGuide({
  id: 'western-australian-police-clearance', group: 'au', order: 5, tool: 'au-fee', defaults: { prov: 3 }, locked: ['prov'],
  related: ['national-police-check', 'police-check-online', 'victoria-police-check'],
  sources: ['waFees', 'waApply', 'afpNpc'],
  en: {
    slug: 'western-australian-police-clearance', nav: 'WA police clearance', card: 'WA National Police Certificate: fee, volunteer certificate and speed.',
    title: 'Western Australian police clearance 2026: fee and wait',
    description: 'Western Australian police clearance (National Police Certificate) in 2026-27: the WA Police fee, the volunteer certificate, online speed and the AFP option.',
    h1: 'Western Australian police clearance: the certificate fee and how fast it comes',
    intro: (h) => `Western Australian police clearance: WA Police charges ${std(h, 'wa')} for a National Police Certificate. Say whether it is for unpaid work.`,
    resume: (h) => `In Western Australia the police clearance is called a National Police Certificate, and WA Police issues it online. Its fee, set under the Police (Fees) Regulations 1981, is ${std(h, 'wa')} including GST on the fee page updated on ${h.date(A(h, 'wa').from)}. The same page lists a volunteer National Police Certificate at ${vol(h, 'wa')}, while the application page states that no discounts or concessions are available: read together, the volunteer certificate is its own product for unpaid work, not a discount on the standard one, and the organisation you volunteer for should tell you which one to request. Speed is WA’s strength: the government page says a certificate can be delivered within minutes when it is submitted online and needs no further enquiry, and otherwise within ${days(h, 'wa')}. The AFP, at ${afpFee(h)}, is the cheaper option for a paid job; both certificates cover records across Australia.`,
    faqs: (h) => [
      { q: 'Is a WA police clearance the same as a national police check?', open: true, a: 'Yes. “National Police Certificate” is the WA name for a national police check: it searches records held by every Australian police force, not only WA ones. WA Police issues it online, and the AFP issues the same kind of national check under its own name.' },
      { q: 'Can I get a WA police clearance in minutes?', a: `When you apply online and nothing in your details needs further enquiry, WA Police says the certificate can be delivered within minutes. Otherwise allow up to the published ${days(h, 'wa')}. Keep your reference number to follow up if the certificate does not arrive.` },
      { q: 'Is the WA police clearance cheaper than the AFP?', a: `Not for a paid job: ${std(h, 'wa')} in WA against ${afpFee(h)} at the AFP. For a volunteer role, the WA volunteer certificate at ${vol(h, 'wa')} is cheaper. Ask the organisation which certificate it accepts before choosing: both cover records across Australia, so price and speed decide.` },
    ],
    body: (h) => `
<h2>Western Australian police clearance fees</h2>
${h.table(['Certificate', 'Fee, GST included'], [['National Police Certificate', std(h, 'wa')], ['Volunteer National Police Certificate', vol(h, 'wa')]], 'WA Police National Police Certificate fees', ['l', 'r'])}
<p>Both figures are on the ${h.src('waFees', 'WA Police information access fees page')}. Where the ${h.src('waApply', 'application page')} says no discounts or concessions exist, read it as applying to the standard certificate: ask the organisation whether your role qualifies for the volunteer certificate before you choose it.</p>

<h2>Applying online</h2>
<ol>
<li>Choose the certificate type and the purpose the organisation gave you.</li>
<li>Prove your identity with the documents the form asks for.</li>
<li>Pay online and keep the reference.</li>
<li>Receive the certificate: within minutes when no enquiry is needed.</li>
</ol>

<h2>WA Police or AFP?</h2>
<p>If speed matters, WA’s online delivery is hard to beat when your details raise no question. If price matters for a paid job, the ${h.src('afpNpc', 'AFP')} charges ${afpFee(h)}. A certificate from either covers the whole of Australia.</p>
`,
  },
});
