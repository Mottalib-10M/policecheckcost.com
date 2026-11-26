/** Australie : condamnation fédérale « spent » (Crimes Act 1914, Part VIIC) ? */
import type { MiniSpec } from '../mini-types';
import { auSpent } from '../engine/index';
import { P } from '../engine/params';
import { yesNo, yearsInput, plural, src } from './_kit';
export default (): MiniSpec => ({
  title: 'Is my Commonwealth conviction spent?',
  cta: 'Cheapest public police check',
  inputs: [
    yearsInput('Years since the conviction'),
    { id: 'minor', label: 'Were you dealt with as a minor (under 18)?', def: 0, options: yesNo() },
    { id: 'prison', label: 'Prison sentence, in months (0 if none)', def: 0, max: 600, unit: 'months' },
  ],
  exemple: (v) => `Example: one conviction ${plural(v.years, 'year')} ago, a fine, no prison`,
  run: (v) => {
    const r = auSpent({ minor: v.minor === 1, years: v.years, prisonMonths: v.prison });
    const rows: Array<[string, string]> = [['Waiting period', `${plural(r.wait, 'year')} from the conviction`]];
    if (r.reason === 'prison') rows.push(['Why not', `a prison sentence over ${P.au.spent.maxPrisonMonths} months never becomes spent under this scheme`]);
    if (r.reason === 'wait') rows.push(['Spent in', plural(r.left!, 'year')]);
    return { head: ['Your conviction', r.spent ? 'Spent' : 'Not spent'], rows, verdict: true,
      alert: 'Covers Commonwealth offences. Each state has its own scheme for its own offences.',
      note: 'Spent convictions can still be disclosed for some purposes: law enforcement, courts, visa and citizenship decisions, work with children.',
      sources: src('crimesAct') };
  },
});
