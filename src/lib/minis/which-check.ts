/** Accueil : quelle vérification demander, à qui, combien et en combien de temps, selon le pays et le motif. */
import type { MiniSpec } from '../mini-types';
import { au, auDaysText, caFederalFee, caRcmpDays } from '../engine/index';
import { P } from '../engine/params';
import { paysInput, paysOf } from './_pays';
import { aud, cad, nzd, plural } from './_kit';
type Ans = { name: string; where: string; cost: string; wait: string };
function answer(pays: string, pur: number): Ans {
  const afp = au('afp');
  if (pays === 'au') return { name: 'National police check', where: pur === 3 ? 'the AFP, or your state police (Victoria, WA and Tasmania publish a volunteer rate)' : pur === 4 ? 'the Australian Federal Police' : 'the Australian Federal Police or your state police', cost: `${aud(afp.fee)} at the AFP (${aud(afp.fingerprints!)} with fingerprints)`, wait: `AFP: ${auDaysText(afp.days)}` };
  if (pays === 'ca') {
    if (pur === 2 || pur === 3) return { name: pur === 3 ? 'Criminal record check, or vulnerable sector check' : 'Vulnerable sector check', where: pur === 3 ? 'your local police service; a vulnerable sector check only if the organisation requests it (position of trust over children or vulnerable people)' : 'your local police service, at the request of the organisation', cost: `local fee${pur === 3 ? '' : `, plus ${cad(caFederalFee('vsc'))} RCMP fee if fingerprints are needed`}`, wait: 'set locally; with fingerprints and manual processing up to ' + plural(caRcmpDays(true), 'business day') };
    if (pur === 4) return { name: 'RCMP certified check (fingerprints)', where: 'a police service or an RCMP-accredited fingerprinting company', cost: `${cad(caFederalFee('travel'))} RCMP fee + fingerprinting fee`, wait: `${plural(caRcmpDays(false), 'business day')} without a match, up to ${caRcmpDays(true)} otherwise` };
    return { name: 'Criminal record check', where: 'your local police service', cost: 'local fee, set by each service', wait: 'set by your local police service' };
  }
  if (pays === 'ie') {
    if (pur === 2 || pur === 3) return { name: 'Garda vetting', where: 'the registered organisation sends you an e-vetting invitation', cost: 'no fee named by the Vetting Bureau', wait: 'no official figure published' };
    return { name: 'Not Garda vetting', where: 'Garda vetting is only done for registered organisations, never for individuals. Ask your local Garda station what it can issue for you', cost: 'not verified here', wait: 'not verified here' };
  }
  const m = P.nz.moj;
  return { name: 'Your criminal record (Ministry of Justice)', where: 'online or on a paper form, with ID', cost: m.fee === 0 ? 'free' : nzd(m.fee), wait: `up to ${m.workingDays} working days, ${Math.round(m.oneWeekShare * 100)}% in under a week` };
}
export default (): MiniSpec => ({
  title: 'Which police check do I need?',
  cta: 'Every check, country by country',
  inputs: [
    paysInput('Where is the check from?'),
    { id: 'pur', label: 'What is it for?', def: 0, choisir: 'Choose the purpose', options: [{ value: '1', label: 'A paid job' }, { value: '2', label: 'Work with children or vulnerable people' }, { value: '3', label: 'Volunteering' }, { value: '4', label: 'A visa or moving abroad' }, { value: '5', label: 'Just for myself' }] },
  ],
  run: (v) => {
    const pays = paysOf(v);
    if (!pays || !v.pur) return { head: ['The check you need', ''], rows: [], vide: true };
    const a = answer(pays, v.pur);
    return { head: ['The check you need', a.name], rows: [['Who does it', a.where], ['Official cost', a.cost], ['Usual wait', a.wait]], verdict: true,
      note: 'The organisation asking for the check has the last word on which one it accepts.' };
  },
});
