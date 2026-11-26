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
      rows: r.map((x) => [au(x.id).short, `${aud(x.fee)} · ${auDaysText(au(x.id).days, au(x.id).avg)}`] as [string, string]),
      note: 'Who can apply: the AFP, anyone; Victoria Police, for work or volunteering in Victoria; Tasmania Police, residents of Tasmania or employees based there; WA Police, anyone with an Australian address. A volunteer rate needs an organisation registered with that police service.' };
  },
});
