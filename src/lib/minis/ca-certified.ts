/** Canada : vérification certifiée par empreintes (GRC) : frais fédéraux et ce qu'elle montre selon le motif. */
import type { MiniSpec } from '../mini-types';
import { caFederalFee, type CaPurpose } from '../engine/index';
import { cad, src, official } from './_kit';
const PUR: CaPurpose[] = ['job', 'volunteer', 'immigration', 'citizenship', 'travel'];
const SHOWS: Record<CaPurpose, string> = {
  job: 'convictions and active discharges (discharges only if a conviction is also on file)',
  volunteer: 'convictions and active discharges (discharges only if a conviction is also on file)',
  immigration: 'convictions, outstanding charges, active discharges, non-conviction and immigration information',
  citizenship: 'the same as for permanent residence, plus youth records',
  travel: 'convictions only',
  vsc: '', personal: '',
};
export default (): MiniSpec => ({
  title: 'Fingerprint check: federal fee and what it shows',
  cta: 'How long the RCMP takes',
  inputs: [{ id: 'pur', label: 'What is the check for?', def: 0, choisir: 'Choose the purpose', options: [{ value: '1', label: 'A paid job' }, { value: '2', label: 'Unpaid volunteer work' }, { value: '3', label: 'Immigrating to Canada' }, { value: '4', label: 'Canadian citizenship' }, { value: '5', label: 'A visa, travel or work abroad' }] }],
  run: (v) => {
    if (!v.pur) return { head: ['Federal fee', ''], rows: [], vide: true };
    const p = PUR[v.pur - 1], fee = caFederalFee(p);
    return { head: ['RCMP federal fee', fee === 0 ? 'No fee' : cad(fee)],
      rows: [['It will show', SHOWS[p]], ['Plus', 'the fingerprinting fee of the police service or accredited company that takes your prints']],
      alert: p === 'volunteer' ? 'Bring a letter from the organisation saying you will not be paid or compensated for expenses.' : undefined,
      sources: `${src('rcmpFees')} · ${src('rcmpTypes')}`, official: official('rcmpFees') };
  },
});
