/**
 * Moteur du site : quelle vérification demander, son coût et son délai officiels, et si une condamnation ancienne
 * apparaîtra (Australie : spent convictions du Crimes Act 1914 ; Canada : record suspension ; Irlande : s. 14A NVB Act
 * et Spent Convictions Act 2016 ; Nouvelle-Zélande : Clean Slate Act 2004). Toutes les valeurs viennent de params-2026.json.
 */
import { P } from './params';
import type { Devise } from '../format';

export type AuId = keyof typeof P.au.providers;
export const AU_IDS = Object.keys(P.au.providers) as AuId[];
/** `updated` : date de mise à jour affichée par la page des frais (jamais une date d'effet déduite) ; `contactDays` :
 *  jours ouvrables que le service demande d'attendre avant de le relancer ; `avg` : délais publiés comme des moyennes,
 *  en jours (Tasmanie : sans casier / avec casier) ; `contact` : qui relancer si ce n'est pas la police elle-même. */
export interface AuProvider { name: string; short: string; fee: number; vol: number | null; fingerprints?: number; days: Array<number | null>; fpDays?: Array<number | null>; updated?: string; contactDays?: number; avg?: boolean; contact?: string; volNote?: string; src: string }
/** Délai publié, en mots (« at least 10 business days », « on average 5 days with no record, 10 days with a record »). */
export function auDaysText(d: Array<number | null>, avg = false): string {
  const [lo, hi] = d;
  if (avg) return `on average ${lo} days with no record, ${hi} days with a record`;
  if (hi === null) return `at least ${lo} business days`;
  if (lo === hi) return lo === 2 ? 'most checks within 48 hours' : `${lo} business days`;
  return lo === 0 ? `minutes online, up to ${hi} business days` : `${lo} to ${hi} business days`;
}
export const au = (id: AuId): AuProvider => P.au.providers[id] as unknown as AuProvider;
export const CUR: Record<'au' | 'ca' | 'ie' | 'nz', Devise> = { au: 'AUD', ca: 'CAD', ie: 'EUR', nz: 'NZD' };

/** Frais d'un national police check chez un fournisseur public : tarif bénévole s'il existe, sinon le tarif standard. */
export function auFee(id: AuId, volunteer: boolean): { fee: number; volunteerRate: boolean } {
  const p = au(id);
  return volunteer && p.vol !== null ? { fee: p.vol, volunteerRate: true } : { fee: p.fee, volunteerRate: false };
}
/** Tous les fournisseurs publics, du moins cher au plus cher pour ce motif. */
export const auRank = (volunteer: boolean) => AU_IDS.map((id) => ({ id, ...auFee(id, volunteer) })).sort((a, b) => a.fee - b.fee || a.id.localeCompare(b.id));

/** Commonwealth spent convictions (Crimes Act 1914, Part VIIC) : peine de prison ≤ 30 mois et délai de 10 ans (5 si
 *  mineur au moment de la condamnation) écoulé depuis la condamnation. Ne couvre pas les régimes des États. */
export function auSpent(o: { minor: boolean; years: number; prisonMonths: number }) {
  const s = P.au.spent;
  const wait = o.minor ? s.minorYears : s.adultYears;
  if (o.prisonMonths > s.maxPrisonMonths) return { spent: false, reason: 'prison' as const, wait, left: null };
  const left = Math.max(0, wait - o.years);
  return { spent: left === 0, reason: left === 0 ? ('time' as const) : ('wait' as const), wait, left };
}

/** Canada : frais fédéraux de la GRC pour une vérification certifiée (empreintes) selon le motif. */
export type CaPurpose = 'job' | 'volunteer' | 'immigration' | 'citizenship' | 'vsc' | 'personal' | 'travel';
export function caFederalFee(p: CaPurpose): number {
  return (P.ca.rcmp.freePurposes as string[]).includes(p) ? 0 : P.ca.rcmp.fee;
}
/** Délai GRC publié, en jours ouvrables : 3 sans correspondance, 120 en traitement manuel. */
export const caRcmpDays = (match: boolean) => (match ? P.ca.rcmp.manualDays : P.ca.rcmp.noMatchDays);

