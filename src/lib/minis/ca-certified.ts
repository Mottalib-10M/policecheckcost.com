/** Canada : vérification certifiée par empreintes (GRC) : frais fédéraux et ce qu'elle montre selon le motif. */
import type { MiniSpec } from '../mini-types';
import { caFederalFee, caRcmpDays, type CaPurpose } from '../engine/index';
import { cad, plural, src } from './_kit';
import { P } from '../engine/params';
import { VISA } from './which-check';
const PUR: CaPurpose[] = ['job', 'volunteer', 'immigration', 'citizenship', 'travel'];
const SHOWS: Record<CaPurpose, string> = {
  job: 'convictions and active discharges (discharges only if a conviction is also on file)',
  volunteer: 'convictions and active discharges (discharges only if a conviction is also on file)',
  immigration: 'convictions, outstanding charges, active discharges, non-conviction and immigration information',
  citizenship: 'the same as for permanent residence, plus youth records',
  travel: 'convictions only',
  vsc: '', personal: '',
};
// rcmpFees : « Local fees are determined by the local police agency or the accredited fingerprinting agency taking your
// fingerprints… The fee charged by your local police is in addition to the federal fee » ; délais 3 / 120 jours ouvrables.
export default (): MiniSpec => ({
  title: 'Fingerprint check: federal fee and what it shows',
  cta: 'How long the RCMP takes',
  inputs: [{ id: 'pur', label: 'What is the check for?', def: 0, choisir: 'Choose the purpose', options: [{ value: '1', label: 'A paid job' }, { value: '2', label: 'Unpaid volunteer work' }, { value: '3', label: 'Immigrating to Canada' }, { value: '4', label: 'Canadian citizenship' }, { value: '5', label: VISA }] }],
  ensuite: { texte: 'Book your fingerprints with a police service or an RCMP-accredited company, ask its own fee first, and give this purpose on the form.', lien: ['Where to get fingerprinted (RCMP) →', P.sources.rcmpChecks.url] },
  run: (v) => {
    if (!v.pur) return { head: ['Federal fee', ''], rows: [], vide: true };
    const p = PUR[v.pur - 1], fee = caFederalFee(p);
    return { head: ['RCMP federal fee', fee === 0 ? 'No fee' : cad(fee)],
      rows: [['Plus', 'the fee of whoever takes your prints: each police service or company sets its own, and the RCMP does not publish it'], ['It will show', SHOWS[p]], ['Usual wait', `${plural(caRcmpDays(false), 'business day')} or less if your prints match no record; up to ${caRcmpDays(true)} if the RCMP must check your file by hand`]],
      alert: p === 'volunteer' ? 'Bring a letter from the organisation saying you will not be paid or compensated for expenses.' : undefined,
      sources: `${src('rcmpFees')} · ${src('rcmpTypes')}` };
  },
});
