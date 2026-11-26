# Rapport de construction — policecheckcost.com (site n° 24, police checks IE CA AU NZ) — 2026-11-26

Brief : `reports/niches-2026-11-25/BRIEF-CONSTRUCTION-RAPIDE.md` (vague « tout construire d'abord »). Préparation :
`reports/niches-2026-11-25/agents/casier/prep-site-24/` (CSV + check-volumes, SERP, DOMAINES.md, PLAN-PAGES.md, _cfg).

## Doublon : aucun
- `disclosurecost.co.uk` (= `_cfg-uk-dbs-check`) : DBS Angleterre, Écosse, Irlande du Nord seulement ; aucune page IE/CA/AU/NZ.
- `IDEES-DEJA-ETUDIEES.md` : « police check = idée casier judiciaire » (pas d'autre site) ; site 17 (documentfeecheck.com) exclut les police checks ;
  legalcostcheck.com et probatepoa.com : aucun recoupement, aucun lien.

## Réserve de l'étude (traitée en premier)
« SERP officiel en tête, prestataires accrédités payants » : au moins un indépendant classé (recordinglaw.com, PRENABLE), 0 CLONE vu → pas imprenable,
**GO provisoire**. Le SERP du 26 n'a PAS pu être refait (quota de recherche web de la session épuisé) : à refaire dans Chrome géolocalisé
(AU, CA, IE, NZ) avant la mise en ligne.

## État
- Domaine préféré **policecheckcost.com** (+ recordcheckcost.com, policecheckfees.com), LIBRE et vierge (check-domaines.sh). Rien acheté.
- 26 pages HTML (16 pages de contenu à outil + méthode + à propos indexables ; 6 pages de service noindex ; embed ; racine).
- `npm run build` OK ; `npx vitest run` 100/100 (7 fichiers, dont 11 tests moteur : une condition de loi par test, bornes) ;
  `npm run check:statique` rc 0 (check-sources : 23 sources, 0 morte ; check-trame, seo, unique, simulateurs, motcle, droits, regles à 0).
- Machinerie de contenu reprise de probatepoa.com (site validé, factory du 26/11 portée) ; contenu, moteur, outils, textes écrits pour ce site.
- Icône dessinée (§19.1) : coche blanche plein cadre sur vert #0F5C4A, coin or ; copiée dans `_trame/icones-propres/policecheckcost.com.svg` ;
  planche 16/32/48/96 et anciens fichiers dans `reports/icone-avant/`.

## Non fait (reporté par le brief) / reste à faire
- Testeurs naïfs, captures, `check:navigateur` (layout, premier écran, saisie, contraste) : phase de test.
- Volume page par page au KP : non mesuré.
- SERP géolocalisé dans Chrome.
- Ligne de registre `icones-drapeau.txt` : ABSENTE. `new-site.py` n'inscrit l'icône que si la config a un `flag` ; un site multi-pays n'en a pas
  (comme probatepoa.com). Je n'ai pas édité le registre à la main (consigne).

## Paramètres sourcés (lus le 2026-11-26, détail et URL dans PLAN-PAGES.md)
AFP 57 $ / 114 $ avec empreintes, délais ; Victoria 91,50 $ / 31,10 $ / Livescan 245,20 $, délais ; WA 66 $ / 17,60 $, délais ; Tasmanie 70 $ / 7 $ ;
Crimes Act Part VIIC (10 / 5 ans, 30 mois) ; GRC 25 $, exemptions, 3 / 120 jours ouvrables, contenu par motif ; PBC 50 $, délais 5/10 (3/5 avant 2010) ;
CRA s. 4 ; NVB Act s. 14A + ann. 3 ; Spent Convictions Act 2016 s. 5 ; NZ MoJ (gratuit, 20 jours ouvrés, ~90 % < 1 semaine) ; Clean Slate s. 7.
Lu en extrait (WebFetch résumé, pas la page brute) : toutes ces pages ont été lues par un outil qui résume ; les citations clés sont reprises
mot pour mot dans PLAN-PAGES.md ; une relecture humaine des pages AFP, VIC, WA, TAS (lues par un sous-agent) est conseillée.

## À relire (rigueur)
- WA : la page des frais liste un « Volunteer National Police Certificate » 17,60 $, la page de demande dit « no discounts or concessions » ;
  le site présente le certificat bénévole comme un produit distinct et invite à demander à l'organisme.
- Victoria : date d'effet 1/7/2026 déduite (« fees will increase from 1 July each year », page mise à jour le 30/6/2026).
- Canada, période 29/06/2010-12/03/2012 : délai non calculé (3 à 10 ans selon l'infraction), le site le dit.
- Irlande : aucun montant de frais de vetting publié (FAQ : le ministre « may » en fixer) ; le site dit « no fee named by the Bureau ».
- NSW, QLD, SA, NT, ACIC, police certificate irlandais, NZ Police vetting, frais municipaux canadiens : non lus (403/404/TLS) → absents ou « not checked here ».
- Commonwealth : seuls les régimes fédéraux sont calculés ; les régimes des États sont signalés, pas calculés.

## Défauts de factory rencontrés
1. `new-site.py` l. 174-178 : registre `icones-drapeau.txt` non rempli sans `flag` (sites multi-pays) → aucune ligne pour ce site.
2. Pas de machinerie de pages de contenu dans `_template` (guides, ContentPage, minis par fichier) : chaque site multi-pages la réécrit ;
   j'ai repris celle de probatepoa.com, y compris son correctif de `mini-etat.ts` (lecture de `?champ=` : défaut n° 1 de DEFAUTS-A-CORRIGER).
3. `BaseLayout.astro` de probatepoa porte en dur la ligne OGL britannique au pied de page ; `check-droits` l'a signalée (corrigé ici en la retirant).

Commit local : voir `git log` (aucun remote, aucun push).
