/** Canada : délai publié de la GRC pour une vérification certifiée (3 ou 120 jours ouvrables). */
import type { MiniSpec } from '../mini-types';
import { caRcmpDays, weeks } from '../engine/index';
import { yesNo, plural, src, official } from './_kit';
// rcmpFees : « Contact CCRTIS only if processing times are longer than indicated » ; « The results are mailed… extra time should be
// allowed for delivery by Canada Post ».
export default (): MiniSpec => ({
  title: 'When will my RCMP result arrive?',
  cta: 'Federal fee and what it shows',
  inputs: [
    { id: 'gone', label: 'Business days since your prints were sent electronically', def: 3, max: 400, unit: 'days' },
    { id: 'rec', label: 'Could your prints match a criminal record?', def: 0, options: yesNo(), help: 'If they might, the RCMP checks your file by hand, which takes longer.' },
  ],
  exemple: (v) => `Example: prints sent ${plural(v.gone, 'business day')} ago`,
  ensuite: { texte: 'Nothing to do yet: results come by post, so allow time for delivery.' },
  run: (v) => {
    const fast = caRcmpDays(false), slow = caRcmpDays(true), max = v.rec === 1 ? slow : fast;
    const left = Math.max(0, max - v.gone);
    const past = v.gone > max;
    const reponse = left > 0 ? `Within ${plural(left, 'business day')}` : !past ? 'Due about now' : v.rec === 1 ? 'Past the published time' : 'Probably being checked by hand';
    const ensuite = past && v.rec === 1 ? { texte: 'Contact the RCMP fingerprint service (CCRTIS): the RCMP asks you to do so only once the published time has passed.', lien: official('rcmpFees') }
      : past ? { texte: `Wait: a file checked by hand can take up to ${plural(slow, 'business day')}. Contact the RCMP (CCRTIS) only after that.` }
      : left > 0 ? { texte: `Nothing to do yet: look again in ${plural(left, 'business day')}. Results come by post.` }
      : { texte: 'Nothing to do yet: results come by post, so allow time for delivery.' };
    return { head: ['Published time for your case', v.rec === 1 ? `up to ${plural(slow, 'business day')}` : `${plural(fast, 'business day')} or less`], reponse, verdict: true, ensuite,
      rows: [['If your prints match no record', `${plural(fast, 'business day')} or less`], ['If the RCMP must check your file by hand', `up to ${plural(slow, 'business day')} (about ${weeks(slow)} weeks)`]],
      note: 'Missing information or questions to your local police add time.',
      sources: src('rcmpFees') };
  },
});
