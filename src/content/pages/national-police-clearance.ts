import { defineGuide } from '../../lib/guide-types';
import { afpFee, afpFp, days, fpDays } from '../_t';

export default defineGuide({
  id: 'national-police-clearance', group: 'au', order: 6, tool: 'au-fee', defaults: { prov: 1 }, locked: ['prov'],
  related: ['international-police-check', 'national-police-check', 'police-check-online'],
  sources: ['afpNpc', 'crimesAct'],
  en: {
    slug: 'national-police-clearance', nav: 'AFP police clearance', card: 'AFP national police clearance: one fee, fingerprints, validity.',
    title: 'National police clearance 2026: the AFP fee and wait',
    description: 'National police clearance from the AFP in 2026: one fee for every purpose, the fingerprint price, how long checks take, and how long it remains valid.',
    h1: 'National police clearance from the AFP: fee, fingerprints and validity',
    intro: (h) => `The AFP charges ${afpFee(h)} for a national police clearance, whatever the purpose, or ${afpFp(h)} with fingerprints. Say whether fingerprints were asked for.`,
    resume: (h) => `The Australian Federal Police issues national police clearances, which it calls national police checks, to anyone who applies for their own use, and it is the service to use for Commonwealth or ACT purposes. It charges one fee for every purpose, ${afpFee(h)}, exempt from GST: there is no separate price for volunteers, Commonwealth jobs or visas. When a fingerprint check is part of the application, the total becomes ${afpFp(h)} and you apply by post. The AFP says ${days(h, 'afp')}, while a name and fingerprint check takes ${fpDays(h, 'afp')}. The certificate is valid from the date you applied, but it records no court outcome after that date, and the AFP leaves it to the organisation asking for it to decide how long it will accept it. That is why an embassy or an employer may ask for a fresh certificate even when yours has no expiry printed on it. Spent Commonwealth convictions are not disclosed unless the purpose falls within an exclusion in the Crimes Act.`,
    faqs: (h) => [
      { q: 'Does the AFP charge less for a volunteer clearance?', open: true, a: `No. The AFP page gives ${afpFee(h)} for each application, whatever the purpose. Some state police services have a volunteer rate. In Victoria the volunteer fee is lower than the AFP price, in WA and Tasmania too, so a volunteer living there may pay less at the state police.` },
      { q: 'Why would the AFP ask for my fingerprints?', a: `Because the purpose of your check requires it: the AFP gives security guard licensing, and visa applications through a migration agent in some countries, as examples. Your prints are taken at a police station, you post the originals with a paper application, the price is ${afpFp(h)} in total and the wait ${fpDays(h, 'afp')}. Without fingerprints you can apply online.` },
      { q: 'Does a national police clearance expire?', a: 'The AFP prints no expiry date. The certificate is valid from the date you applied and records no later court outcome. The AFP says it is up to the organisation asking for the certificate how long it will accept it, so check that before you apply.' },
    ],
    body: (h) => `
<h2>National police clearance from the AFP at a glance</h2>
${h.table(['Item', 'AFP'], [['Fee, any purpose', afpFee(h)], ['With fingerprints, total', afpFp(h)], ['Usual wait', days(h, 'afp')], ['Name and fingerprint check', fpDays(h, 'afp')], ['GST', 'exempt']], 'Australian Federal Police national police check', ['l', 'r'])}
<p>Figures from the ${h.src('afpNpc', 'AFP national police checks page')}, which shows no effective date: we read it on ${h.date(h.P.retrieved_at)}.</p>

<h2>Choosing the purpose</h2>
<p>The form asks why you need the check. The purpose matters because the ${h.src('crimesAct', 'Crimes Act 1914')} lets some purposes see spent convictions: law enforcement, courts and tribunals, decisions under the Migration Act and the Citizenship Act, designated positions and work with children, among others. Pick the purpose the organisation gave you, word for word: the AFP says a certificate can only be used for the purpose it was issued for, and gives no refund once you have applied.</p>

<h2>For a visa</h2>
<p>An Australian visa decision is one of the exclusions: spent Commonwealth convictions can be taken into account. For a foreign visa, the embassy sets which certificate it wants and how old it may be.</p>
`,
  },
});
