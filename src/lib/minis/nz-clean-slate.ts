/** Nouvelle-Zélande : mes condamnations sont-elles cachées par le Clean Slate (Act 2004, s. 7) ? */
import type { MiniSpec } from '../mini-types';
import { nzCleanSlate } from '../engine/index';
import { yesNo, yearsInput, plural, src, official } from './_kit';
const WHY: Record<string, string> = {
  custodial: 'a prison, corrective training or borstal sentence keeps the record visible for good',
  specified: 'an offence on the “specified offences” list in section 4 of the Act is never concealed',
  paid: 'a fine, reparation or costs still unpaid',
  s65: 'a permanent driving ban (an order under section 65 of the Land Transport Act 1998)',
  hospital: 'detained in hospital by a criminal court instead of a sentence',
  time: 'less than 7 years without any new conviction',
};
export default (): MiniSpec => ({
  title: 'Will Clean Slate hide my New Zealand convictions?',
  cta: 'Police vetting in New Zealand',
  inputs: [
    yearsInput('Years since your most recent conviction'),
    { id: 'jail', label: 'Ever sentenced to prison, corrective training or borstal?', def: 0, options: yesNo() },
    { id: 'paid', label: 'Every fine, reparation and court cost paid?', def: 1, options: yesNo() },
    { id: 'spec', label: 'Convicted of an offence on the section 4 “specified offences” list?', def: 0, options: yesNo(), avance: true },
    { id: 's65', label: 'Permanently banned from driving (s 65 Land Transport Act order)?', def: 0, options: yesNo(), avance: true },
    { id: 'hosp', label: 'Held in hospital by the court instead of a sentence?', def: 0, options: yesNo(), avance: true },
  ],
  exemple: (v) => `Example: last conviction ${plural(v.years, 'year')} ago, a fine paid, no prison`,
  run: (v) => {
    const r = nzCleanSlate({ years: v.years, custodial: v.jail === 1, specified: v.spec === 1, paid: v.paid === 1, s65: v.s65 === 1, hospital: v.hosp === 1 });
    const rows: Array<[string, string]> = r.reasons.map((k) => ['Why not', WHY[k]] as [string, string]);
    if (!r.forever && r.left > 0) rows.push(['Hidden in', `${plural(r.left, 'year')}, if no new conviction`]);
    rows.push(['Applies', 'automatically, with no application']);
    return { head: ['Your record', r.concealed ? 'Hidden' : 'Visible'], rows, verdict: true,
      alert: 'Clean Slate does not apply outside New Zealand: for a visa abroad you may have to give your full record.',
      note: 'Some jobs (police, prisons, judges, national security) can still ask for the full record. Police vetting, which only an approved organisation can request, can also include other contact you have had with the police.',
      sources: `${src('nzCleanSlate')} · ${src('nzPoliceClear')}`, official: official('nzCleanSlate', 'Ministry of Justice: Clean Slate') };
  },
});
