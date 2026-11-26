import { defineGuide } from '../../lib/guide-types';
import { sus, cad, yrs } from '../_t';

export default defineGuide({
  id: 'police-information-check', group: 'ca', order: 14, tool: 'ca-suspension',
  related: ['criminal-record-check', 'vulnerable-sector-check', 'canadian-criminal-record-check'],
  sources: ['pbcEligible', 'pbcApply', 'cra', 'rcmpVsc', 'rcmpTypes'],
  en: {
    slug: 'police-information-check', nav: 'Clearing an old record', card: 'When an old conviction can be suspended so a check stops showing it.',
    title: 'Police information check: when a record can be suspended',
    description: 'Police information check in Canada and an old conviction: the record suspension waiting period, the Parole Board fee, who is excluded, what shows after.',
    h1: 'Police information check and an old conviction: when you can apply for a record suspension',
    intro: 'A police information check can show a conviction until the record is suspended. Say when your first offence was and how it was prosecuted: you see when you can ask the Parole Board to suspend your record.',
    resume: (h) => `A police information check is a term the RCMP uses for the check run by a local police service: it describes a vulnerable sector check as a police information check plus a search for suspended sexual offence records. A conviction on your record can appear on such a check until the record is suspended. A record suspension, formerly called a pardon, is granted by the Parole Board of Canada, and you can apply only after a waiting period that starts once every part of every sentence is over, fines, surcharges, restitution, prison, parole and probation included. For a first offence on or after 13 March 2012 the wait is ${yrs(sus(h).waits.post2012.summary)} for a summary conviction and ${yrs(sus(h).waits.post2012.indictable)} for an indictable offence; before 29 June 2010 it was ${yrs(sus(h).waits.pre2010.summary)} and ${yrs(sus(h).waits.pre2010.indictable)}. The Board’s application fee is ${cad(h, sus(h).fee)}, plus the cost of fingerprints, court documents and police checks.`,
    faqs: (h) => [
      { q: 'Who cannot get a record suspension?', open: true, a: 'For offences after 12 March 2012: people convicted of an offence listed in Schedule 1 of the Criminal Records Act, unless they meet its exception criteria, and people convicted of more than three indictable offences each with a prison term of two years or more.' },
      { q: 'How much does a record suspension cost in Canada?', a: `The Parole Board’s processing fee is ${cad(h, sus(h).fee)}. You also pay for your fingerprints, a copy of your record, court documents and local police checks. The Board does not take personal cheques or cash. The current application guide on the Board’s site lists every document to send.` },
      { q: 'When does the record suspension waiting period start?', a: 'When you have completed all your sentences: fines, surcharges, restitution, prison, parole, statutory release and probation. An unpaid fine therefore delays the start. The wait is then counted in full years from that date, which the tool on this page does for you.' },
    ],
    body: (h) => `
<h2>Waiting periods</h2>
${h.table(['First offence', 'Summary conviction', 'Indictable offence'], [['On or after 13 March 2012', yrs(sus(h).waits.post2012.summary), yrs(sus(h).waits.post2012.indictable)], ['29 June 2010 to 12 March 2012', `${yrs(sus(h).waits.midRange[0])} to ${yrs(sus(h).waits.midRange[1])}, by offence`, `${yrs(sus(h).waits.midRange[0])} to ${yrs(sus(h).waits.midRange[1])}, by offence`], ['Before 29 June 2010', yrs(sus(h).waits.pre2010.summary), yrs(sus(h).waits.pre2010.indictable)]], 'Record suspension waiting periods, Parole Board of Canada', ['l', 'r', 'r'])}
<p>From the ${h.src('pbcEligible', 'Parole Board eligibility page')} and section 4 of the ${h.src('cra', 'Criminal Records Act')}. When the court cannot confirm how the case was tried, the longer period applies.</p>

<h2>Applying</h2>
<ol>
<li>Get your criminal record (certified check for record suspension purposes) and your court documents.</li>
<li>Get a local police records check where you lived.</li>
<li>Pay the ${cad(h, sus(h).fee)} fee, not by personal cheque or cash.</li>
<li>Send the application to the Parole Board.</li>
</ol>
<p>The ${h.src('pbcApply', 'application page')} lists the documents and links the current guide.</p>

<h2>Police information check after a record suspension</h2>
<p>The ${h.src('rcmpTypes', 'RCMP list of purposes')} shows suspended records only for some purposes: vulnerable sector checks, police officer employment and adoption, each time subject to the minister’s approval, and requests you make about your own record. The ${h.src('rcmpVsc', 'RCMP')} describes the vulnerable sector check as a search for suspended sexual offence records.</p>
`,
  },
});
