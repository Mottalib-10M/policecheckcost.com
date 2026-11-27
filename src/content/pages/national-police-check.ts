import { defineGuide } from '../../lib/guide-types';
import { A, days, afpFee, afpFp, fpDays, vol, au, yrs, auTable, std } from '../_t';

export default defineGuide({
  id: 'national-police-check', group: 'au', order: 1, tool: 'au-fee',
  related: ['police-check-online', 'apply-for-police-check', 'victoria-police-check', 'western-australian-police-clearance'],
  sources: ['afpNpc', 'vicFees', 'waFees', 'tasNpc', 'crimesAct'],
  en: {
    slug: 'national-police-check', nav: 'National police check', card: 'Public fee and wait at the AFP and the state police, and when a conviction is spent.',
    title: 'National police check 2026: AFP and state fees, waits',
    description: 'National police check in Australia for 2026-27: the AFP fee, Victoria, WA and Tasmania rates, volunteer prices, published waits and when a conviction is spent.',
    h1: 'National police check: what it costs and how long it takes',
    intro: (h) => `Say whether your national police check is for a paid job or volunteering, then who runs it: you see the public fee (${afpFee(h)} at the AFP) and the published wait.`,
    resume: (h) => `A national police check, also called a national police certificate in Western Australia, lists the disclosable court outcomes recorded against your name across every Australian police force. Anyone can apply to the Australian Federal Police for their own check, and state police services issue them too. The AFP charges ${afpFee(h)} for every purpose, with no separate volunteer price, and ${afpFp(h)} when fingerprints are needed; it says ${days(h, 'afp')}, while name and fingerprint checks take ${fpDays(h, 'afp')}. Victoria Police charges ${vol(h, 'vic')} for volunteers against ${std(h, 'vic')} for everyone else, WA Police ${vol(h, 'wa')} against ${std(h, 'wa')}, and Tasmania Police ${vol(h, 'tas')} against ${std(h, 'tas')}. A certificate speaks from the date you applied: anything decided by a court afterwards is not on it, and the organisation that asked for it decides how old a certificate it will accept. Old Commonwealth convictions drop off once they are spent, ${yrs(au(h).adultYears)} after the conviction for an adult.`,
    faqs: (h) => [
      { q: 'Is the AFP cheaper than my state police?', open: true, a: `For a paid job, yes in the states we checked: ${afpFee(h)} at the AFP against ${std(h, 'vic')} in Victoria, ${std(h, 'wa')} in WA and ${std(h, 'tas')} in Tasmania. For volunteer work it is the other way round, because the AFP has no volunteer price while those three states do.` },
      { q: 'How long is a national police check valid for?', a: 'The police set no expiry date. The AFP says the certificate is valid from the date you applied and records no later court outcome; WA Police calls it a point-in-time check. Each employer or agency decides how old a certificate it accepts, so ask before you apply.' },
      { q: 'Will a spent conviction appear on my national police check?', a: `A Commonwealth conviction that is spent is not disclosed, except for the purposes the Crimes Act lists (law enforcement, courts, visa and citizenship decisions, work with children and some others). Spent means the waiting period of ${yrs(au(h).adultYears)} (${yrs(au(h).minorYears)} for a minor) has passed and the prison sentence was ${au(h).maxPrisonMonths} months or less.` },
      { q: 'Do I need fingerprints for a national police check?', a: `Usually not. The AFP gives two examples where a fingerprint check is part of the application: security guard licensing, and visa applications through a migration agent in some countries. You then apply by post, not online; the price becomes ${afpFp(h)} and the wait ${fpDays(h, 'afp')}.` },
    ],
    body: (h) => `
<h2>National police check prices at each public provider</h2>
${auTable(h, 'National police check, public fee in Australian dollars (GST-free at the AFP)')}
<p>Victoria Police says its fees increase from 1 July each year; its fee page was last updated on ${h.date(A(h, 'vic').updated!)}, and the WA fee page on ${h.date(A(h, 'wa').updated!)}. The AFP and Tasmania Police pages show no date. Fees for New South Wales, Queensland, South Australia and the Northern Territory are not listed here because we could not read them on the police sites themselves: anyone can apply to the AFP instead.</p>
<p>Who can apply where: Victoria Police says to apply in the state or territory where you plan to work or volunteer; Tasmania Police serves residents of Tasmania and employees based there; WA Police takes online applications from anyone with an Australian residential and postal address.</p>

<h2>What the check covers</h2>
<p>The police compare your details, such as your name and date of birth, with a central index fed by every Australian police force. The certificate lists “disclosable court outcomes”, including traffic matters, pending charges and outstanding warrants. What is released follows federal, state and territory laws: a spent conviction or a finding of guilt without conviction may be left out, unless the purpose of the check is exempt. The AFP says it cannot tell you in advance what will be on your certificate.</p>

<h2>When an old conviction drops off</h2>
<p>Under ${h.src('crimesAct', 'Part VIIC of the Crimes Act 1914')}, a Commonwealth conviction becomes spent when the person was not imprisoned for more than ${au(h).maxPrisonMonths} months and the waiting period has ended: ${yrs(au(h).adultYears)} from the conviction, or ${yrs(au(h).minorYears)} for someone dealt with as a minor. After that, the person is not required to disclose the conviction, outside the excluded purposes. State offences follow the state scheme.</p>
<!--mini:au-spent-->
<h2>Before you pay</h2>
<ul>
<li>Ask the organisation which provider and which purpose it accepts before you pay anyone.</li>
<li>Keep your application number: you will need it to ask about a late result.</li>
<li>Check your name and date of birth before you submit: the AFP and WA Police give no refund for an application made in error.</li>
</ul>
<p>Sources: ${h.src('afpNpc')}, ${h.src('vicFees')}, ${h.src('waFees')} and ${h.src('tasNpc')}.</p>
`,
  },
});
