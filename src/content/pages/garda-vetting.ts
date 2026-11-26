import { defineGuide } from '../../lib/guide-types';
import { ieV, ieS, yrs } from '../_t';

export default defineGuide({
  id: 'garda-vetting', group: 'ienz', order: 30, tool: 'ie-vetting',
  related: ['international-police-check', 'how-can-i-get-a-police-clearance', 'police-vetting'],
  sources: ['gardaVetting', 'gardaFaq', 'nvbAct', 'ieSpentAct'],
  en: {
    slug: 'garda-vetting', nav: 'Garda vetting (Ireland)', card: 'Will an old conviction appear? The section 14A filter, and spent convictions.',
    title: 'Garda vetting 2026: will an old conviction appear?',
    description: 'Garda vetting in Ireland: how e-vetting works, what a disclosure lists, and the section 14A rule that keeps some old District Court convictions off it.',
    h1: 'Garda vetting: how it works and whether an old conviction will appear',
    intro: 'Say what the offence was and how long ago: you see whether it will be on your vetting disclosure.',
    resume: (h) => `Garda vetting is the check the National Vetting Bureau runs before someone does “relevant work” with children or vulnerable adults in Ireland. It is never done for an individual: a registered organisation asks you to apply through e-vetting, and the Bureau returns a vetting disclosure to the organisation. The disclosure lists your criminal record, in Ireland or abroad, any prosecutions pending, and any “specified information” the Bureau holds about a finding or allegation of harm. Some old convictions are filtered out under section 14A of the National Vetting Bureau Act 2012: one District Court conviction for an offence committed at ${ieV(h).adultAge} or over, at least ${yrs(ieV(h).years)} old, with the sentence served, and not for an excluded offence such as assault, drugs beyond a first possession, firearms, domestic violence or a sexual offence. Road traffic and minor public order convictions are filtered even when there are several. The Bureau’s FAQ names no fee.`,
    faqs: (h) => [
      { q: 'How long does Garda vetting take?', open: true, a: 'The Vetting Bureau does not publish a processing time on its e-vetting site or in its FAQ. Ask the organisation that invited you when it expects the disclosure. The organisation cannot let you start relevant work before it receives your disclosure, unless an exception in the Act applies.' },
      { q: 'Does Garda vetting expire?', a: 'No fixed expiry is set in the Act today. Organisations must re-vet after a period the Minister may prescribe, and a disclosure generally cannot be reused by another organisation, except through a joint arrangement. Ask the new organisation whether it can rely on an existing disclosure before you start a new application.' },
      { q: 'Is a spent conviction the same as one filtered out of Garda vetting?', a: `No. The Spent Convictions Act 2016 decides what you must declare to most employers; section 14A decides what the vetting disclosure shows. Both use ${yrs(ieS(h).years)} and one conviction, but the lists of exceptions differ. A conviction can therefore be spent for an ordinary job but still appear on a vetting disclosure, or the other way round.` },
      { q: 'Do I have to tell an employer about a conviction that section 14A filters out?', a: 'No. The Act says you are not obliged to give details of a conviction to which section 14A applies. The filter only covers a conviction that meets every condition of section 14A: one District Court conviction, old enough, for an offence that is not excluded.' },
    ],
    body: (h) => `
<h2>The section 14A filter, condition by condition</h2>
${h.table(['Condition', 'Rule'], [['Court', 'District Court (or Circuit Court on appeal from it)'], ['Age at the offence', `${ieV(h).adultAge} or over`], ['Time since the conviction', `at least ${yrs(ieV(h).years)}`], ['Sentence', 'served or complied with'], ['Number', 'one conviction only, several from one incident counting as one; road traffic and minor public order offences excepted'], ['Excluded offences', 'Schedule 3: assault under the 1997 Act, child cruelty, domestic violence, firearms, drugs (beyond a first possession), serious public order, sexual offences']], 'National Vetting Bureau Act 2012, s. 14A', ['l', 'l'])}
<p>Text of the ${h.src('nvbAct', 'Act, revised by the Law Reform Commission')}. Dangerous driving causing death or serious harm (section 53(2) of the Road Traffic Act 1961) is not among the road traffic exceptions.</p>

<h2>How e-vetting works</h2>
<p>Only an organisation registered with the Bureau can ask for vetting, and only for relevant work or activities: you apply when it asks you to, through the e-vetting system, and the Bureau answers the organisation with a vetting disclosure. An organisation may not let you start relevant work before it has the disclosure, unless the Act’s exceptions apply.</p>
<p>See the ${h.src('gardaVetting', 'Garda e-vetting service')} and its ${h.src('gardaFaq', 'FAQ')}.</p>

<h2>For an ordinary job: spent convictions</h2>
<p>Outside relevant work, the ${h.src('ieSpentAct', 'Spent Convictions Act 2016')} lets one conviction become spent after ${yrs(ieS(h).years)} when the sentence was not over ${ieS(h).maxPrisonMonths} months in prison (any District Court sentence qualifies), and it was not a Central Criminal Court case or a sexual offence.</p>
<!--mini:ie-spent-->
`,
  },
});
