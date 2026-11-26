# Plan de test — policecheckcost.com (site n° 24) — 2026-11-26

Site anglais, 4 pays (Australie, Canada, Irlande, Nouvelle-Zélande). Relu le 2026-11-26 (voir `RAPPORT-CONSTRUCTION.md`,
section « Relecture »). Jamais vu dans un navigateur : les contrôles navigateur font partie de cette phase.

## Réglages
- Dossier : `~/Documents/GitHub/a-publier/Mottalib-10M/policecheckcost.com`
- Port : **6524** (`npm run preview`, déjà réglé dans `package.json`)
- `--langue=en-AU` (LOCALE_TAG du site ; les trois testeurs lisent l'anglais)
- `--site=policecheckcost.com`
- Version à tester : `git rev-parse --short HEAD` au moment des captures (à écrire dans `version.txt`).

## Commande (sous le verrou, contrôles navigateur puis captures, un seul passage)
```
bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh \
  ~/Documents/GitHub/a-publier/Mottalib-10M/policecheckcost.com 6524 \
  ~/Documents/GitHub/a-publier/Mottalib-10M/policecheckcost.com/reports/test-naif-2026-11-26/captures \
  --langue=en-AU --site=policecheckcost.com \
  / /en/national-police-check/ /en/police-check-online/ /en/criminal-record-check/ /en/garda-vetting/ /en/police-vetting/ /en/international-police-check/ \
  --neuf '/en/national-police-check/|cliquer=#outil [data-boutons] button:has-text("Victoria Police")|choisir=#p-national-police-check-au-fee-vol=1' \
  --neuf '/en/|cliquer=#outil [data-boutons] button:has-text("Canada")|cliquer=#outil [data-boutons] button:has-text("A visa or moving abroad")' \
         '/en/canadian-criminal-record-check/|cliquer=#outil [data-boutons] button:has-text("A visa, travel or work abroad")' \
  --neuf '/en/garda-vetting/|cliquer=#outil [data-boutons] button:has-text("Minor public order")|taper=#p-garda-vetting-ie-vetting-years=9'
```

## Gestes de capture
- Les choix décisifs (pays, motif, service de police, type d'infraction, date de la première infraction) sont des boutons :
  `[data-boutons] button`, visés par leur texte (`button:has-text("…")`), dans le cadre de l'outil de tête `#outil`.
- Les oui / non sont des listes : `choisir=#<id>=0` (No) ou `=1` (Yes). Identifiants : `p-<slug>-<outil>-<champ>` pour l'outil
  de tête, `s-<slug>-1-<outil>-<champ>` pour le mini-outil du corps de page (ex. `#s-garda-vetting-1-ie-spent-years`).
- Les nombres se tapent : `taper=#p-garda-vetting-ie-vetting-years=9`, `taper=#p-apply-for-police-check-au-wait-gone=12`.
- Tant que rien n'est choisi, l'outil affiche « Choose to see your result. » : c'est voulu (pas de pays imposé).
- Les outils à verdict (oui / non) affichent « Enter your own details to see the answer. » tant que les valeurs sont celles
  de l'exemple : il faut taper ou choisir une valeur pour voir le verdict.

## Un cas complet par persona

### 1. Cœur de cible, 45 ans — Melbourne (Victoria, Australie)
Salariée de bureau, à l'aise avec son téléphone, ne connaît rien au sujet. Le club de football de son fils lui demande un
« police check » pour encadrer bénévolement les enfants le samedi. Sa question : combien, et en combien de temps ?
- Page : `/en/national-police-check/` — après `--neuf` : bouton **Victoria Police**, puis « Is it for unpaid volunteer work? » = **Yes**.
- Résultat attendu : **Victoria Police fee A$31.10** ; « Rate applied : volunteer rate » ; « Usual wait : at least 10 business
  days » ; « To get this rate : you need the Community Volunteer Fee number that Victoria Police gave the organisation or
  school » ; « Fee page last updated : 30 June 2026 » ; lien « Official page: Victoria Police → » ; puis « Compare every public provider → ».
- À dire au testeur : les captures de ce cas sont celles qui suivent le premier « téléphone neuf ».

### 2. Pressé, 24 ans — Toronto (Canada)
Très à l'aise avec les apps, ferme l'onglet s'il ne comprend pas en quelques secondes. Il part un an à l'étranger avec un
visa de travail ; le consulat demande un « police certificate ». Sa question : lequel, et combien ?
- Page 1 : `/en/` — après `--neuf` : boutons **Canada** puis **A visa or moving abroad**.
  Résultat attendu : « The check you need : **RCMP certified check (fingerprints)** » ; « Who does it : a police service or an
  RCMP-accredited fingerprinting company » ; « Official cost : CA$25 RCMP fee + fingerprinting fee » ; « Usual wait : 3 business
  days without a match, up to 120 otherwise ».
- Page 2 (même téléphone) : `/en/canadian-criminal-record-check/` — bouton **A visa, travel or work abroad**.
  Résultat attendu : « RCMP federal fee **CA$25** » ; « It will show : convictions only » ; « Plus : the fingerprinting fee… ».

### 3. Senior méfiant, 61 ans — Cork (Irlande), lit l'anglais couramment
Téléphone pour WhatsApp et la météo, lit lentement, se méfie des sites qui demandent un e-mail, ne comprend pas les sigles.
Condamné une fois par la District Court il y a 9 ans (ivresse sur la voie publique, amende payée). Sa paroisse lui demande un
Garda vetting pour aider au groupe de jeunes. Sa question : cette vieille condamnation va-t-elle apparaître ?
- Page : `/en/garda-vetting/` — après `--neuf` : bouton **Minor public order (drunk in public, threatening behaviour)**, puis
  « Years since the conviction » = **9** (les autres réponses restent : District Court Yes, 18 ou plus Yes, peine exécutée Yes,
  autre condamnation No).
- Résultat attendu : « On your vetting disclosure : **Will not appear** » ; « Still disclosed : pending prosecutions, and any
  “specified information” the Bureau holds » ; note « You do not have to tell the employer about a conviction the filter covers ».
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
