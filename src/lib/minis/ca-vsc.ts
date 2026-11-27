/** Canada : vulnerable sector check : ce qui s'ajoute quand on demande des empreintes, et le délai. */
import type { MiniSpec } from '../mini-types';
import { caFederalFee, caRcmpDays, weeks } from '../engine/index';
import { yesNo, cad, plural, src, official } from './_kit';
export default (): MiniSpec => ({
  title: 'Vulnerable sector check: extra cost and wait',
  cta: 'Which Canadian check you need',
  inputs: [
    { id: 'fp', label: 'Has the police service asked for your fingerprints?', def: 0, options: yesNo(), help: 'In some cases the police ask for prints to confirm your identity.' },
    { id: 'vol', label: 'Is it for unpaid volunteer work?', def: 0, options: yesNo() },
  ],
  exemple: 'Example: a check for a paid job, no fingerprints asked',
  // rcmpVsc : « The hiring organization must make the request… The person being checked provides consent » ; « contact your local police service ».
  ensuite: { texte: 'Once the organisation has asked for the check, go to your local police service (in British Columbia, the Criminal Records Review Program) and ask its fee.' },
  run: (v) => {
    if (v.fp !== 1) return { head: ['Extra federal cost', 'None'], rows: [['You pay', 'only your local police service’s fee'], ['Wait', 'set by your local police service (no national figure)']],
      note: 'The hiring organisation must request the check; you give consent.', sources: src('rcmpVsc') };
    const fee = caFederalFee(v.vol === 1 ? 'volunteer' : 'vsc'), slow = caRcmpDays(true);
    return { head: ['Extra federal cost', fee === 0 ? 'None' : cad(fee)],
      rows: [['Also pay', 'the fingerprinting fee'], ['RCMP wait with manual processing', `up to ${plural(slow, 'business day')} (about ${weeks(slow)} weeks)`]],
      note: 'A vulnerable sector check is a police information check plus a check for a record suspension for a sexual offence.',
      sources: `${src('rcmpVsc')} · ${src('rcmpFees')}`, official: official('rcmpVsc') };
  },
});
