/** Certificat pour l'étranger : ce qu'il montre et quoi demander, par pays d'origine du certificat. */
import type { MiniSpec } from '../mini-types';
import { au, auDaysText, caFederalFee } from '../engine/index';
import { P } from '../engine/params';
import { paysInput, paysOf } from './_pays';
import { aud, cad, src } from './_kit';
export default (): MiniSpec => ({
  title: 'Police certificate for a visa abroad',
  cta: 'Which police check you need',
  inputs: [paysInput('Which country’s certificate do you need?')],
  run: (v) => {
    const p = paysOf(v);
    if (!p) return { head: ['Ask for', ''], rows: [], vide: true };
    if (p === 'au') { const a = au('afp'); return { head: ['Ask for', 'AFP national police check'], rows: [['Cost', `${aud(a.fee)}, or ${aud(a.fingerprints!)} with fingerprints (by post only)`], ['Wait', `${auDaysText(a.days)}; with fingerprints ${auDaysText(a.fpDays!)}`], ['Valid', 'from the date you apply; the embassy decides how long it accepts it']], sources: src('afpNpc') }; }
    if (p === 'ca') return { head: ['Ask for', 'RCMP certified check, “visa or foreign travel”'], rows: [['It shows', 'convictions only'], ['Cost', `${cad(caFederalFee('travel'))} RCMP fee + fingerprinting fee`]], sources: `${src('rcmpTypes')} · ${src('rcmpFees')}` };
    if (p === 'ie') return { head: ['Ask', 'Your local Garda station'], rows: [['Not this', 'Garda e-vetting, which is only done for registered organisations, never for individuals'], ['Document, cost and wait', 'not verified here: we could not read the Garda page on certificates for individuals']], sources: src('gardaFaq') };
    return { head: ['Ask for', 'Your full criminal record (Ministry of Justice)'], rows: [['Name', 'New Zealand has no “police clearance certificate”: the criminal record is the document'], ['Why full', 'Clean Slate does not apply outside New Zealand'], ['Cost', P.nz.moj.fee === 0 ? 'free' : String(P.nz.moj.fee)], ['Wait', `up to ${P.nz.moj.workingDays} working days`], ['If the embassy wants it authenticated', 'apostille from the Department of Internal Affairs']], sources: `${src('nzOwn')} · ${src('nzCleanSlate')} · ${src('nzPoliceClear')}` };
  },
});
