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
    resume: (h) => `Garda vetting is the check the National Vetting Bureau runs before someone does “relevant work” with children or vulnerable adults in Ireland. It is never done for an individual: a registered organisation asks you to apply through e-vetting, and the Bureau returns a vetting disclosure to the organisation. The disclosure lists your criminal record, in Ireland or abroad, any prosecutions pending, and any “specified information” the Bureau holds about a finding or allegation of harm. Some old convictions are filtered out under section 14A of the National Vetting Bureau Act 2012: one District Court conviction for an offence committed at ${ieV(h).adultAge} or over, at least ${yrs(ieV(h).years)} old, with the sentence served, and not for an excluded offence such as assault, drugs beyond a first possession, firearms, domestic violence or a sexual offence. Road traffic convictions, other than dangerous driving, and minor public order convictions are filtered even when there are several. The Bureau’s FAQ names no fee.`,
    faqs: (h) => [
      { q: 'How long does Garda vetting take?', open: true, a: 'The Vetting Bureau does not publish a processing time on its e-vetting site or in its FAQ. Ask the organisation that invited you when it expects the disclosure. The organisation cannot let you start relevant work before it receives your disclosure, unless an exception in the Act applies.' },
      { q: 'Does Garda vetting expire?', a: 'The Act prints no expiry date on a disclosure. It makes organisations apply for re-vetting after a period set by regulation, and it lets two or more organisations that agree in writing rely on a disclosure one of them received. Ask a new organisation whether it can rely on an existing disclosure before you start a new application.' },
      { q: 'Is a spent conviction the same as one filtered out of Garda vetting?', a: `No. The Spent Convictions Act 2016 decides what you must declare to most employers; section 14A decides what the vetting disclosure shows. Both use ${yrs(ieS(h).years)} and one conviction, but the lists of exceptions differ. A conviction can therefore be spent for an ordinary job but still appear on a vetting disclosure, or the other way round.` },
      { q: 'Do I have to tell an employer about a conviction that section 14A filters out?', a: 'No. The Act says you are not obliged to give details of a conviction to which section 14A applies. The filter only covers a conviction that meets every condition of section 14A: one District Court conviction, old enough, for an offence that is not excluded.' },
    ],
    body: (h) => `
<h2>The section 14A filter, condition by condition</h2>
${h.table(['Condition', 'Rule'], [['Court', 'District Court (or Circuit Court on appeal from it)'], ['Age at the offence', `${ieV(h).adultAge} or over`], ['Time since the conviction', `at least ${yrs(ieV(h).years)}`], ['Sentence', 'served or complied with'], ['Number', 'one conviction only, several from one incident counting as one; road traffic (other than dangerous driving) and minor public order offences excepted'], ['Excluded offences', 'Schedule 3 (offences against the person under the 1997 Act, child cruelty, domestic violence, firearms, drugs beyond a first possession, serious public order, some professional-register offences) and the sexual offences listed in the 2016 Act']], 'National Vetting Bureau Act 2012, s. 14A', ['l', 'l'])}
<p>Text of the ${h.src('nvbAct', 'Act, revised by the Law Reform Commission')}. Dangerous driving (section 53(2) of the Road Traffic Act 1961) is not among the road traffic exceptions: a single such conviction can still be filtered, but not several. The ${yrs(ieV(h).years)} run from the date the sentence took effect.</p>

<h2>How e-vetting works</h2>
<p>Only an organisation registered with the Bureau can ask for vetting, and only for relevant work or activities: you apply when it asks you to, through the e-vetting system, and the Bureau answers the organisation with a vetting disclosure. An organisation may not let you start relevant work before it has the disclosure, unless the Act’s exceptions apply.</p>
<p>See the ${h.src('gardaVetting', 'Garda e-vetting service')} and its ${h.src('gardaFaq', 'FAQ')}.</p>

<h2>For an ordinary job: spent convictions</h2>
<p>Outside relevant work, the ${h.src('ieSpentAct', 'Spent Convictions Act 2016')} lets one conviction become spent after ${yrs(ieS(h).years)}. Any District Court sentence qualifies; a sentence from a higher court does not when it is over ${ieS(h).maxPrisonMonths} months in prison (a fully suspended sentence of ${yrs(ieS(h).suspendedMaxYears)} or less aside), for an offence reserved to the Central Criminal Court, or for a sexual offence.</p>
<!--mini:ie-spent-->
`,
  },
});
