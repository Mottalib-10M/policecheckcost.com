/** Outils communs aux mini-simulateurs (préfixe « _ » : ignoré par le registre). */
import { P, type SourceKey } from '../engine/params';
import { money, moneyCite } from '../format';
import { CUR } from '../engine/index';
export const yesNo = () => [{ value: '0', label: 'No' }, { value: '1', label: 'Yes' }];
/** Valeur du personnage d'exemple unique du site (params.exemple, trame 2026-11-26). */
export const EX_YEARS = P.exemple.valeurs.years;
export const yearsInput = (label = 'Years since the conviction') => ({ id: 'years', label, def: EX_YEARS, max: 80, unit: 'years', remember: 'policecheckcost-annees' });
export const aud = (n: number) => moneyCite(n, CUR.au);
export const cad = (n: number) => moneyCite(n, CUR.ca);
export const nzd = (n: number) => money(n, CUR.nz);
export const src = (k: SourceKey) => P.sources[k].label.en;
export const official = (k: SourceKey, text?: string): [string, string] => [`${text ?? `Official page: ${P.sources[k].label.en.split(',')[0]}`} →`, P.sources[k].url];
export const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`;
