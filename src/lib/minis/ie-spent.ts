/** Irlande : la condamnation est-elle « spent » pour un emploi ordinaire (Spent Convictions Act 2016, s. 5) ? */
import type { MiniSpec } from '../mini-types';
import { ieSpent } from '../engine/index';
import { P } from '../engine/params';
import { yesNo, yearsInput, plural, src } from './_kit';
const WHY: Record<string, string> = {
  age: 'section 5 covers offences committed at 18 or over; offences committed younger follow other rules',
  sentence: 'a sentence from a court other than the District Court never becomes spent when it is over 12 months in prison, for a Central Criminal Court offence or for a sexual offence',
  complied: 'the sentence is not yet fully served or paid',
  count: 'only one conviction can become spent (District Court convictions for road traffic, other than dangerous driving, and minor public order excepted)',
  time: 'less than 7 years since the conviction',
};
export default (): MiniSpec => ({
  title: 'Is my Irish conviction spent for an ordinary job?',
  cta: 'Garda vetting, step by step',
  inputs: [
    yearsInput('Years since the conviction'),
    { id: 'dc', label: 'Convicted in the District Court?', def: 1, options: yesNo() },
    { id: 'prison', label: 'Prison sentence, in months (0 if none)', def: 0, max: 600, unit: 'months', help: `Enter 0 for a sentence of ${P.ie.spent.suspendedMaxYears} years or less that was fully suspended and never revoked.` },
    { id: 'minor', label: 'Road traffic (not dangerous driving) or minor public order offence?', def: 0, options: yesNo() },
    { id: 'more', label: 'Any other conviction?', def: 0, options: yesNo() },
    { id: 'excl', label: 'A sexual offence, or an offence only the Central Criminal Court can try?', def: 0, options: yesNo(), avance: true },
    { id: 'adult', label: 'Aged 18 or over at the offence?', def: 1, options: yesNo(), avance: true },
    { id: 'done', label: 'Sentence fully served or fine paid?', def: 1, options: yesNo(), avance: true },
  ],
  exemple: (v) => `Example: one District Court conviction ${plural(v.years, 'year')} ago, a fine`,
  run: (v) => {
    const r = ieSpent({ adult: v.adult === 1, years: v.years, districtCourt: v.dc === 1, prisonMonths: v.prison, excluded: v.excl === 1, complied: v.done === 1, otherConvictions: v.more === 1, minorOffence: v.minor === 1 });
    const rows: Array<[string, string]> = r.reasons.map((k) => ['Why not', WHY[k]] as [string, string]);
    if (r.reasons.length === 1 && r.reasons[0] === 'time') rows.push(['Spent in', plural(r.left, 'year')]);
    rows.push(['Rule', `${plural(P.ie.spent.years, 'year')} after the conviction, adults only`]);
    return { head: ['Your conviction', r.spent ? 'Spent' : 'Not spent'], rows, verdict: true,
      alert: v.excl === 1 && v.dc === 1 ? 'The Act excludes sexual offences only for sentences from courts other than the District Court. Get legal advice before relying on this result.' : undefined,
      note: 'A spent conviction need not be declared to most employers, but Garda vetting for relevant work follows its own filter.',
      sources: src('ieSpentAct') };
  },
});
