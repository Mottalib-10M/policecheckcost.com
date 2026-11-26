/** Obtenir son propre relevé : démarches, coût et délai, par pays. */
import type { MiniSpec } from '../mini-types';
import { au, auDaysText, caFederalFee } from '../engine/index';
import { P } from '../engine/params';
import { paysInput, paysOf } from './_pays';
import { aud, cad, src, official } from './_kit';
export default (): MiniSpec => ({
  title: 'How do I get my own police clearance?',
  cta: 'Which police check you need',
  inputs: [paysInput('In which country?')],
  run: (v) => {
    const p = paysOf(v);
    if (!p) return { head: ['Your clearance', ''], rows: [], vide: true };
    if (p === 'au') { const a = au('afp'); return { head: ['AFP national police check', aud(a.fee)], rows: [['Apply', 'online with the AFP, with your identity documents'], ['Wait', auDaysText(a.days)]], sources: src('afpNpc'), official: official('afpNpc') }; }
    if (p === 'ca') return { head: ['Certified check, personal use', `${cad(caFederalFee('personal'))} + prints`], rows: [['Apply', 'have your fingerprints taken by a police service or an accredited company'], ['Without prints', 'a name-based criminal record check from your local police service']], sources: `${src('rcmpFees')} · ${src('rcmpTypes')}`, official: official('rcmpChecks') };
    if (p === 'ie') return { head: ['Ask', 'Your local Garda station'], rows: [['Note', 'Garda vetting is never done for individuals: only a registered organisation can request it'], ['Document, cost and wait', 'not verified here: we could not read the Garda page on certificates for individuals']], sources: src('gardaVetting') };
    const m = P.nz.moj;
    return { head: ['Your criminal record', m.fee === 0 ? 'Free' : String(m.fee)], rows: [['Apply', 'online, or by paper form with a signed authority form'], ['ID', 'NZ or Australian driver licence (both sides), a passport, or a firearms licence'], ['Wait', `up to ${m.workingDays} working days`]], sources: src('nzOwn'), official: official('nzOwn') };
  },
});
