# Plan de test — policecheckcost.com (site n° 24) — 2026-11-26

Site anglais, 4 pays (Australie, Canada, Irlande, Nouvelle-Zélande). Relu le 2026-11-26 (voir `RAPPORT-CONSTRUCTION.md`,
section « Relecture »). Jamais vu dans un navigateur : les contrôles navigateur font partie de cette phase.

## Réglages
- Dossier : `~/Documents/GitHub/a-publier/Mottalib-10M/policecheckcost.com`
- Port : **6524** (`npm run preview`, déjà réglé dans `package.json`)
- `--langue=en-AU` (LOCALE_TAG du site ; les trois testeurs lisent l'anglais)
- `--site=policecheckcost.com`
- Version à tester : `git rev-parse --short HEAD` au moment des captures (à écrire dans `version.txt`).

## Commande (tour 02, 2026-11-27, factory D + D3 + D4 portée ; sous le verrou, un seul passage)
```
bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh --sans-statique \
  ~/Documents/GitHub/a-publier/Mottalib-10M/policecheckcost.com auto \
  ~/Documents/GitHub/a-publier/Mottalib-10M/policecheckcost.com/reports/test-naif-2026-11-27-tour02/captures \
  --langue=en-AU --site=policecheckcost.com \
  / /en/national-police-check/ /en/police-check-online/ /en/criminal-record-check/ /en/garda-vetting/ /en/police-vetting/ /en/international-police-check/ \
  --neuf '/en/national-police-check/|cliquer=#outil [data-boutons] button:has-text("Unpaid volunteer work")|cliquer=#outil [data-boutons] button:has-text("Victoria Police")' \
  --neuf '/en/|cliquer=#outil [data-boutons] button:has-text("Canada")|cliquer=#outil [data-boutons] button:has-text("A visa, travel or work abroad")' \
         '/en/canadian-criminal-record-check/|cliquer=#outil [data-boutons] button:has-text("A visa, travel or work abroad")' \
  --neuf '/en/garda-vetting/|cliquer=#outil [data-boutons] button:has-text("Minor public order")|taper=#p-garda-vetting-ie-vetting-years=9'
```

## Gestes de capture (factory du 27/11)
- Tous les choix de 5 options au plus sont des boutons `[data-boutons] button` (`[data-choix=<valeur>]`), visés par leur
  texte dans le cadre de l'outil de tête `#outil` ; les Oui / Non aussi : aucun n'est enfoncé tant que le lecteur n'a pas
  choisi, « Example: No » est écrit dessous.
- Australie : la première question est « Is the check for a paid job or for volunteering? » (boutons « A paid job » /
  « Unpaid volunteer work », sans valeur d'avance, retenue d'une page à l'autre) ; puis le service de police.
- Les nombres se tapent : `taper=#p-garda-vetting-ie-vetting-years=9`.
- Un même motif « A visa, travel or work abroad » sur l'accueil et les deux outils canadiens.

## Un cas complet par persona

### 1. Cœur de cible, 45 ans — Melbourne (Victoria, Australie)
Salariée de bureau, à l'aise avec son téléphone, ne connaît rien au sujet. Le club de football de son fils lui demande un
« police check » pour encadrer bénévolement les enfants le samedi. Sa question : combien, et en combien de temps ?
- Page : `/en/national-police-check/` — après `--neuf` : bouton **Unpaid volunteer work**, puis bouton **Victoria Police**.
- Résultat attendu : **Victoria Police fee A$31.10** ; « To get this rate : you need the Community Volunteer Fee number… » ;
  « Usual wait : at least 10 business days » ; « Next step : Get the volunteer details from the organisation first, then
  apply. Official page: Victoria Police → » ; « Details » replié (tarif appliqué, date de la page des frais).
- À dire au testeur : les captures de ce cas sont celles qui suivent le premier « téléphone neuf ».

### 2. Pressé, 24 ans — Toronto (Canada)
Très à l'aise avec les apps, ferme l'onglet s'il ne comprend pas en quelques secondes. Il part un an à l'étranger avec un
visa de travail ; le consulat demande un « police certificate ». Sa question : lequel, et combien ?
- Page 1 : `/en/` — après `--neuf` : boutons **Canada** puis **A visa, travel or work abroad**.
  Résultat attendu : en gros **RCMP certified check (fingerprints)** ; « Official cost : CA$25 RCMP fee + the fee of whoever
  takes your prints (each sets its own; not published by the RCMP) » ; « Usual wait : 3 business days or less if your prints
  match no record; up to 120 if the RCMP must check your file by hand » ; « Next step : Book your fingerprints… Apply early. ».
- Page 2 (même téléphone) : `/en/canadian-criminal-record-check/` — bouton **A visa, travel or work abroad**.
  Résultat attendu : « RCMP federal fee **CA$25** » ; « Plus : the fee of whoever takes your prints… » ; « It will show :
  convictions only » ; « Usual wait » ; « Next step : Book your fingerprints… → Where to get fingerprinted (RCMP) ».

### 3. Senior méfiant, 61 ans — Cork (Irlande), lit l'anglais couramment
Téléphone pour WhatsApp et la météo, lit lentement, se méfie des sites qui demandent un e-mail, ne comprend pas les sigles.
Condamné une fois par la District Court il y a 9 ans (ivresse sur la voie publique, amende payée). Sa paroisse lui demande un
Garda vetting pour aider au groupe de jeunes. Sa question : cette vieille condamnation va-t-elle apparaître ?
- Page : `/en/garda-vetting/` — après `--neuf` : bouton **Minor public order (drunk in public, threatening behaviour)**, puis
  « Years since the conviction » = **9** (les autres réponses restent : District Court Yes, 18 ou plus Yes, peine exécutée Yes,
  autre condamnation No).
- Résultat attendu : en gros **Will not appear** ; « Why : one District Court conviction… the law filters it out » ; « Still
  shown : any court case still pending… (and “specified information”, explained in Details…) » ; étape suivante (formulaire
  d'invitation, copie de la divulgation) ; note « …the employer or organisation… ».
- À vérifier sur ses captures : aucun champ ne demande nom, e-mail ou téléphone ; la mention « Independent site, not a police
  or government service » est visible au premier écran.

## À relire soi-même avant de lancer les testeurs
- Les trois captures de résultat ci-dessus (une image vide ou le mauvais écran fausse tout le test).
- L'en-tête à 1 024 px (4 rubriques + liste « Your country ») : jamais vérifié dans un navigateur.
- Les libellés longs des boutons de `/en/garda-vetting/` et de `/en/police-information-check/` sur un écran de téléphone.
- Les montants : « A$ » pour l'Australie, « CA$ » pour le Canada (corrigé à la relecture ; avant : « $57 » à côté de « CAD 25 »).

## Après les captures
Trois agents neufs (un par persona, consigne commune du modèle `_trame/test-naif/PROMPT-TESTEURS-MODELE.md`), rapports dans
`reports/test-naif-2026-11-26/testeur-{1,2,3}.md`, `version.txt`, `synthese.md`, puis `python3 ~/Documents/GitHub/_trame/check-test-naif.py .`.
