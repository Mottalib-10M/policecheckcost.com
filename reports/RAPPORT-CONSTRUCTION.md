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

---

# Relecture avant test — 2026-11-26 (brief `BRIEF-RELECTURE.md`)

Méthode : chaque source officielle a été téléchargée en HTML brut (`curl`, sans outil qui résume) et lue mot pour mot ; le
texte lu est gardé dans `reports/sources-brut/*.txt` (dossier ignoré par check-sources). Aucun CAPTCHA contourné : un 403 reste un 403.
Plan de test : `reports/PLAN-TEST.md`.

## Confirmé (lu mot pour mot le 2026-11-26)
| Point | Phrase lue | URL |
|---|---|---|
| AFP 57 $ / 114 $ | « Each NPC application costs $57. If you need to supply fingerprints as part of your application, the total cost is $114. Application fees are exempt from GST. » | https://www.afp.gov.au/our-services/national-police-checks |
| AFP délais | « We complete and post most NPCs within 48 hours » ; « Name and fingerprint NPCs may take 15 to 30 business days. » | idem |
| AFP validité | « Your certificate is valid from the date of your application… It's up to the organisation asking for the certificate as to how long they will accept it. » | idem |
| Victoria 91,50 / 31,10 / 245,20 $ | tableau « Standard fee $91.50 », « Reduced fee for a volunteer* $31.10 », « Livescan (National Police and Fingerprint Records Check) $245.20 » ; « Updated 30 June 2026 » | https://www.police.vic.gov.au/national-police-check-fees-charges |
| Victoria délais | « Allow a minimum of 10 business days from the date you apply. » ; « Allow a minimum of 20 business days… » ; « Updated 19 November 2026 » | https://www.police.vic.gov.au/apply-national-police-check |
| WA 66,00 / 17,60 $ | « National Police Certificates $66.00 », « Volunteer National Police Certificate $17.60 », « Last updated: 1 July 2026 » | https://www.wa.gov.au/organisation/western-australia-police-force/wa-police-force-information-access-fees |
| WA délais | « can be delivered in minutes » ; « may take up to 10 business days to process if further investigation is required » ; « The timeframe… is 15 business days, please allow this period to elapse prior to contacting us » | https://wa.gov.au/service/justice/criminal-law/apply-national-police-certificate |
| Tasmanie 70 / 7 $ | « National Police Record Check – $70.00 » ; « Volunteer (Concession) Police Record Check – $7.00 » | https://www.police.tas.gov.au/services-online/national-police-record-check/ |
| Crimes Act, Part VIIC | s 85ZL « the period of 5 years… dealt with as a minor » / « 10 years beginning on the day on which the person was convicted » ; s 85ZM(2)(b) « not sentenced to imprisonment for the offence for more than 30 months » ; ss 85ZV, 85ZZH lus | https://www.legislation.gov.au/C1914A00012/latest/text (volume 3, compilation du 27/08/2026) |
| GRC 25 $, exemptions, 3 / 120 jours | « The federal processing fee is 25 Canadian dollar for each criminal record check » ; « 120 business days » ; « 3 business days or less » | https://www.rcmp.ca/en/criminal-records/criminal-record-checks/processing-times-and-fees |
| GRC contenu par motif, VSC | tableaux lus (visa = « Conviction information » seule) ; « The hiring organization must make the request » | …/types-certified-criminal-record-checks ; …/vulnerable-sector-checks |
| Record suspension | 10 / 5 ans (après le 13/03/2012), 5 / 3 ans (avant le 29/06/2010) ; « processing fee of $50.00 » ; CRA s. 4(1) lu (loi à jour au 12/11/2026) | canada.ca (Parole Board, deux pages) ; https://laws-lois.justice.gc.ca/eng/acts/C-47/page-1.html |
| Irlande s. 14A, ann. 3 | texte lu en entier (révision au 23/06/2026) | https://revisedacts.lawreform.ie/eli/2012/act/47/revised/en/html |
| Irlande 2016 Act s. 5 et « excluded sentence » | texte lu, recoupé avec la version promulguée | https://revisedacts.lawreform.ie/eli/2016/act/4/revised/en/html ; https://www.irishstatutebook.ie/eli/2016/act/4/section/4/enacted/en/html |
| Garda vetting | « is not conducted for individual persons on a personal basis » ; frais : « the Minister may… by regulations prescribe fees » | https://vetting.garda.ie/ ; https://vetting.garda.ie/Help/FAQ |
| NZ MoJ | « It’s free to request a copy of your own criminal record. » ; « within 20 working days » ; « Around 90%… in less than one week » | https://www.justice.govt.nz/criminal-records/get-your-own/ |
| NZ Clean Slate | les six conditions lues (page du 09/09/2026) | https://www.justice.govt.nz/criminal-records/clean-slate/ |

