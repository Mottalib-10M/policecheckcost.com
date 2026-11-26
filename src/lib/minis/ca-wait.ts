/** Canada : délai publié de la GRC pour une vérification certifiée (3 ou 120 jours ouvrables). */
import type { MiniSpec } from '../mini-types';
import { caRcmpDays, weeks } from '../engine/index';
import { yesNo, plural, src, official } from './_kit';
export default (): MiniSpec => ({
  title: 'When will my RCMP result arrive?',
  cta: 'Federal fee and what it shows',
  inputs: [
    { id: 'gone', label: 'Business days since your prints were sent electronically', def: 3, max: 400, unit: 'days' },
    { id: 'rec', label: 'Could your prints match a criminal record?', def: 0, options: yesNo(), help: 'A possible match to a record sends the file to manual processing.' },
  ],
  exemple: (v) => `Example: prints sent ${plural(v.gone, 'business day')} ago`,
  run: (v) => {
    const fast = caRcmpDays(false), slow = caRcmpDays(true), max = v.rec === 1 ? slow : fast;
    const left = Math.max(0, max - v.gone);
    return { head: ['Expected within', left === 0 ? (v.rec === 1 ? 'Overdue' : 'Now, or manual processing') : plural(left, 'business day')], verdict: true,
      rows: [['No match', `${plural(fast, 'business day')} or less`], ['Manual processing or possible match', `${plural(slow, 'business day')} (about ${weeks(slow)} weeks)`]],
      note: left === 0 && v.rec === 1 ? 'The RCMP asks you to contact its fingerprint service (CCRTIS) only when the published time has passed. Results come by post: allow for delivery.' : left === 0 ? `Past ${fast} days, the file has probably gone to manual processing: the published time is then ${slow} business days. Results come by post: allow for delivery.` : 'Results are mailed: allow extra time for delivery. Missing information or questions to your local police add time.',
      sources: src('rcmpFees'), official: official('rcmpFees') };
  },
});
