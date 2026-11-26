/** Australie : tous les fournisseurs publics lus, du moins cher au plus cher. */
import type { MiniSpec } from '../mini-types';
import { auRank, au, auDaysText } from '../engine/index';
import { yesNo, aud } from './_kit';
export default (): MiniSpec => ({
  title: 'Cheapest public police check for you',
  cta: 'Fee and wait for one provider',
  inputs: [{ id: 'vol', label: 'Is it for unpaid volunteer work?', def: 0, options: yesNo() }],
  exemple: 'Example: a check for a paid job',
  run: (v) => {
    const r = auRank(v.vol === 1), best = r[0];
    return { head: [`Cheapest: ${au(best.id).short}`, aud(best.fee)],
      rows: r.map((x) => [au(x.id).short, `${aud(x.fee)} · ${auDaysText(au(x.id).days)}`] as [string, string]),
      note: 'The AFP takes applications from every state. Before paying a state police service, check on its page that it accepts your application.' };
  },
});
