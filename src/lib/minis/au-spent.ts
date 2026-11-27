/** Australie : condamnation fédérale « spent » (Crimes Act 1914, Part VIIC) ? */
import type { MiniSpec } from '../mini-types';
import { auSpent } from '../engine/index';
import { P } from '../engine/params';
import { yesNo, yearsInput, plural, src } from './_kit';
// Étapes tirées d'afpNpc : « You will need to state the purpose… Different purposes might lead to different results » ;
// « We cannot tell you in advance what may or may not be on your NPC… check with the criminal records section of the relevant
// state or territory police service ».
export default (): MiniSpec => ({
  title: 'Is my Commonwealth conviction spent?',
  cta: 'Cheapest public police check',
  inputs: [
    yearsInput('Years since the conviction'),
    { id: 'minor', label: 'Were you dealt with as a minor (under 18)?', def: 0, options: yesNo() },
    { id: 'prison', label: 'Prison sentence, in months (0 if none)', def: 0, max: 600, unit: 'months' },
  ],
  exemple: (v) => `Example: one conviction ${plural(v.years, 'year')} ago, a fine, no prison`,
  ensuite: { texte: 'State the exact purpose of your check on the application: the purpose changes what is released.' },
  run: (v) => {
    const r = auSpent({ minor: v.minor === 1, years: v.years, prisonMonths: v.prison });
    const rows: Array<[string, string]> = [];
    if (r.reason === 'prison') rows.push(['Why not', `a prison sentence over ${P.au.spent.maxPrisonMonths} months never becomes spent under this scheme`]);
    if (r.reason === 'wait') rows.push(['Spent in', plural(r.left!, 'year')]);
    return { head: ['Waiting period', `${plural(r.wait, 'year')} from the conviction`], reponse: r.spent ? 'Spent' : 'Not spent', rows, verdict: true,
      ensuite: r.spent ? { texte: 'State the exact purpose of your check on the application: spent convictions are still released for some purposes (below).' }
        : { texte: 'Before you apply, ask the criminal records section of the relevant state or territory police what may appear: the AFP cannot tell you in advance.' },
      alert: 'Covers Commonwealth offences. Each state has its own scheme for its own offences.',
      note: 'Spent convictions can still be disclosed for some purposes: law enforcement, courts, visa and citizenship decisions, work with children.',
      sources: src('crimesAct') };
  },
});
