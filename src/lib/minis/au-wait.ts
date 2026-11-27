/** Australie : où en est-on par rapport au délai publié du fournisseur, et quand peut-on le relancer ? */
import type { MiniSpec } from '../mini-types';
import { AU_IDS, au, auDaysText } from '../engine/index';
import { auOpts } from './au-fee';
import { plural, src } from './_kit';
export default (): MiniSpec => ({
  title: 'Is my police check late?',
  cta: 'Fee and wait for one provider',
  inputs: [
    { id: 'prov', label: 'Who is running the check?', def: 0, choisir: 'Choose the police service', options: auOpts(), remember: 'policecheckcost-fournisseur' },
    { id: 'gone', label: 'Business days since you applied', def: 3, max: 200, unit: 'days', help: 'Count Monday to Friday only.' },
  ],
  exemple: (v) => `Example: applied ${plural(v.gone, 'business day')} ago`,
  ensuite: { texte: 'Keep your application reference; do not apply a second time.' },
  run: (v) => {
    if (!v.prov) return { head: ['Your check', ''], rows: [], vide: true };
    const p = au(AU_IDS[v.prov - 1]), [lo, hi] = p.days;
    const max = hi ?? lo!;
    const past = v.gone > max;
    // Jamais « en retard » sur la seule foi d'un délai « habituel » : on dit ce que le service publie, et quand il accepte d'être relancé.
    const reponse = !past ? 'Within the usual wait' : p.avg ? 'Longer than average' : hi === null ? 'Past the minimum' : 'Past the usual wait';
    const who = p.contact ?? p.short;
    // L'étape suivante EST la ligne « que faire » de l'ancien tableau (seuil de relance publié par le service).
    const texte = p.contactDays && v.gone < p.contactDays
      ? `${p.short} asks you to wait ${p.contactDays} business days before contacting it: ${plural(p.contactDays - v.gone, 'business day')} to go.`
      : past || p.contactDays ? `Contact ${who} with your application reference; do not apply a second time.`
      : `Wait: the ${hi === null ? 'minimum' : 'usual'} wait ends in ${plural(max - v.gone, 'business day')}.`;
    return { head: ['Published wait', auDaysText(p.days, p.avg)], reponse, verdict: true, ensuite: { texte },
      rows: [['Days counted so far', plural(v.gone, 'business day')]],
      note: 'A check that needs information from another state, or a closer look at your identity, takes longer.', sources: src(p.src as never) };
  },
});
