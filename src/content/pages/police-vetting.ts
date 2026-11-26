import { defineGuide } from '../../lib/guide-types';
import { nz, yrs } from '../_t';

export default defineGuide({
  id: 'police-vetting', group: 'ienz', order: 31, tool: 'nz-clean-slate',
  related: ['how-can-i-get-a-police-clearance', 'international-police-check', 'garda-vetting'],
  sources: ['nzCleanSlate', 'nzOwn', 'nzRecords', 'nzPoliceClear', 'nzPoliceVetting'],
  en: {
    slug: 'police-vetting', nav: 'Police vetting (NZ)', card: 'New Zealand: will the Clean Slate scheme hide your convictions?',
    title: 'Police vetting 2026: will NZ Clean Slate hide a conviction?',
    description: 'Police vetting and criminal record checks in New Zealand: the free Ministry of Justice request, and whether the Clean Slate scheme hides your convictions.',
    h1: 'Police vetting in New Zealand: will your convictions show?',
    intro: 'In New Zealand only an approved organisation can ask the Police to vet you. What you can check yourself is your record: answer a few questions and see whether the Clean Slate scheme hides it.',
    resume: (h) => `Police vetting in New Zealand is requested by an organisation approved by the Police, for roles such as the care of children or vulnerable people; an individual asks the Ministry of Justice for their criminal record instead. What an employer sees on that record depends first on the Clean Slate scheme. Under section 7 of the Criminal Records (Clean Slate) Act 2004, a person is treated as having no criminal record when all the conditions are met: no conviction in the last ${yrs(nz(h).cleanSlate.years)}, never a custodial sentence such as prison, corrective training or borstal, no conviction for a “specified offence” in section 4, every fine, compensation, reparation or court cost paid, no order under section 65 of the Land Transport Act 1998, and never held in hospital by a criminal court instead of a sentence. Concealment is automatic: there is nothing to apply for. It is lost with a new conviction, an unpaid court debt or a permanent driving ban. Some roles, such as police, prisons, probation, judges and national security, may require the full record, and the scheme does not apply outside New Zealand. Your own record is ${nz(h).moj.fee === 0 ? 'free' : 'available'} from the Ministry of Justice within ${nz(h).moj.workingDays} working days.`,
    faqs: (h) => [
      { q: 'Do I need to apply for Clean Slate?', open: true, a: 'No. The Ministry of Justice says concealment happens automatically when you meet every condition; you do not need to request a Clean Slate check. If one condition fails, for instance an unpaid fine, the convictions stay visible until it is met.' },
      { q: 'How long does a New Zealand criminal record request take?', a: `The Ministry aims to answer within ${nz(h).moj.workingDays} working days, and says around ${Math.round(nz(h).moj.oneWeekShare * 100)}% of requests are answered in under a week. The request is free; some take longer when staff must assess them or need more information from you, so send clear copies of your ID.` },
      { q: 'Can my concealed convictions come back?', a: 'Yes. All of them reappear if you are convicted again, fail to pay a court-ordered fine, compensation or costs, or are permanently banned from driving. You then have to give all your convictions when asked, until you meet every condition again.' },
      { q: 'What is the difference between police vetting and a criminal record check?', a: `The Ministry of Justice criminal record check only covers convictions. Police vetting can also include information on any contact you have had with the police, and only an organisation approved by the Police can request it. The Police Vetting Service aims to answer within ${nz(h).vetting.serviceDays} working days, but said on ${h.date(nz(h).vetting.asOf)} that it could not keep to that: ${h.pct(nz(h).vetting.shareByLater, 0)} of requests were answered within ${nz(h).vetting.laterDays} working days.` },
    ],
    body: (h) => `
<h2>The Clean Slate conditions</h2>
${h.table(['Condition', 'Must be true'], [['Conviction-free period', `no conviction in the last ${yrs(nz(h).cleanSlate.years)}`], ['Custodial sentence', 'never (prison, corrective training, borstal)'], ['Specified offence (s 4)', 'never convicted of one'], ['Court debts', 'fines, compensation, reparation and costs fully paid'], ['Land Transport Act, s 65', 'never subject to an order'], ['Hospital order', 'never held in hospital by a criminal court instead of a sentence']], 'Criminal Records (Clean Slate) Act 2004, s 7', ['l', 'l'])}
<p>From the ${h.src('nzCleanSlate', 'Ministry of Justice Clean Slate page')}.</p>

<h2>Getting your own record</h2>
<p>Request it from the ${h.src('nzOwn', 'Ministry of Justice')} online, or on the paper form, with your ID and a signed Authority to Release Information. The ${h.src('nzRecords', 'Ministry’s criminal records service')} also handles requests for someone else’s record, known as a third party check.</p>

<h2>Police vetting: asked for by the organisation, not by you</h2>
<p>The ${h.src('nzPoliceVetting', 'NZ Police Vetting Service')} works only for agencies it has approved, for roles such as the care and safety of children, young people or other vulnerable people, and their education. It sends people who want their own conviction history to the Ministry of Justice. The ${h.src('nzPoliceClear', 'Ministry')} explains the difference: its criminal record check only covers convictions, while police vetting can also include information on any contact you have had with the police.</p>
<p>The Vetting Service’s target is ${nz(h).vetting.serviceDays} working days. On ${h.date(nz(h).vetting.asOf)} it said high demand kept it from meeting that target: ${h.pct(nz(h).vetting.shareAtService, 0)} of requests were answered at ${nz(h).vetting.serviceDays} working days and ${h.pct(nz(h).vetting.shareByLater, 0)} within ${nz(h).vetting.laterDays}. The organisation, not you, receives the result and decides what to do with it.</p>

<h2>Jobs that can ask for the full record</h2>
<p>For some jobs you may need to agree to give your full record, concealed convictions included: police, prisons and probation, judges, justices of the peace or community magistrates, and national security roles. The same applies for travel or living abroad, where the scheme does not reach.</p>
`,
  },
});
