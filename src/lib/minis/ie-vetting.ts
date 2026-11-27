/** Irlande : la condamnation apparaîtra-t-elle dans la vetting disclosure (NVB Act 2012, s. 14A) ? */
import type { MiniSpec } from '../mini-types';
import { ieVetting, type IeOffence } from '../engine/index';
import { P } from '../engine/params';
import { yesNo, yearsInput, plural, src, official } from './_kit';
const OFF: IeOffence[] = ['traffic', 'publicOrder', 'other', 'excluded'];
const WHY: Record<string, string> = {
  court: 'only District Court convictions can be filtered out',
  age: 'this filter covers offences committed at 18 or over; offences committed younger follow other rules',
  excluded: 'offences against the person such as assault, sexual offences, drugs (beyond a first possession), firearms, domestic violence, child cruelty and serious public order offences are always disclosed',
  time: 'less than 7 years since the conviction',
  sentence: 'the sentence is not yet fully served or paid',
  count: 'with more than one conviction, the filter does not apply (convictions for road traffic, other than dangerous driving, and minor public order excepted)',
};
export default (): MiniSpec => ({
  title: 'Will my conviction appear on my Garda vetting?',
  cta: 'Garda vetting, step by step',
  inputs: [
    { id: 'off', label: 'What was the offence?', def: 0, choisir: 'Choose the type', options: [{ value: '1', label: 'Road traffic (not dangerous driving)' }, { value: '2', label: 'Minor public order (drunk in public, threatening behaviour)' }, { value: '4', label: 'Assault, drugs, firearms, sexual or domestic violence' }, { value: '3', label: 'Another offence (dangerous driving, theft…)' }] },
    yearsInput('Years since the conviction'),
    { id: 'dc', label: 'Convicted in the District Court?', def: 1, options: yesNo() },
    { id: 'adult', label: 'Aged 18 or over at the time of the offence?', def: 1, options: yesNo() },
    { id: 'done', label: 'Sentence fully served or fine paid?', def: 1, options: yesNo() },
    { id: 'more', label: 'Any other conviction?', def: 0, options: yesNo() },
  ],
  exemple: (v) => `Example: one District Court conviction ${plural(v.years, 'year')} ago, as an adult`,
  ensuite: { texte: 'Complete the organisation’s vetting invitation form, then the e-vetting form it emails you.', lien: official('gardaVetting', 'Garda e-vetting') },
  run: (v) => {
    if (!v.off) return { head: ['Vetting disclosure', ''], rows: [], vide: true };
    const r = ieVetting({ districtCourt: v.dc === 1, adult: v.adult === 1, offence: OFF[v.off - 1], years: v.years, complied: v.done === 1, otherConvictions: v.more === 1 });
    const rows: Array<[string, string]> = r.reasons.map((k) => ['Why', WHY[k]] as [string, string]);
    if (r.reasons.length === 1 && r.reasons[0] === 'time') rows.push(['Filtered out in', plural(r.left, 'year')]);
    // Testeurs du 26/11 : le verdict ne disait pas pourquoi la condamnation est filtrée (conditions de ieVetting, s. 14A).
    if (!r.disclosed) rows.push(['Why', `one District Court conviction (or only minor road traffic or public order ones), as an adult, at least ${plural(P.ie.vetting.years, 'year')} ago, sentence completed: the law filters it out`], ['Still shown', 'any court case still pending against you (and “specified information”, explained in Details, only if the Bureau holds some)']);
    // gardaFaq : définition de « specified information » et avis préalable (« informed in writing… a summary… written submission »).
    const details = 'Specified information: a finding or allegation of harm passed to the Vetting Bureau by the Gardaí or a listed body, giving a genuine concern that a person may harm a child or vulnerable adult. If the Bureau intends to disclose any, it must first tell you in writing, give you a summary, and let you reply in writing; you can then appeal.';
    // gardaFaq : formulaire d'invitation remis par l'organisation, lien par e-mail ; copie de la divulgation remise au candidat ;
    // contestation écrite auprès de la Liaison Person.
    const ensuite = r.disclosed
      ? { texte: 'Complete the organisation’s vetting invitation form and e-vetting form. You get a copy of the disclosure; if it is wrong, write to the organisation’s Liaison Person.', lien: official('gardaVetting', 'Garda e-vetting') }
      : { texte: 'Complete the organisation’s vetting invitation form and e-vetting form as usual; you get a copy of the disclosure.', lien: official('gardaVetting', 'Garda e-vetting') };
    return { head: ['Rule', `${plural(P.ie.vetting.years, 'year')} after a District Court conviction`], reponse: r.disclosed ? 'Will appear' : 'Will not appear', rows, details, verdict: true, ensuite,
      note: 'Applies to vetting for work with children or vulnerable adults. You do not have to tell the employer or organisation about a conviction the filter covers.',
      sources: `${src('nvbAct')} · ${src('gardaFaq')}` };
  },
});
