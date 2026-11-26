/** Canada : quelle vérification demander selon le motif. */
import type { MiniSpec } from '../mini-types';
import { caFederalFee } from '../engine/index';
import { cad, src } from './_kit';
const ANS: Array<[string, string, string]> = [
  ['Criminal record check', 'your local police service', 'local fee only; fingerprints only if asked'],
  ['Vulnerable sector check', 'requested by the hiring organisation, done by your local police service (in British Columbia, the Criminal Records Review Program)', 'local fee; plus the RCMP fee if fingerprints are needed'],
  ['Vulnerable sector check (volunteer)', 'requested by the organisation, done by your local police service', 'local fee; no RCMP fee for unpaid volunteers'],
  ['RCMP certified check (fingerprints)', 'a police service or an RCMP-accredited fingerprinting company', ''],
  ['RCMP certified check (fingerprints)', 'a police service or an RCMP-accredited fingerprinting company', ''],
];
export default (): MiniSpec => ({
  title: 'Which Canadian criminal record check do I need?',
  cta: 'Vulnerable sector check: cost and wait',
  inputs: [{ id: 'pur', label: 'What is it for?', def: 0, choisir: 'Choose the purpose', options: [{ value: '1', label: 'A job with adults only' }, { value: '2', label: 'A job with children or vulnerable people' }, { value: '3', label: 'Volunteering with children or vulnerable people' }, { value: '4', label: 'Immigration or citizenship in Canada' }, { value: '5', label: 'A visa or job abroad' }] }],
  run: (v) => {
    if (!v.pur) return { head: ['The check you need', ''], rows: [], vide: true };
    const [name, where, cost] = ANS[v.pur - 1];
    const fee = v.pur === 4 ? caFederalFee('immigration') : caFederalFee('travel');
    return { head: ['The check you need', name], verdict: true,
      rows: [['Where', where], ['Cost', cost || (fee === 0 ? 'no RCMP fee; you pay only for the fingerprints' : `${cad(fee)} RCMP fee + the fingerprinting fee`)]],
      note: 'Local police fees are set by each service and are not published nationally: check yours before you go.',
      sources: `${src('rcmpChecks')} · ${src('rcmpVsc')} · ${src('rcmpFees')}` };
  },
});
