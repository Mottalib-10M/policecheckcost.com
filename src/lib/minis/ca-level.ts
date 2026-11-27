/** Canada : quelle vérification demander selon le motif. */
import type { MiniSpec, Ensuite } from '../mini-types';
import { caFederalFee } from '../engine/index';
import { cad, src } from './_kit';
import { VISA } from './which-check';
// Étapes : rcmpVsc (« The hiring organization must make the request… provides consent »), rcmpFees (frais de qui prend les empreintes).
const EMPREINTES: Ensuite = { texte: 'Book your fingerprints with a police service or an RCMP-accredited company and ask its own fee first.', lien: ['Fee and what it shows →', '/en/canadian-criminal-record-check/'] };
const VSC: Ensuite = { texte: 'The organisation makes the request; you give consent, then go to your local police service.', lien: ['Vulnerable sector check →', '/en/vulnerable-sector-check/'] };
const ANS: Array<[string, string, string, Ensuite]> = [
  ['Criminal record check', 'your local police service', 'local fee only; fingerprints only if asked', { texte: 'Ask your local police service for its fee and how to apply.' }],
  ['Vulnerable sector check', 'requested by the hiring organisation, done by your local police service (in British Columbia, the Criminal Records Review Program)', 'local fee; plus the RCMP fee if fingerprints are needed', VSC],
  ['Vulnerable sector check (volunteer)', 'requested by the organisation, done by your local police service', 'local fee; no RCMP fee for unpaid volunteers', VSC],
  ['RCMP certified check (fingerprints)', 'a police service or an RCMP-accredited fingerprinting company', '', EMPREINTES],
  ['RCMP certified check (fingerprints)', 'a police service or an RCMP-accredited fingerprinting company', '', EMPREINTES],
];
export default (): MiniSpec => ({
  title: 'Which Canadian criminal record check do I need?',
  cta: 'Vulnerable sector check: cost and wait',
  inputs: [{ id: 'pur', label: 'What is it for?', def: 0, choisir: 'Choose the purpose', options: [{ value: '1', label: 'A job with adults only' }, { value: '2', label: 'A job with children or vulnerable people' }, { value: '3', label: 'Volunteering with children or vulnerable people' }, { value: '4', label: 'Immigration or citizenship in Canada' }, { value: '5', label: VISA }] }],
  ensuite: { texte: 'Choose the purpose to see where to apply.' },
  run: (v) => {
    if (!v.pur) return { head: ['The check you need', ''], rows: [], vide: true };
    const [name, where, cost, ensuite] = ANS[v.pur - 1];
    const fee = v.pur === 4 ? caFederalFee('immigration') : caFederalFee('travel');
    return { head: ['Cost', cost || (fee === 0 ? 'no RCMP fee; you pay only for the fingerprints' : `${cad(fee)} RCMP fee + the fingerprinting fee (set by whoever takes your prints)`)], reponse: name, verdict: true, ensuite,
      rows: [['Where', where]],
      note: 'Local police fees are set by each service and are not published nationally: check yours before you go.',
      sources: `${src('rcmpChecks')} · ${src('rcmpVsc')} · ${src('rcmpFees')}` };
  },
});
