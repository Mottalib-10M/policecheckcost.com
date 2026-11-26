import { defineGuide } from '../../lib/guide-types';
import { A, afpFee, days, vol, std, auTable } from '../_t';

export default defineGuide({
  id: 'police-check-online', group: 'au', order: 2, tool: 'au-compare',
  related: ['national-police-check', 'apply-for-police-check', 'national-police-clearance'],
  sources: ['afpNpc', 'vicFees', 'waFees', 'waApply', 'tasNpc'],
  en: {
    slug: 'police-check-online', nav: 'Police check online', card: 'Every public provider ranked by price, for a job or for volunteering.',
    title: 'Police check online 2026: cheapest public provider',
    description: 'Police check online in Australia: every public provider we could verify ranked by fee for a job or volunteer work, with the published wait for each in 2026-27.',
    h1: 'Police check online: which public provider is cheapest for you',
    intro: (h) => `Police check online: tell us if it is for volunteer work, and the public providers are ranked by price, from ${afpFee(h)} for a job.`,
    resume: (h) => {
      const r = h.M.auRank(false), rv = h.M.auRank(true);
      return `Every public police service in Australia takes national police check applications online, and their prices differ more than most applicants expect. For a paid job the cheapest public option we verified is ${A(h, r[0].id).name} at ${h.mc(r[0].fee, 'AUD')}, and the dearest is ${A(h, r[r.length - 1].id).name} at ${h.mc(r[r.length - 1].fee, 'AUD')}. For unpaid volunteer work the order flips: ${A(h, rv[0].id).name} charges ${h.mc(rv[0].fee, 'AUD')}, because Tasmania, Victoria and WA keep a reduced volunteer rate while the AFP charges ${afpFee(h)} for every purpose. Speed differs too: WA can issue a certificate within minutes online when nothing needs checking, the AFP says ${days(h, 'afp')}, and Victoria asks you to allow ${days(h, 'vic')}. Private websites accredited by the Australian Criminal Intelligence Commission also sell checks online; they set their own price, which is not on this page.`;
    },
    faqs: (h) => [
      { q: 'Can I get a police check online in one day?', open: true, a: `Sometimes. WA Police says a certificate can arrive within minutes when it is submitted online and needs no further enquiry, and the AFP says ${days(h, 'afp')}. Anything that needs a manual look, such as a possible name match, takes longer everywhere.` },
      { q: 'Why is a volunteer police check cheaper?', a: `Several states set a reduced fee for unpaid work: ${vol(h, 'vic')} in Victoria, ${vol(h, 'wa')} in WA and ${vol(h, 'tas')} in Tasmania. The AFP has one price for all purposes. Paid jobs, even short or casual ones, pay the standard fee, whichever state you are in.` },
      { q: 'Are online police check websites legitimate?', a: 'Some are bodies accredited by the Australian Criminal Intelligence Commission to submit checks; they set their own price. Before paying, check that the organisation that asked you accepts their certificate. A public police service charges only its published fee, listed on this page.' },
    ],
    body: (h) => `
<h2>Police check online: all public providers side by side</h2>
${auTable(h, 'Public online police check providers, Australian dollars')}
<p>The table shows only fees we read on the police services’ own pages. New South Wales, Queensland, South Australia and the Northern Territory blocked our reading, so they are left out rather than guessed. Anyone in Australia can apply to the AFP, at ${std(h, 'afp')}.</p>

<h2>How the comparison works</h2>
<p>The tool takes the standard fee, or the volunteer fee where the service publishes one, and sorts the services from cheapest to dearest. The wait shown is the one each service publishes, in business days. It does not count the time you need to gather identity documents, nor a delay caused by a manual check.</p>

<h2>Choosing between price and speed</h2>
<ul>
<li>Paid job, start date close: the AFP or WA if you live there, since both say most checks come back in days.</li>
<li>Volunteering: a state with a volunteer rate, when you live there.</li>
<li>Visa or work abroad: ask the embassy which certificate it wants before choosing a provider.</li>
</ul>
<p>Sources: ${h.src('afpNpc')}, ${h.src('vicFees')}, ${h.src('waFees')}, ${h.src('waApply')} and ${h.src('tasNpc')}.</p>
`,
  },
});
