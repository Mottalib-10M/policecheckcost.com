/**
 * Une page (démarche × juridiction) = UN fichier de données dans `src/content/pages/`. Il porte le texte, la FAQ,
 * les sources, l'outil de tête et les liens ; le cœur du site (routes, menus, pied de page, sitemap, schémas,
 * maillage) le lit seul. Aucun chiffre écrit à la main : tout passe par `h.P` (paramètres) ou `h.M` (moteur).
 */
import type { SourceKey, Params } from './engine/params';
import type { Devise } from './format';

export type Lang = 'en';
export type Group = 'au' | 'ca' | 'ienz';
export interface FAQ { q: string; a: string; open?: boolean }

/** Outils d'écriture passés au corps : liens internes, montants dans la devise de la juridiction, moteur. */
export interface Helpers {
  lang: Lang;
  a: (id: string, text: string) => string;
  /** Montant entier dans une devise (« £526 », « A$1,999 »). */
  m: (n: number, cur: Devise) => string;
  /** Montant officiel cité avec ses centimes s'il en a (« A$175.70 »). */
  mc: (n: number, cur: Devise) => string;
  num: (n: number, decimals?: number) => string;
  pct: (x: number, decimals?: number) => string;
  date: (iso: string) => string;
  table: (headers: string[], rows: Array<Array<string | number>>, caption?: string, align?: Array<'l' | 'r'>) => string;
  src: (key: SourceKey, text?: string) => string;
  P: Params;
  M: typeof import('./engine/index');
  today: string;
}

export interface PageText {
  slug: string;
  nav: string;
  card: string;
  /** 50 à 60 caractères, terme-clé en tête, année comprise (RECETTE §11). */
  title: string;
  /** 150 à 160 caractères. */
  description: string;
  h1: string;
  intro: string | ((h: Helpers) => string);
  /** Bloc citable : UN paragraphe d'au moins 120 mots (RECETTE §21). */
  resume: (h: Helpers) => string;
  faqs: (h: Helpers) => FAQ[];
  body: (h: Helpers) => string;
}

export interface PageDef {
  id: string;
  group: Group;
  order: number;
  /** Outil de tête (mini-simulateur du registre `lib/minis/`), posé au premier écran, cadre `data-outil`. */
  tool: string;
  /** Valeurs propres à la page pour l'outil (juridiction fixée, montant d'exemple). */
  defaults?: Record<string, number>;
  /** Champs fixés par la page (non modifiables, nommés sous l'outil). */
  locked?: string[];
  /** Trame 2026-11-26 (§9.3, check-simulateurs) : même outil qu'une autre page → un lien vers elle, avec la valeur de
   *  la page dans l'adresse, à la place du mini-outil en double. `cible` : id de la page ; `q` : « jur=1 ». */
  lienOutil?: { cible: string; q: string; texte: string };
  /** Page de destination du bouton de l'outil (sinon l'accueil). */
  toolHref?: string;
  /** Étapes visibles sous l'outil, hors repli (testeurs tour 5 : « what to do, in order » promis, caché). */
  etapes?: string[];
  related: string[];
  sources: SourceKey[];
  en: PageText;
}
export const defineGuide = (g: PageDef): PageDef => g;
