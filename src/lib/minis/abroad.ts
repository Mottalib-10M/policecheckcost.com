/** Certificat pour l'étranger : ce qu'il montre et quoi demander, par pays d'origine du certificat. */
import type { MiniSpec } from '../mini-types';
import { au, auDaysText, caFederalFee, caRcmpDays } from '../engine/index';
import { P } from '../engine/params';
import { paysInput, paysOf } from './_pays';
import { aud, cad, plural, src, official } from './_kit';
// Étapes : vicApply (étranger, visa : AFP), rcmpFees / rcmpTypes (empreintes, motif « visa / foreign travel »), nzOwn, nzPoliceClear.
export default (): MiniSpec => ({
  title: 'Police certificate for a visa abroad',
  cta: 'Which police check you need',
  inputs: [paysInput('Which country’s certificate do you need?')],
  ensuite: { texte: 'Choose the country to see where to apply.' },
  run: (v) => {
    const p = paysOf(v);
    if (!p) return { head: ['Ask for', ''], rows: [], vide: true };
    if (p === 'au') { const a = au('afp'); return { head: ['Ask for', 'AFP national police check'], rows: [['Cost', `${aud(a.fee)}, or ${aud(a.fingerprints!)} with fingerprints (by post only)`], ['Wait', `${auDaysText(a.days)}; with fingerprints ${auDaysText(a.fpDays!)}`], ['Valid', 'from the date you apply; the embassy decides how long it accepts it']], ensuite: { texte: 'Apply to the AFP and give the visa as the purpose.', lien: official('afpNpc') }, sources: src('afpNpc') }; }
    if (p === 'ca') return { head: ['Ask for', 'RCMP certified check, “visa or foreign travel”'], rows: [['Cost', `${cad(caFederalFee('travel'))} RCMP fee + the fee of whoever takes your prints (each sets its own)`], ['It shows', 'convictions only'], ['Wait', `${plural(caRcmpDays(false), 'business day')} or less if your prints match no record; up to ${caRcmpDays(true)} if the RCMP must check your file by hand`]], ensuite: { texte: 'Book your fingerprints with a police service or an RCMP-accredited company, ask its fee first, and apply early.', lien: official('rcmpChecks') }, sources: `${src('rcmpTypes')} · ${src('rcmpFees')}` };
    if (p === 'ie') return { head: ['Ask', 'Your local Garda station'], rows: [['Not this', 'Garda e-vetting, which is only done for registered organisations, never for individuals'], ['Document, cost and wait', 'not verified here: we could not read the Garda page on certificates for individuals']], ensuite: { texte: 'Ask your local Garda station what it can issue for a visa.' }, sources: src('gardaFaq') };
    return { head: ['Ask for', 'Your full criminal record (Ministry of Justice)'], rows: [['Cost', P.nz.moj.fee === 0 ? 'free' : String(P.nz.moj.fee)], ['Wait', `up to ${P.nz.moj.workingDays} working days`], ['Name', 'New Zealand has no “police clearance certificate”: the criminal record is the document'], ['Why full', 'Clean Slate does not apply outside New Zealand'], ['If the embassy wants it authenticated', 'apostille from the Department of Internal Affairs']], ensuite: { texte: 'Request your full record from the Ministry of Justice, online or by paper form.', lien: official('nzOwn') }, sources: `${src('nzOwn')} · ${src('nzCleanSlate')} · ${src('nzPoliceClear')}` };
  },
});
