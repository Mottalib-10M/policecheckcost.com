/** Australie : tous les fournisseurs publics lus, du moins cher au plus cher. */
import type { MiniSpec } from '../mini-types';
import { auRank, au, auDaysText } from '../engine/index';
import { aud } from './_kit';
import { volInput, benevole } from './au-fee';
export default (): MiniSpec => ({
  title: 'Cheapest public police check for you',
  cta: 'Fee and wait for one provider',
  inputs: [volInput()],
  // vicApply, tasNpc, waApply : qui peut demander où (note ci-dessous) ; le lien mène à l'outil qui donne la page officielle.
  ensuite: { texte: 'Check that you may use the cheapest service (who can apply, below), then apply on its own page.', lien: ['Fee, wait and official page →', '/en/national-police-check/'] },
  run: (v) => {
    if (!v.vol) return { head: ['Cheapest', ''], rows: [], vide: true };
    const r = auRank(benevole(v)), best = r[0];
    return { head: [`Cheapest: ${au(best.id).short}`, aud(best.fee)],
      rows: r.map((x) => [au(x.id).short, `${aud(x.fee)} · ${auDaysText(au(x.id).days, au(x.id).avg)}`] as [string, string]),
      note: 'Who can apply: the AFP, anyone; Victoria Police, for work or volunteering in Victoria; Tasmania Police, residents of Tasmania or employees based there; WA Police, anyone with an Australian address. A volunteer rate needs an organisation registered with that police service.' };
  },
});
