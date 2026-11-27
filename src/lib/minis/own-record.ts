/** Obtenir son propre relevé : démarches, coût et délai, par pays. */
import type { MiniSpec } from '../mini-types';
import { au, auDaysText, caFederalFee } from '../engine/index';
import { P } from '../engine/params';
import { paysInput, paysOf } from './_pays';
import { aud, cad, src, official } from './_kit';
// Étapes : afpNpc (« Anyone can apply for an NPC for their own use »), rcmpChecks (où se faire prendre les empreintes),
// nzOwn (demande en ligne ou formulaire papier) ; Irlande : page Garda non lue, seule la démarche déjà affichée.
export default (): MiniSpec => ({
  title: 'How do I get my own police clearance?',
  cta: 'Which police check you need',
  inputs: [paysInput('In which country?')],
  ensuite: { texte: 'Choose the country to see where to apply.' },
  run: (v) => {
    const p = paysOf(v);
    if (!p) return { head: ['Your clearance', ''], rows: [], vide: true };
    if (p === 'au') { const a = au('afp'); return { head: ['AFP national police check', aud(a.fee)], rows: [['Wait', auDaysText(a.days)]], ensuite: { texte: 'Apply online with the AFP, with your identity documents.', lien: official('afpNpc') }, sources: src('afpNpc') }; }
    if (p === 'ca') return { head: ['Certified check, personal use', `${cad(caFederalFee('personal'))} + prints`], rows: [['Plus', 'the fee of whoever takes your prints (each sets its own)'], ['Without prints', 'a name-based criminal record check from your local police service']], ensuite: { texte: 'Have your fingerprints taken by a police service or an RCMP-accredited company; ask its fee first.', lien: official('rcmpChecks') }, sources: `${src('rcmpFees')} · ${src('rcmpTypes')}` };
    if (p === 'ie') return { head: ['Ask', 'Your local Garda station'], rows: [['Note', 'Garda vetting is never done for individuals: only a registered organisation can request it'], ['Document, cost and wait', 'not verified here: we could not read the Garda page on certificates for individuals']], ensuite: { texte: 'Ask your local Garda station what it can issue for your purpose.' }, sources: src('gardaVetting') };
    const m = P.nz.moj;
    return { head: ['Your criminal record', m.fee === 0 ? 'Free' : String(m.fee)], rows: [['ID', 'NZ or Australian driver licence (both sides), a passport, or a firearms licence'], ['Wait', `up to ${m.workingDays} working days`]], ensuite: { texte: 'Request it online, or by paper form with a signed authority form.', lien: official('nzOwn') }, sources: src('nzOwn') };
  },
});