## Corrigé selon la source
1. **Victoria, date d'effet** : « from 1 July 2026 » (déduite) retirée partout. Le site affiche « Fee page last updated : 30 June 2026 » et cite « Fees will increase from 1 July each year ». Même traitement pour WA (« Last updated: 1 July 2026 », ce n'est pas une date d'effet). Paramètre `from` → `updated`.
2. **WA, bénévoles : contradiction levée.** Page lue en plus : https://www.wa.gov.au/government/publications/volunteer-national-police-certificate-program (15/07/2026) : « offers discounted national police checks for registered Western Australian volunteer involving organisations » ; « Certificates cost $17.60… (2026/27) » ; « Registered volunteer involving organisations are billed monthly by the WA Police Force. » Le certificat bénévole passe donc par l'organisme inscrit, qui dépose la demande et paie ; « no discounts or concessions » vaut pour la demande faite soi-même. Page WA et outil réécrits (source `waVolunteer` ajoutée).
3. **Tasmanie, délais** : la source dit « average turnaround time of 5 days » (sans casier) et « 10 days » (avec), pas « 5 to 10 business days ». Texte et outil corrigés ; demandes déposées en centre Service Tasmania (et non en ligne).
4. **AFP, empreintes** : le site disait « quand l'identité ne peut être confirmée » (inventé). La source donne deux exemples (agents de sécurité, visas via un agent de migration) et impose la voie postale. Corrigé sur 4 pages.
5. **« Every public police service takes applications online »** : faux pour la Tasmanie. Corrigé.
6. **Outil « Is my police check late? »** : ne dit plus « Overdue » après 48 h ; il donne le seuil que la police publie avant d'être relancée (AFP, envoi postal : 15 jours ouvrables ; WA : 15 jours ouvrables ; Tasmanie : s'adresser à Service Tasmania).
7. **Qui peut demander où** (ajouté, lu) : Victoria « from the state or territory that you plan to work or volunteer in » ; Tasmanie « residents of, or employees based in Tasmania » ; WA adresse postale australienne ; visa / résidence → AFP.
8. **Irlande, conduite dangereuse** : la s. 53(2) du Road Traffic Act 1961 couvre TOUTE la conduite dangereuse (lu : (a) mort ou blessure grave, (b) « in any other case »), pas seulement « causing death ». Libellés corrigés.
9. **Irlande, « excluded sentence »** (2016 Act, s. 4) : ne vise que les peines d'un tribunal AUTRE que la District Court (plus de 12 mois, Central Criminal Court, infraction sexuelle) ; une peine de prison de 2 ans ou moins avec sursis total non révoqué ne compte pas. Moteur corrigé (`ieSpent`), 2 tests ajoutés, alerte « get legal advice » pour une infraction sexuelle jugée en District Court.
10. **Irlande, infractions exclues du filtre 14A** : annexe 3 + infractions sexuelles de l'annexe 1 de la loi de 2016 (s. 14A(5)) ; l'ancienne liste attribuait tout à l'annexe 3. Les 7 ans courent de la date où la peine prend effet.
11. **Canada** : VSC = « position of trust or authority », le simple contact ne suffit pas ; la date qui compte est celle où la première infraction a été COMMISE ; relance à adresser au CCRTIS ; annexe 1 = « Only by exception » ; renvoi vers la page du Parole Board pour la possession simple de cannabis ; l'explication « possible match = homonyme » (inventée) retirée.
12. **Nouvelle-Zélande, police vetting** : lu et ajouté (2 sources nouvelles) : https://www.justice.govt.nz/criminal-records/police-clearance/ (« There is no such document as a police clearance certificate in New Zealand » ; le vetting peut inclure tout contact avec la police) et https://www.police.govt.nz/advice-services/businesses-and-organisations/nz-police-vetting-service (agences agréées seulement ; niveau de service de 20 jours ouvrés non tenu au 22/11/2026 : 26,26 % à 20 jours, 96,34 % en 35 jours ; chiffres datés, dans les paramètres).

