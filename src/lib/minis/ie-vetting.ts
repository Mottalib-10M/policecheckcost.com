/** Irlande : la condamnation apparaîtra-t-elle dans la vetting disclosure (NVB Act 2012, s. 14A) ? */
import type { MiniSpec } from '../mini-types';
import { ieVetting, type IeOffence } from '../engine/index';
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
  run: (v) => {
    if (!v.off) return { head: ['Vetting disclosure', ''], rows: [], vide: true };
    const r = ieVetting({ districtCourt: v.dc === 1, adult: v.adult === 1, offence: OFF[v.off - 1], years: v.years, complied: v.done === 1, otherConvictions: v.more === 1 });
    const rows: Array<[string, string]> = r.reasons.map((k) => ['Why', WHY[k]] as [string, string]);
    if (r.reasons.length === 1 && r.reasons[0] === 'time') rows.push(['Filtered out in', plural(r.left, 'year')]);
    if (!r.disclosed) rows.push(['Still disclosed', 'pending prosecutions, and any “specified information” the Bureau holds']);
    return { head: ['On your vetting disclosure', r.disclosed ? 'Will appear' : 'Will not appear'], rows, verdict: true,
      note: 'Applies to vetting for work with children or vulnerable adults. You do not have to tell the employer about a conviction the filter covers.',
      sources: `${src('nvbAct')} · ${src('gardaFaq')}`, official: official('gardaVetting', 'Garda e-vetting') };
  },
});
