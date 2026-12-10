/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://policecheckcost.com";
export const SITE_NAMES: Record<string, string> = {"en": "Police Check Cost"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "Cost";
export const LANG_TAGS: Record<string, string> = {"en": "en"};
export const OG_LOCALES: Record<string, string> = {"en": "en_AU"};
export const LOCALE_TAG = 'en-AU';
export const CURRENCY = 'AUD';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026-11-26';
// Date du dernier commit qui touche src/ ou data/, écrite par scripts/date-maj.mjs (MASTERFACTORY IV.8.2).
export { date as LAST_UPDATED } from './date-maj.json';
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"en": "Publisher of independent police check and criminal record check calculators for Ireland, Canada, Australia and New Zealand"};
export const AUTHOR_DESC: Record<string, string> = {"en": "Radif Partners reads the fee pages of the police services and justice ministries themselves (the Australian Federal Police and the state police forces, the RCMP and the Parole Board of Canada, the Garda National Vetting Bureau, the New Zealand Ministry of Justice) and the statutes that decide what a check may show: the spent convictions scheme of the Crimes Act 1914, the Criminal Records Act, the Spent Convictions Act 2016 and the Clean Slate Act 2004. From those rules your browser works out which check you need, what it costs, how long it takes and whether an old conviction will appear. No screening company pays for the site, and it gives no legal advice."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"en": ["National police checks in Australia (AFP and state police)", "Commonwealth spent convictions scheme", "Criminal record checks and vulnerable sector checks in Canada", "RCMP certified (fingerprint) criminal record checks", "Record suspensions in Canada", "Garda vetting and the National Vetting Bureau Acts", "Spent convictions in Ireland", "Criminal record requests and the Clean Slate scheme in New Zealand", "Police certificates for visas and immigration"]};
export const CONTACT_EMAIL = "contact@policecheckcost.com";
export const THEME_COLOR = '#0F5C4A';
export const LOGO_SYMBOL = 'PC';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = 'G-X9RMXFZX60';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'zkoyk772ih';
export const INDEXNOW_KEY = '80c866868f8d8124a819e0d1069f8d30';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: "Radif Partners",  // raison sociale (portefeuille : Radif Partners)
  legalForm: '',             // ex. entreprise individuelle, SASU, GmbH, eenmanszaak
  street: "49 rue du Ressort",
  postalCode: "63000",
  city: "Clermont-Ferrand",
  country: "France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "VAT",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city']; // legalForm vide à dessein, convention du portefeuille (2026-11-13)

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;
