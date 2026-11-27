/** Canada : quand peut-on demander une record suspension (Criminal Records Act, s. 4) ? */
import type { MiniSpec } from '../mini-types';
import { caSuspension, type Era } from '../engine/index';
import { P } from '../engine/params';
import { yesNo, cad, plural, src, official } from './_kit';
const ERAS: Era[] = ['post2012', 'mid', 'pre2010'];
// Étapes tirées de pbcApply (étape 1 : formulaire ; étape 2 : empreintes « applying for a record suspension » ; étape 3 : cours)
// et pbcEligible (exceptions de l'annexe 1).
export default (): MiniSpec => ({
  title: 'When can I apply for a record suspension (pardon)?',
  cta: 'Which Canadian check shows what',
  inputs: [
    { id: 'era', label: 'When did you commit your first offence?', help: 'The date of the offence, not the date of the sentence.', def: 0, choisir: 'Choose the date', options: [{ value: '1', label: 'On or after 13 March 2012' }, { value: '2', label: '29 June 2010 to 12 March 2012' }, { value: '3', label: 'Before 29 June 2010' }] },
    { id: 'ind', label: 'How was it prosecuted?', help: 'The court can tell you. If it cannot, the longer wait applies.', def: 0, choisir: 'Choose', options: [{ value: '1', label: 'Summary conviction (the less serious way)' }, { value: '2', label: 'Indictment (the more serious way), or not sure' }] },
    { id: 'years', label: 'Years since you finished every sentence (fine, probation, prison)', def: P.exemple.valeurs.years, max: 80, unit: 'years', remember: 'policecheckcost-annees' },
    { id: 'sch1', label: 'Convicted of an offence listed in Schedule 1 of the Criminal Records Act?', def: 0, options: yesNo(), avance: true, decisif: true },
    { id: 'many', label: 'More than three indictable offences, each with 2 years’ prison or more?', def: 0, options: yesNo(), avance: true, decisif: true },
  ],
  exemple: (v) => `Example: sentence finished ${plural(v.years, 'year')} ago`,
  ensuite: { texte: 'Follow the Parole Board’s step-by-step application.', lien: official('pbcApply') },
  run: (v) => {
    if (!v.era || !v.ind) return { head: ['Record suspension', ''], rows: [], vide: true };
    const era = ERAS[v.era - 1], r = caSuspension({ era, indictable: v.ind === 2, yearsSinceSentence: v.years, schedule1: v.sch1 === 1, manyIndictable: v.many === 1 });
    const range = P.ca.suspension.waits.midRange;
    const reponse = r.barred ? (v.many === 1 ? 'Not available' : 'Only by exception') : r.wait === null ? `A wait of ${range[0]} to ${range[1]} years` : r.canApply ? 'You can apply now' : `You can apply in ${plural(r.left!, 'year')}`;
    const rows: Array<[string, string]> = [];
    if (r.wait !== null) rows.push(['Waiting period', plural(r.wait, 'year')]);
    rows.push(['Also budget for', 'fingerprints, a copy of your record, court documents and a local police check']);
    const ensuite = r.barred ? { texte: 'Read the Parole Board’s eligibility page before you spend anything.', lien: official('pbcEligible') }
      : r.canApply || r.wait === null ? { texte: 'Fill in the application form, then have your fingerprints taken, saying they are for a record suspension.', lien: official('pbcApply') }
      : { texte: 'Nothing to send yet: note the date, and keep proof that every fine and surcharge was paid.', lien: official('pbcApply') };
    return { head: ['Application fee', cad(r.fee)], reponse, rows, verdict: true, ensuite,
      alert: r.barred ? 'Offences after 12 March 2012: a Schedule 1 offence (unless its exception criteria are met) or more than three indictable offences with 2 years’ prison each rule a suspension out.' : r.wait === null ? 'For a first offence in this period, the wait depends on the offence (10 years for a serious personal injury offence): the Parole Board confirms it.' : undefined,
      note: 'The wait starts only when every part of every sentence is over, fines and probation included. Convicted only of simple possession of cannabis? Special rules apply: see the Parole Board page.',
      sources: `${src('pbcEligible')} · ${src('cra')} · ${src('pbcApply')}` };
  },
});
