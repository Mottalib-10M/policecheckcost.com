/** Moteur : une condition = un test, aux bornes des lois (Crimes Act Part VIIC, CRA s. 4, NVB Act s. 14A, 2016 Act s. 5, Clean Slate s. 7). */
import { describe, expect, it } from 'vitest';
import { P } from './params';
import { auFee, auRank, auSpent, auDaysText, caFederalFee, caRcmpDays, caSuspension, ieVetting, ieSpent, nzCleanSlate, weeks } from './index';

describe('Australie', () => {
  it('frais : AFP 57 $ pour tout motif, tarif bénévole des États', () => {
    expect(auFee('afp', true)).toEqual({ fee: 57, volunteerRate: false });
    expect(auFee('vic', true).fee).toBe(31.1);
    expect(auFee('vic', false).fee).toBe(91.5);
    expect(auFee('wa', false).fee).toBe(66);
    expect(auFee('tas', true).fee).toBe(7);
  });
  it('classement : le moins cher d’abord', () => {
    expect(auRank(false).map((r) => r.id)).toEqual(['afp', 'wa', 'tas', 'vic']);
    expect(auRank(true)[0].id).toBe('tas');
  });
  it('spent : 10 ans adulte, 5 ans mineur, prison ≤ 30 mois', () => {
    expect(auSpent({ minor: false, years: 10, prisonMonths: 30 }).spent).toBe(true);
    expect(auSpent({ minor: false, years: 9, prisonMonths: 0 })).toMatchObject({ spent: false, left: 1 });
    expect(auSpent({ minor: true, years: 5, prisonMonths: 0 }).spent).toBe(true);
    expect(auSpent({ minor: false, years: 40, prisonMonths: 31 })).toMatchObject({ spent: false, reason: 'prison' });
  });
  it('délais en mots', () => {
    expect(auDaysText([10, null])).toBe('at least 10 business days');
    expect(auDaysText([5, 10])).toBe('5 to 10 business days');
    expect(auDaysText([5, 10], true)).toBe('on average 5 days with no record, 10 days with a record');
    expect(auDaysText([2, 2])).toBe('most checks within 48 hours');
  });
});

describe('Canada', () => {
  it('frais fédéraux : 25 $, exemptés bénévoles, immigration, citoyenneté', () => {
    expect(caFederalFee('job')).toBe(25);
    expect(caFederalFee('travel')).toBe(25);
    expect(caFederalFee('volunteer')).toBe(0);
    expect(caFederalFee('immigration')).toBe(0);
    expect(caFederalFee('citizenship')).toBe(0);
  });
  it('délais GRC : 3 / 120 jours ouvrables', () => {
    expect(caRcmpDays(false)).toBe(3);
    expect(caRcmpDays(true)).toBe(120);
    expect(weeks(120)).toBe(24);
  });
  it('record suspension : 5 / 10 ans après 2012, 3 / 5 avant 2010, exclusions', () => {
    expect(caSuspension({ era: 'post2012', indictable: false, yearsSinceSentence: 5, schedule1: false, manyIndictable: false }).canApply).toBe(true);
    expect(caSuspension({ era: 'post2012', indictable: true, yearsSinceSentence: 8, schedule1: false, manyIndictable: false }).left).toBe(2);
    expect(caSuspension({ era: 'pre2010', indictable: true, yearsSinceSentence: 5, schedule1: false, manyIndictable: false }).canApply).toBe(true);
    expect(caSuspension({ era: 'post2012', indictable: false, yearsSinceSentence: 30, schedule1: true, manyIndictable: false }).barred).toBe(true);
    expect(caSuspension({ era: 'mid', indictable: false, yearsSinceSentence: 30, schedule1: false, manyIndictable: false }).wait).toBeNull();
    expect(P.ca.suspension.fee).toBe(50);
  });
});

describe('Irlande', () => {
  const base = { districtCourt: true, adult: true, offence: 'other' as const, years: 7, complied: true, otherConvictions: false };
  it('s. 14A : filtré à 7 ans, chaque condition fait apparaître', () => {
    expect(ieVetting(base).disclosed).toBe(false);
    expect(ieVetting({ ...base, years: 6 })).toMatchObject({ disclosed: true, reasons: ['time'], left: 1 });
    expect(ieVetting({ ...base, districtCourt: false }).reasons).toEqual(['court']);
    expect(ieVetting({ ...base, offence: 'excluded' }).reasons).toEqual(['excluded']);
    expect(ieVetting({ ...base, adult: false }).reasons).toEqual(['age']);
    expect(ieVetting({ ...base, complied: false }).reasons).toEqual(['sentence']);
    expect(ieVetting({ ...base, otherConvictions: true }).reasons).toEqual(['count']);
    expect(ieVetting({ ...base, offence: 'traffic', otherConvictions: true }).disclosed).toBe(false);
  });
  it('2016 Act s. 5 : 7 ans, ≤ 12 mois hors District Court, une condamnation', () => {
    const s = { adult: true, years: 7, districtCourt: false, prisonMonths: 12, excluded: false, complied: true, otherConvictions: false, minorOffence: false };
    expect(ieSpent(s).spent).toBe(true);
    expect(ieSpent({ ...s, prisonMonths: 13 }).reasons).toEqual(['sentence']);
    expect(ieSpent({ ...s, districtCourt: true, prisonMonths: 24 }).spent).toBe(true);
    // « excluded sentence » : seulement une peine d'un tribunal autre que le District Court (s. 4)
    expect(ieSpent({ ...s, excluded: true }).reasons).toEqual(['sentence']);
    expect(ieSpent({ ...s, districtCourt: true, excluded: true }).spent).toBe(true);
    expect(ieSpent({ ...s, otherConvictions: true }).reasons).toEqual(['count']);
    expect(ieSpent({ ...s, otherConvictions: true, minorOffence: true, districtCourt: true }).spent).toBe(true);
    expect(ieSpent({ ...s, years: 3 }).left).toBe(4);
  });
});

describe('Nouvelle-Zélande', () => {
  const ok = { years: 7, custodial: false, specified: false, paid: true, s65: false, hospital: false };
  it('Clean Slate : 7 ans et toutes les conditions', () => {
    expect(nzCleanSlate(ok).concealed).toBe(true);
    expect(nzCleanSlate({ ...ok, years: 6 })).toMatchObject({ concealed: false, left: 1, forever: false });
    expect(nzCleanSlate({ ...ok, custodial: true })).toMatchObject({ concealed: false, forever: true });
    expect(nzCleanSlate({ ...ok, paid: false }).reasons).toEqual(['paid']);
  });
  it('ministère : gratuit, 20 jours ouvrés', () => {
    expect(P.nz.moj.fee).toBe(0);
    expect(P.nz.moj.workingDays).toBe(20);
  });
});
