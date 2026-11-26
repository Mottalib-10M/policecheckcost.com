/** Canada : délai publié de la GRC pour une vérification certifiée (3 ou 120 jours ouvrables). */
import type { MiniSpec } from '../mini-types';
import { caRcmpDays, weeks } from '../engine/index';
import { yesNo, plural, src, official } from './_kit';
export default (): MiniSpec => ({
  title: 'When will my RCMP result arrive?',
  cta: 'Federal fee and what it shows',
  inputs: [
    { id: 'gone', label: 'Business days since your prints were sent electronically', def: 3, max: 400, unit: 'days' },
    { id: 'rec', label: 'Do you have a record, or a common name and date of birth?', def: 0, options: yesNo(), help: 'A possible match sends the file to manual processing.' },
  ],
  exemple: (v) => `Example: prints sent ${plural(v.gone, 'business day')} ago`,
  run: (v) => {
    const fast = caRcmpDays(false), slow = caRcmpDays(true), max = v.rec === 1 ? slow : fast;
    const left = Math.max(0, max - v.gone);
    return { head: ['Expected within', left === 0 ? (v.rec === 1 ? 'Overdue' : 'Now, or manual processing') : plural(left, 'business day')], verdict: true,
      rows: [['No match', `${plural(fast, 'business day')} or less`], ['Manual processing or possible match', `${plural(slow, 'business day')} (about ${weeks(slow)} weeks)`]],
      note: left === 0 && v.rec !== 1 ? `Past ${fast} days, the file has most likely gone to manual processing: allow up to ${slow} business days.` : 'Missing information or questions to your local police add time.',
      sources: src('rcmpFees'), official: official('rcmpFees') };
  },
});
