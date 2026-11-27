/** Accueil : quelle vérification demander, à qui, combien et en combien de temps, selon le pays et le motif. */
import type { MiniSpec, Ensuite } from '../mini-types';
import { au, auDaysText, caFederalFee, caRcmpDays } from '../engine/index';
import { P } from '../engine/params';
import { paysInput, paysOf } from './_pays';
import { aud, cad, nzd, plural } from './_kit';
type Ans = { name: string; where: string; cost: string; wait: string; ensuite: Ensuite };
/** Motif commun aux outils du site : un seul libellé (testeurs du 26/11 : trois libellés pour le même motif). */
export const VISA = 'A visa, travel or work abroad';
// Étapes suivantes tirées des pages lues : vicApply (« apply… from the state or territory that you plan to work or volunteer in » ;
// « If you live overseas or need… residency or citizenship… via the Australian Federal Police »), rcmpFees (frais locaux fixés par
// qui prend les empreintes), rcmpVsc (« The hiring organization must make the request »), gardaFaq (formulaire d'invitation), nzOwn.
function answer(pays: string, pur: number): Ans {
  const afp = au('afp');
  if (pays === 'au') return { name: 'National police check', where: pur === 3 ? 'the police of the state where you volunteer (Victoria, WA and Tasmania publish a volunteer rate), or the AFP' : pur === 4 ? 'the Australian Federal Police (AFP)' : 'the police of the state where you will work, or the AFP', cost: `${aud(afp.fee)} at the AFP (${aud(afp.fingerprints!)} with fingerprints)`, wait: `AFP: ${auDaysText(afp.days)}`,
    ensuite: pur === 4 ? { texte: 'Apply to the AFP: Victoria Police sends anyone who lives overseas or needs residency or citizenship there.', lien: ['AFP check: fee and wait →', '/en/national-police-clearance/'] }
      : pur === 3 ? { texte: 'Ask the organisation for its volunteer details first (Victoria: a Community Volunteer Fee number), then apply to the police of that state.', lien: ['Fee and wait by police service →', '/en/national-police-check/'] }
      : { texte: 'Apply to the police of the state where you will work, or to the AFP.', lien: ['Fee and wait by police service →', '/en/national-police-check/'] } };
  if (pays === 'ca') {
    if (pur === 2 || pur === 3) return { name: pur === 3 ? 'Criminal record check, or vulnerable sector check' : 'Vulnerable sector check', where: pur === 3 ? 'your local police service; a vulnerable sector check only if the organisation requests it (position of trust over children or vulnerable people)' : 'your local police service, at the request of the organisation', cost: `local fee${pur === 3 ? '' : `, plus ${cad(caFederalFee('vsc'))} RCMP fee if fingerprints are needed`}`, wait: 'set locally; with fingerprints and manual processing up to ' + plural(caRcmpDays(true), 'business day'),
      ensuite: { texte: 'The organisation decides and makes the request; you give your consent, then go to your local police service.', lien: ['Vulnerable sector check →', '/en/vulnerable-sector-check/'] } };
    if (pur === 4) return { name: 'RCMP certified check (fingerprints)', where: 'a police service or an RCMP-accredited fingerprinting company', cost: `${cad(caFederalFee('travel'))} RCMP fee + the fee of whoever takes your prints (each sets its own; not published by the RCMP)`, wait: `${plural(caRcmpDays(false), 'business day')} or less if your prints match no record; up to ${caRcmpDays(true)} if the RCMP must check your file by hand`,
      ensuite: { texte: 'Book your fingerprints with a police service or an accredited company, ask its price first, and choose “visa / foreign travel” as the purpose. Apply early.', lien: ['Fee and what it shows →', '/en/canadian-criminal-record-check/'] } };
    return { name: 'Criminal record check', where: 'your local police service', cost: 'local fee, set by each service', wait: 'set by your local police service',
      ensuite: { texte: 'Ask your local police service for its fee and how to apply.', lien: ['Which Canadian check →', '/en/criminal-record-check/'] } };
  }
  if (pays === 'ie') {
    if (pur === 2 || pur === 3) return { name: 'Garda vetting', where: 'the registered organisation sends you an e-vetting invitation', cost: 'no fee named by the Vetting Bureau', wait: 'no official figure published',
      ensuite: { texte: 'Ask the organisation for its vetting invitation form; fill it in and show your ID. It then emails you the link to the e-vetting form.', lien: ['Garda vetting, step by step →', '/en/garda-vetting/'] } };
    return { name: 'Not Garda vetting', where: 'Garda vetting is only done for registered organisations, never for individuals. Ask your local Garda station what it can issue for you', cost: 'not verified here', wait: 'not verified here',
      ensuite: { texte: 'Ask your local Garda station what it can issue for your purpose.' } };
  }
  const m = P.nz.moj;
  return { name: 'Your criminal record (Ministry of Justice)', where: 'online or on a paper form, with ID', cost: m.fee === 0 ? 'free' : nzd(m.fee), wait: `up to ${m.workingDays} working days, ${Math.round(m.oneWeekShare * 100)}% in under a week`,
    ensuite: { texte: 'Request your record from the Ministry of Justice, online or with the paper form.', lien: ['How to request it →', '/en/how-can-i-get-a-police-clearance/'] } };
}
export default (): MiniSpec => ({
  title: 'Which police check do I need?',
  cta: 'Every check, country by country',
  inputs: [
    paysInput('Where is the check from?'),
    { id: 'pur', label: 'What is it for?', def: 0, choisir: 'Choose the purpose', options: [{ value: '1', label: 'A paid job' }, { value: '2', label: 'Work with children or vulnerable people' }, { value: '3', label: 'Volunteering' }, { value: '4', label: VISA }, { value: '5', label: 'Just for myself' }] },
  ],
  ensuite: { texte: 'Choose the country and the purpose to see where to apply.' },
  run: (v) => {
    const pays = paysOf(v);
    if (!pays || !v.pur) return { head: ['The check you need', ''], rows: [], vide: true };
    const a = answer(pays, v.pur);
    return { head: ['Official cost', a.cost], reponse: a.name, rows: [['Who does it', a.where], ['Usual wait', a.wait]], verdict: true, ensuite: a.ensuite,
      note: 'The organisation asking for the check has the last word on which one it accepts.' };
  },
});
