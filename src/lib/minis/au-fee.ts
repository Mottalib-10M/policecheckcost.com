/** Australie : coût et délai d'un national police check chez un fournisseur public. */
import type { MiniSpec } from '../mini-types';
import { AU_IDS, au, auFee, auDaysText } from '../engine/index';
import { yesNo, aud, src, official } from './_kit';
import { displayDate } from '../format';
export const auOpts = () => AU_IDS.map((id, i) => ({ value: String(i + 1), label: au(id).short }));
export default (): MiniSpec => ({
  title: 'National police check: fee and wait',
  cta: 'Compare every public provider',
  inputs: [
    { id: 'prov', label: 'Who will run the check?', def: 0, choisir: 'Choose the police service', options: auOpts(), remember: 'policecheckcost-fournisseur' },
    { id: 'vol', label: 'Is it for unpaid volunteer work?', def: 0, options: yesNo() },
    { id: 'fp', label: 'Have you been asked for fingerprints?', def: 0, options: yesNo(), showIf: (v) => !!v.prov && !!au(AU_IDS[v.prov - 1]).fingerprints },
  ],
  exemple: 'Example: a check for a paid job',
  run: (v) => {
    if (!v.prov) return { head: ['National police check', ''], rows: [], vide: true };
    const id = AU_IDS[v.prov - 1], p = au(id), f = auFee(id, v.vol === 1), fp = v.fp === 1 && p.fingerprints;
    const fee = fp ? p.fingerprints! : f.fee;
    const rows: Array<[string, string]> = [['Rate applied', fp ? 'name and fingerprint check' : f.volunteerRate ? 'volunteer rate' : v.vol === 1 ? 'standard (no volunteer rate published)' : 'standard']];
    rows.push(['Usual wait', fp && p.fpDays ? auDaysText(p.fpDays) : auDaysText(p.days, p.avg)]);
    if (f.volunteerRate && !fp && p.volNote) rows.push(['To get this rate', p.volNote]);
    if (p.updated) rows.push(['Fee page last updated', displayDate(p.updated, 'en-GB')]);
    return { head: [`${p.short} fee`, aud(fee)], rows,
      note: 'Public fee of the police service. Private websites set their own prices, which are not checked here.',
      sources: src(p.src as never), official: official(p.src as never) };
  },
});