## Retiré ou marqué « not verified here »
- **Police certificate irlandais** : garda.ie refuse la lecture (403, certificat TLS). Le NOM du document n'était écrit que de mémoire : retiré de l'outil d'accueil, des 2 outils multi-pays et de 3 pages ; remplacé par « ask your local Garda station… not verified here ».
- **ACIC** (site injoignable) : « accredited by the ACIC » retiré ; la page dit que le site ne répond d'aucun prestataire privé.
- Phrases sans source retirées (une dizaine) : « paid in June is charged at the old rate », « a paid casual job… », « the search may stall », « some organisations cover the cost », « bring proof of the purpose », « released under the spent convictions rules of the place… », « none of them searches abroad », etc.
- **Toujours non lus, donc absents** : NSW et SA (403), QLD (page vide sans JavaScript), NT (404), ACIC (délai dépassé), garda.ie (403), Toronto (403), Ottawa (404). Calgary, OPP et Vancouver ont été lus : aucune de ces pages ne porte un tarif, rien n'a été ajouté.

## Défauts trouvés à la lecture du HTML, corrigés
- Monnaies : « $57 » à côté de « CAD 25 » sur la même page (`money()` retombait sur en-AU) → « A$57 », « CA$25 », « NZ$ ».
- Dates : « November 26, 2026 » au pied de page et « 26 November 2026 » dans le texte → jour d'abord partout.
- Reste de probatepoa.com dans `Hero.astro` : « not a court or government service » → « not a police or government service ».
- Sigle « AFP » seul sur un bouton → « Federal Police (AFP) » ; « Summary conviction / Indictment » expliqués sur les boutons ; définition de « record suspension » qui se répétait.
- Description de la page Victoria à 162 caractères → 154.

