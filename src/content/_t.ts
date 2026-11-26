/** Raccourcis d'écriture partagés par les pages : montants, délais et règles tirés des paramètres, jamais tapés à la main. */
import type { Helpers } from '../lib/guide-types';
import type { AuId } from '../lib/engine/index';
export const A = (h: Helpers, id: AuId) => h.M.au(id);
export const aud = (h: Helpers, n: number) => h.mc(n, 'AUD');
export const cad = (h: Helpers, n: number) => h.mc(n, 'CAD');
export const afpFee = (h: Helpers) => aud(h, A(h, 'afp').fee);
export const afpFp = (h: Helpers) => aud(h, A(h, 'afp').fingerprints!);
export const days = (h: Helpers, id: AuId) => h.M.auDaysText(A(h, id).days, A(h, id).avg);
export const fpDays = (h: Helpers, id: AuId) => h.M.auDaysText(A(h, id).fpDays!);
export const vol = (h: Helpers, id: AuId) => { const v = A(h, id).vol; return v === null ? '' : aud(h, v); };
export const rcmp = (h: Helpers) => cad(h, h.P.ca.rcmp.fee);
export const fast = (h: Helpers) => h.P.ca.rcmp.noMatchDays;
export const slow = (h: Helpers) => h.P.ca.rcmp.manualDays;
export const sus = (h: Helpers) => h.P.ca.suspension;
export const yrs = (n: number) => `${n} year${n === 1 ? '' : 's'}`;
export const au = (h: Helpers) => h.P.au.spent;
export const ieV = (h: Helpers) => h.P.ie.vetting;
export const ieS = (h: Helpers) => h.P.ie.spent;
export const nz = (h: Helpers) => h.P.nz;
/** Tableau des fournisseurs publics australiens lus (frais standard, bénévole, délai). */
export const auTable = (h: Helpers, caption: string) => h.table(['Police service', 'Standard', 'Volunteer', 'Published wait'], h.M.AU_IDS.map((id) => [A(h, id).name, aud(h, A(h, id).fee), vol(h, id) || 'no separate rate', days(h, id)]), caption, ['l', 'r', 'r', 'l']);
/** Frais standard d'un fournisseur australien. */
export const std = (h: Helpers, id: AuId) => aud(h, A(h, id).fee);
