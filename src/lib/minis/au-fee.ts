/** Australie : coût et délai d'un national police check chez un fournisseur public. */
import type { MiniSpec } from '../mini-types';
import { AU_IDS, au, auFee, auDaysText } from '../engine/index';
import { aud, src, official } from './_kit';
import { displayDate } from '../format';
export const auOpts = () => AU_IDS.map((id, i) => ({ value: String(i + 1), label: au(id).short }));
/** Motif, en boutons et sans valeur d'avance (testeurs du 26/11 : « No » d'office faisait lire A$91.50 au lieu de A$31.10).
 *  Même clé et mêmes valeurs dans au-compare : le choix suit le lecteur d'une page à l'autre. */
export const volInput = () => ({ id: 'vol', label: 'Is the check for a paid job or for volunteering?', def: 0, choisir: 'Choose paid job or volunteering', decisif: true, options: [{ value: '1', label: 'A paid job' }, { value: '2', label: 'Unpaid volunteer work' }], remember: 'policecheckcost-benevole' });
export const benevole = (v: Record<string, number>) => v.vol === 2;
export default (): MiniSpec => ({
  title: 'National police check: fee and wait',
  cta: 'Compare every public provider',
  inputs: [
    volInput(),
    // Aide tirée de vicApply : « apply… from the state or territory that you plan to work or volunteer in » ; « If you live overseas or
    // need temporary or permanent residency or citizenship, you must apply… via the Australian Federal Police ».
    { id: 'prov', label: 'Who will run the check?', help: 'Working or volunteering in Victoria, WA or Tasmania: that state’s police. Living overseas, or a visa, residency or citizenship: the AFP.', def: 0, choisir: 'Choose the police service', options: auOpts(), remember: 'policecheckcost-fournisseur' },
    { id: 'fp', label: 'Have you been asked for fingerprints?', def: 0, options: [{ value: '0', label: 'No' }, { value: '1', label: 'Yes' }], showIf: (v) => !!v.prov && !!au(AU_IDS[v.prov - 1]).fingerprints },
  ],
  ensuite: { texte: 'Apply on the police service’s own page.' },
  run: (v) => {
    if (!v.prov || !v.vol) return { head: ['National police check', ''], rows: [], vide: true };
    const id = AU_IDS[v.prov - 1], p = au(id), f = auFee(id, benevole(v)), fp = v.fp === 1 && p.fingerprints;
    const fee = fp ? p.fingerprints! : f.fee;
    const rows: Array<[string, string]> = [];
    if (f.volunteerRate && !fp && p.volNote) rows.push(['To get this rate', p.volNote]);
    rows.push(['Usual wait', fp && p.fpDays ? auDaysText(p.fpDays) : auDaysText(p.days, p.avg)]);
    const details: Array<[string, string]> = [['Rate applied', fp ? 'name and fingerprint check' : f.volunteerRate ? 'volunteer rate' : benevole(v) ? 'standard (no volunteer rate published)' : 'standard']];
    if (p.updated) details.push(['Fee page last updated', displayDate(p.updated, 'en-GB')]);
    const [libelle, url] = official(p.src as never);
    const ensuite = f.volunteerRate && !fp
      ? { texte: id === 'wa' ? 'Ask the organisation whether it is registered for the volunteer rate: if so, it lodges the application for you.' : 'Get the volunteer details from the organisation first, then apply.', lien: [libelle, url] as [string, string] }
      : { texte: 'Apply on the police service’s own page.', lien: [libelle, url] as [string, string] };
    return { head: [`${p.short} fee`, aud(fee)], rows, details, ensuite,
      note: 'Public fee of the police service. Private websites set their own prices, which are not checked here.',
      sources: src(p.src as never) };
  },
});