/** Record suspension (Criminal Records Act, s. 4) : délai selon la date de la première infraction et le mode de poursuite. */
export type Era = 'pre2010' | 'mid' | 'post2012';
export function caSuspension(o: { era: Era; indictable: boolean; yearsSinceSentence: number; schedule1: boolean; manyIndictable: boolean }) {
  const s = P.ca.suspension;
  // Première infraction entre le 29 juin 2010 et le 12 mars 2012 : 3 à 10 ans selon l'infraction, non calculé ici.
  const wait = o.era === 'mid' ? null : o.indictable ? s.waits[o.era].indictable : s.waits[o.era].summary;
  const barred = o.era === 'post2012' && (o.schedule1 || o.manyIndictable);
  const left = wait === null ? null : Math.max(0, wait - o.yearsSinceSentence);
  return { barred, wait, left, canApply: !barred && left === 0, fee: s.fee };
}

/** Irlande, divulgation dans le Garda vetting (NVB Act 2012, s. 14A) : condamnation du District Court, majeur à
 *  l'infraction, infraction non exclue (annexe 3), 7 ans écoulés, peine exécutée, une seule condamnation (sauf
 *  code de la route et ordre public mineur, s. 14A(4)). */
export type IeOffence = 'traffic' | 'publicOrder' | 'other' | 'excluded';
export function ieVetting(o: { districtCourt: boolean; adult: boolean; offence: IeOffence; years: number; complied: boolean; otherConvictions: boolean }) {
  const v = P.ie.vetting;
  const minor = o.offence === 'traffic' || o.offence === 'publicOrder';
  const reasons: string[] = [];
  if (!o.districtCourt) reasons.push('court');
  if (!o.adult) reasons.push('age');
  if (o.offence === 'excluded') reasons.push('excluded');
  if (o.years < v.years) reasons.push('time');
  if (!o.complied) reasons.push('sentence');
  if (o.otherConvictions && !minor) reasons.push('count');
  return { disclosed: reasons.length > 0, reasons, left: Math.max(0, v.years - o.years) };
}

/** Irlande, Spent Convictions Act 2016, s. 5 : majeur, 7 ans, peine non exclue, une seule condamnation (sauf District
 *  Court pour code de la route hors s. 53 et ordre public mineur, s. 5(5)). « Excluded sentence » (s. 4, relu le
 *  2026-11-26) : peine prononcée par un tribunal AUTRE que le District Court (a) de plus de 12 mois de prison, (b) pour
 *  une infraction réservée à la Central Criminal Court, ou (c) pour une infraction sexuelle. Une peine du District
 *  Court n'est donc jamais « excluded ». */
export function ieSpent(o: { adult: boolean; years: number; districtCourt: boolean; prisonMonths: number; excluded: boolean; complied: boolean; otherConvictions: boolean; minorOffence: boolean }) {
  const s = P.ie.spent;
  const reasons: string[] = [];
  if (!o.adult) reasons.push('age');
  if (!o.districtCourt && (o.excluded || o.prisonMonths > s.maxPrisonMonths)) reasons.push('sentence');
  if (!o.complied) reasons.push('complied');
  if (o.otherConvictions && !(o.minorOffence && o.districtCourt)) reasons.push('count');
  if (o.years < s.years) reasons.push('time');
  return { spent: reasons.length === 0, reasons, left: Math.max(0, s.years - o.years) };
}

/** Nouvelle-Zélande, Clean Slate (Criminal Records (Clean Slate) Act 2004, s. 7) : toutes les conditions à la fois. */
export function nzCleanSlate(o: { years: number; custodial: boolean; specified: boolean; paid: boolean; s65: boolean; hospital: boolean }) {
  const c = P.nz.cleanSlate;
  const reasons: string[] = [];
  if (o.custodial) reasons.push('custodial');
  if (o.specified) reasons.push('specified');
  if (!o.paid) reasons.push('paid');
  if (o.s65) reasons.push('s65');
  if (o.hospital) reasons.push('hospital');
  const left = Math.max(0, c.years - o.years);
  if (left > 0) reasons.push('time');
  return { concealed: reasons.length === 0, reasons, left, forever: reasons.some((r) => r !== 'time') };
}

/** Jours ouvrables → semaines (5 jours par semaine, jours fériés non comptés). */
export const weeks = (businessDays: number) => Math.ceil(businessDays / 5);
