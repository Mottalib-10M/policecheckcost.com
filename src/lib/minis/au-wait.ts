/** Australie : quand le résultat doit-il arriver, d'après le délai publié du fournisseur ? */
import type { MiniSpec } from '../mini-types';
import { AU_IDS, au, auDaysText } from '../engine/index';
import { auOpts } from './au-fee';
import { plural, src } from './_kit';
export default (): MiniSpec => ({
  title: 'Is my police check late?',
  cta: 'Fee and wait for one provider',
  inputs: [
    { id: 'prov', label: 'Who is running the check?', def: 0, choisir: 'Choose the police service', options: auOpts(), remember: 'policecheckcost-fournisseur' },
    { id: 'gone', label: 'Business days since you applied', def: 3, max: 200, unit: 'days' },
  ],
  exemple: (v) => `Example: applied ${plural(v.gone, 'business day')} ago`,
  run: (v) => {
    if (!v.prov) return { head: ['Your check', ''], rows: [], vide: true };
    const p = au(AU_IDS[v.prov - 1]), [lo, hi] = p.days;
    const max = hi ?? lo!;
    const late = v.gone > max;
    return { head: ['Your check', late ? (hi === null ? 'Past the minimum' : 'Overdue') : 'Within the usual wait'], verdict: true,
      rows: [['Published wait', auDaysText(p.days)], ['Days counted so far', plural(v.gone, 'business day')], late ? ['What to do', 'contact the police service with your application reference'] : ['Usual limit reached in', plural(Math.max(0, max - v.gone), 'business day')]],
      note: 'A check that finds a possible match is sent for manual review and takes longer. Public holidays are not counted.', sources: src(p.src as never) };
  },
});
