import { defineGuide } from '../../lib/guide-types';
import { rcmp, fast, slow } from '../_t';

export default defineGuide({
  id: 'rcmp-criminal-record-check', group: 'ca', order: 13, tool: 'ca-wait',
  related: ['canadian-criminal-record-check', 'vulnerable-sector-check', 'criminal-record-check'],
  sources: ['rcmpFees', 'rcmpChecks', 'rcmpTypes'],
  en: {
    slug: 'rcmp-criminal-record-check', nav: 'RCMP check: how long', card: 'Count the business days: on time, or gone to manual processing?',
    title: 'RCMP criminal record check 2026: how long it takes',
    description: 'RCMP criminal record check processing times: a few business days with no match, much longer with manual processing. Count your days and see if it is late.',
    h1: 'RCMP criminal record check: how long it takes, and when to worry',
    intro: 'RCMP criminal record check late? Enter the business days since your prints were sent: you see whether your RCMP result is on time.',
    resume: (h) => `The RCMP publishes two processing times for certified criminal record checks sent with electronic fingerprints. When your prints match no record, the answer comes in ${fast(h)} business days or less. When there is a possible match, or the file needs manual processing for any other reason, the published time is ${slow(h)} business days, about ${h.M.weeks(slow(h))} weeks. The RCMP adds that incomplete information, or questions it has to put to a local police service, can stretch that further, and that electronic submission does not rule out manual steps. In practice, a result that has not arrived after ${fast(h)} business days has most likely gone to manual processing, and the wait to plan for becomes the longer figure. The federal fee of ${rcmp(h)} is the same either way. Paper fingerprint cards are not timed on the RCMP page.`,
    faqs: (h) => [
      { q: 'Why is my RCMP check taking so long?', open: true, a: `Because the file has gone to manual processing, usually after a possible match with a record. The RCMP then allows ${slow(h)} business days. Missing information, or questions the RCMP must put to a local police service, can add time on top.` },
      { q: 'Can I speed up an RCMP criminal record check?', a: 'Not by paying more: there is no express service on the RCMP fee page. Sending complete information, and answering any question from your local police quickly, avoids extra delay. Electronic fingerprints are timed on the RCMP page; even then some files need manual processing.' },
      { q: 'Does a possible match mean I have a record?', a: 'Not necessarily. The RCMP gives its long processing time for files with manual processing “and/or” a possible match to a criminal record, and says manual steps can be involved even when prints are sent electronically. Only the result says what, if anything, is on file under your prints.' },
    ],
    body: (h) => `
<h2>RCMP criminal record check: the two published times</h2>
${h.table(['Situation', 'Published time'], [['No match', `${fast(h)} business days or less`], ['Manual processing or possible match', `${slow(h)} business days (about ${h.M.weeks(slow(h))} weeks)`]], 'RCMP processing times, electronic fingerprints', ['l', 'l'])}
<p>From the ${h.src('rcmpFees', 'RCMP processing times and fees page')}. Weekends and public holidays are not business days.</p>

<h2>Counting your days</h2>
<p>Count from the day your prints were sent, not from the day you booked. Skip weekends and statutory holidays. When you pass the short figure without an answer, plan for the long one; when you pass the long one, contact the RCMP’s fingerprint service (CCRTIS): it asks to be contacted only once the published time has passed. Results are mailed, so allow for delivery by Canada Post.</p>

<h2>Which check you asked for</h2>
<p>The time is the same whatever the purpose, but what the result shows is not: see the ${h.src('rcmpTypes', 'RCMP list of purposes')} or our page on the certified check.</p>
`,
  },
});
