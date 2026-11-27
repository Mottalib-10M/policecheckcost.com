/** Nouvelle-Zélande : mes condamnations sont-elles cachées par le Clean Slate (Act 2004, s. 7) ? */
import type { MiniSpec } from '../mini-types';
import { nzCleanSlate } from '../engine/index';
import { P } from '../engine/params';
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
    { id: 'spec', label: 'Convicted of an offence on the section 4 “specified offences” list?', def: 0, options: yesNo(), avance: true, decisif: true },
    { id: 's65', label: 'Permanently banned from driving (s 65 Land Transport Act order)?', def: 0, options: yesNo(), avance: true, decisif: true },
    { id: 'hosp', label: 'Held in hospital by the court instead of a sentence?', def: 0, options: yesNo(), avance: true, decisif: true },
  ],
  exemple: (v) => `Example: last conviction ${plural(v.years, 'year')} ago, a fine paid, no prison`,
  // nzCleanSlate : « you can say you have no convictions if you’re asked about your criminal record in New Zealand » (sauf
  // exceptions) ; nzOwn : demande de son relevé, en ligne ou sur formulaire papier.
  ensuite: { texte: 'See what your record shows: request it from the Ministry of Justice.', lien: ['How to request it →', '/en/how-can-i-get-a-police-clearance/'] },
  run: (v) => {
    const r = nzCleanSlate({ years: v.years, custodial: v.jail === 1, specified: v.spec === 1, paid: v.paid === 1, s65: v.s65 === 1, hospital: v.hosp === 1 });
    const rows: Array<[string, string]> = r.reasons.map((k) => ['Why not', WHY[k]] as [string, string]);
    if (!r.forever && r.left > 0) rows.push(['Hidden in', `${plural(r.left, 'year')}, if no new conviction`]);
    const ensuite = r.concealed
      ? { texte: 'Nothing to apply for. Asked about your record in New Zealand, you can say you have no convictions, except in the cases below.' }
      : { texte: 'See what your record shows: request it from the Ministry of Justice.', lien: ['How to request it →', '/en/how-can-i-get-a-police-clearance/'] as [string, string] };
    return { head: ['Rule', `${plural(P.nz.cleanSlate.years, 'year')} without a new conviction, every condition met`], reponse: r.concealed ? 'Hidden' : 'Visible', rows, verdict: true, ensuite,
      alert: 'Clean Slate does not apply outside New Zealand: for a visa abroad you may have to give your full record.',
      note: 'Some jobs (police, prisons, judges, national security) can still ask for the full record. Police vetting, which only an approved organisation can request, can also include other contact you have had with the police.',
      sources: `${src('nzCleanSlate')} · ${src('nzPoliceClear')}`, official: official('nzCleanSlate', 'Ministry of Justice: Clean Slate') };
  },
});
