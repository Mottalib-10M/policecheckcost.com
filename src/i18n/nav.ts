import { route, type Locale } from './routes';
import { PAGES, pageById, GROUPS } from '../lib/guides';
import type { Group } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; sub?: string; links: NavLink[] }
const CORE: Record<string, string> = { home: 'Which check you need', method: 'Method and sources', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' };
const GROUP_LABEL: Record<Group, string> = { au: 'Australia', ca: 'Canada', ienz: 'Ireland, New Zealand, abroad' };
export const label = (id: string, _lang: Locale) => CORE[id] ?? pageById(id)?.en.nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
const inGroup = (g: Group, lang: Locale) => PAGES.filter((p) => p.group === g).sort((a, b) => a.order - b.order).map((p) => link(p.id, lang));
// Menu court par situation (trame 2026-11-25) : rubriques nommées d'après la situation du lecteur, une ligne `sub` chacune ;
// les pays ne sont plus une rubrique mais un seul choix « Your country » (navChoix). Toutes les pages restent au pied de page.
const MENU: Array<[string, string, string[]]> = [
  ['Getting a check', 'Which one, the fee, how long', ['home', 'national-police-check', 'police-check-online', 'apply-for-police-check', 'criminal-record-check', 'how-can-i-get-a-police-clearance']],
  ['Work with children', 'Vetting and vulnerable sector checks', ['vulnerable-sector-check', 'garda-vetting', 'police-vetting']],
  ['Old conviction', 'Will it show, and when it stops', ['police-information-check', 'garda-vetting', 'police-vetting']],
  ['Visa or abroad', 'Certificates and fingerprint checks', ['international-police-check', 'national-police-clearance', 'canadian-criminal-record-check', 'rcmp-criminal-record-check']],
];
const PAYS: Array<[string, string]> = [['national-police-check', 'Australia'], ['victoria-police-check', 'Australia: Victoria'], ['western-australian-police-clearance', 'Australia: Western Australia'], ['criminal-record-check', 'Canada'], ['garda-vetting', 'Ireland'], ['police-vetting', 'New Zealand']];
export const navCategories = (lang: Locale): NavCategory[] => MENU.map(([l, sub, ids]) => ({ label: l, sub, links: ids.filter((id) => id === 'home' || pageById(id)).map((id) => link(id, lang)) }));
export const navChoix = (lang: Locale) => ({ label: 'Your country', choisir: 'Your country', options: PAYS.filter(([id]) => pageById(id)).map(([id, l]) => ({ href: route(id, lang), label: l })) });
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [...GROUPS.map((g) => ({ label: GROUP_LABEL[g], links: inGroup(g, lang) })).filter((c) => c.links.length), { label: 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