## Reste à relire par un humain
- Les pages NSW, QLD, SA, NT, ACIC et garda.ie dans un vrai navigateur (pour ajouter ces États et le certificat irlandais).
- La lecture littérale de « excluded sentence » pour une infraction sexuelle jugée en District Court (l'outil affiche une alerte).
- Les annexes 1 (CRA, Canada) et 4 (Clean Slate, « specified offences ») ne sont pas détaillées : l'outil pose la question sans lister les infractions.
- SERP géolocalisé, volumes page par page, contrôles navigateur, testeurs : phase de test.

## Défauts de factory nouveaux
4. `src/lib/format.ts` `money()` : `nf(…, 'en')` repasse par `localeDe()` et retombe sur `LOCALE_TAG` (en-AU) ; le commentaire promettait « A$ / CA$ ». Tout site multi-pays repris de probatepoa.com a le même défaut.
5. `displayDate()` avec `LANG_TAGS = {"en": "en"}` écrit la date à l'américaine au pied de page, alors que les pages passent 'en-GB'.
6. `scripts/check-sources.mjs` parcourt `reports/` : des pages officielles gardées en preuve y font remonter des centaines de liens morts, sauf dans un dossier nommé `*-brut`, `raw` ou `cache` (à dire dans le brief de relecture).

## État après relecture
`npm run build` : 27 pages, sans erreur · `npx vitest run` : 100/100 · `npm run check:statique` : rc 0 (check-sources : 26 sources, 0 morte ;
journal `reports/policecheckcost.com-check-statique-2026-11-26.log`). Sources dans les paramètres : 24 (3 ajoutées : `waVolunteer`,
`nzPoliceClear`, `nzPoliceVetting`). Aucun navigateur lancé, aucune capture, rien de déployé ; commit local seulement.
Outils de relecture laissés dans `reports/` : `fetch.sh` (page officielle → texte brut), `lire.py` (texte visible d'une page de `dist/`), `rep.py`.

## Phase de test (reprise du 2026-11-27) — VALIDÉ
- Correctif C déjà porté (de7fe4b) ; menu raccourci (bffb6e1) jamais vérifié : 1er passage → menu OK, mais `check-contraste` en échec
  (pastille « Cost » du logo, blanc sur #C96A0A = 3,78:1, 18 pages). Corrigé : `bg-flag-red-dark` (81bfe5e). Build, vitest 109/109, tsc verts.
- 2e passage `check-puis-captures.sh` : rc 0, 107 images, erreurs JS 0 (`logs/passage-tour01-reprise2.log`). Écrans des 3 cas relus : valeurs tapées et résultats attendus visibles.
- Tour 01 (`reports/test-naif-2026-11-26-tour01/`, version 81bfe5e), 3 testeurs opus lancés un par un :
  T1 Melbourne 7/6/8 · T2 Toronto 8/8/7 · T3 Cork 7/8/8 → moyennes Clarté 7,3 · Facilité 7,3 · Utilité 7,7. `check-test-naif.py` : 0 défaut.
- Aucune correction après le tour (consigne de l'éditeur) ; 22 lignes « non retenu pour ce tour » dans `synthese.md`, dont à corriger en priorité :
  phrase de FAQ cassée (page canadian-criminal-record-check), question bénévole en liste « No » par défaut, motif visa nommé de 3 façons,
  « Still disclosed… specified information » anxiogène sans explication.
- Défaut de factory : la pastille d'accent du logo (`BaseLayout.astro`, `bg-flag-red`) n'est pas contrôlée au contraste avant le navigateur ;
  une couleur d'accent claire choisie à la construction ne casse qu'au `check-contraste`, sous le verrou.

---

# Portage de la factory du 27/11 (correctifs D, D3, D4) — 2026-11-27 (brief `reports/trame-2026-11-27/BRIEF-PORTAGE-D.md`)

## Fait
- Fusion trois voies (base `banc-D/_trame` 6bc88c2, trame `_trame` d85355f) : copiés tels quels (identiques à la base
  dans le site) 13 scripts, `MiniSimAutonome`, `mini-etat`, `libelles-trame`, `Exemple.astro`, `exemple-page.ts`, tests
  25, 26c, 27, 27b, 27c. Fusionnés à la main : `MiniSim.tsx` (gardé du site : champs avant les valeurs fixées, pas de
  « Back to … », lien `official`, gris navy-700), `NumberField.tsx` (prop `placeholder`, navy-700), `PageLayout.astro`
  (sources datées du site + prop `hero`), `format.ts` (date : version trame, en-AU jour d'abord), `mini-types.ts`
  (`official` + `reponse`/`ensuite`), `mini-specs.ts` (registre `minis/` du site + cache `DEJA`). `kit.tsx` fusionné seul.
  `package.json` : check-charte, check-reste-autre-site, relever-statique en fin de `check:statique`.
- 15 specs : étape suivante par réponse (textes tirés de `reports/sources-brut/` : vicApply, vicFees, afpNpc, rcmpFees,
  rcmpChecks, rcmpVsc, pbcApply, gardaFaq, nzCleanSlate, nzOwn), `memeEnsuite` pour ie-spent ; réponse en gros sur les
  9 outils à verdict ; `decisif` sur 7 champs repliés (ca-suspension sch1/many, ie-spent adult/done, nz-clean-slate
  spec/s65/hosp) ; lignes allégées (au-fee : condition du tarif bénévole en tête, tarif appliqué et date en Détails ;
  au-wait : la ligne « que faire » devient l'étape suivante).
- Reproches du tour 01 traités : bénévole en boutons « A paid job / Unpaid volunteer work » sans valeur d'avance, posé
  AVANT le service, même clé `remember` sur au-fee et au-compare ; aide AFP / Victoria sous la question (vicApply l. 170-172) ;
  Canada : frais d'empreintes « fixés par qui prend les empreintes, non publiés par la GRC » (rcmpFees l. 38), aucun chiffre
  ajouté ; délais « 3 jours ouvrables ou moins si vos empreintes ne correspondent à aucun casier ; jusqu'à 120 si la GRC
  doit vérifier le dossier à la main » ; un seul libellé « A visa, travel or work abroad » ; phrase de FAQ cassée réparée
  (canadian-criminal-record-check) ; délai ajouté au résultat de ca-certified ; Irlande : ligne « Why » quand la
  condamnation est filtrée, « Still shown » = affaire pendante, « specified information » expliquée en Détails (gardaFaq
  l. 127, 153), « employer or organisation ».
- Non traités (pas de source lue) : Working with Children Check des États australiens ; name check contre certified check
  pour un visa (la GRC ne le tranche pas ; le site dit que l'organisme qui demande a le dernier mot).
- Aucun texte d'exemple chiffré dans les pages (résumés généraux) : pas de `<Exemple>` à poser.
- check-motcle (nouveau) : 7 chapeaux « Terme : … » réécrits en phrase.
- Contrôles : build OK, tsc 0, vitest 157/157, `check:statique` rc 0. Commit 12ba6a6.

## Navigateur et tour 02 — VALIDÉ (7,7 / 7,7 / 7,7 ; tour 01 : 7,3 / 7,3 / 7,7)
- `check-puis-captures.sh` (verrou, port auto, `--site`, `--langue=en-AU`, 3 cas `--neuf`) : rc 0, check:navigateur vert,
  108 images, erreurs JS 0, lots de 40 images (`logs/passage-tour02.log`).
- Vu à l'écran : Victoria bénévole → A$31.10, condition CVF en 1re ligne, « Next step » + page officielle, Détails replié ;
  boutons « A paid job / Unpaid volunteer work » sans valeur d'avance ; Canada visa → réponse en gros, frais d'empreintes
  « not published by the RCMP », délais en clair ; Garda → « Will not appear » en gros, « Why », « Still shown »,
  Oui / Non en boutons non enfoncés avec « Example: Yes ».
- Testeurs opus un par un : T1 8/8/7, T2 8/8/7, T3 7/7/9. `check-test-naif.py` : 0 défaut. Aucune correction après le tour.
- D6 (libellé du repli « Affiner le calcul : N autres données ») : NON porté (captures déjà dans la file du verrou).
- Test `trame-2026-11-27d` (argent d'abord), arrivé après les contrôles : essayé puis retiré (aucune correction après le
  tour). 2 échecs : which-check (NZ) « Usual wait … 90% in under a week » compté comme taux avant l'argent ; test de rendu
  « 1re ligne en valeur » qui suppose un MiniSim plus récent que celui porté (D6 ou suite). À porter au prochain tour.
- Défauts de factory : (1) Oui / Non non enfoncés avec « Example: Yes » font douter le senior que le verdict soit le sien
  (MiniSim, `choixPresse`) ; (2) césure `hyphens-auto` des lignes du résultat (« sen-tence », « or-ganisation ») ;
  (3) check-motcle du 27/11 fait échouer les chapeaux « Terme : » des sites déjà validés (7 ici, réécrits).
