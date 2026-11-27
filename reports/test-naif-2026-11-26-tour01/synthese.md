# Synthèse — test naïf, tour 01 (policecheckcost.com, 2026-11-27)

Version testée : `81bfe5e` (voir `version.txt`). Captures : passage `check-puis-captures.sh` sorti à 0
(`logs/passage-tour01-reprise2.log`), 107 images, erreurs JS : 0. Consigne de l'éditeur : un seul tour, aucune
correction après le tour ; chaque ligne porte donc « non retenu pour ce tour », avec « à corriger » dans la raison
quand le reproche est fondé.

## Notes

| Testeur | Persona | Clarté | Facilité | Utilité |
|---|---|---|---|---|
| 1 | Sarah, 45 ans, Melbourne (bénévole, Victoria) | 7 | 6 | 8 |
| 2 | Jordan, 24 ans, Toronto (visa de travail) | 8 | 8 | 7 |
| 3 | Brendan, 61 ans, Cork (Garda vetting, vieille condamnation) | 7 | 8 | 8 |
| **Moyenne** | | **7,3** | **7,3** | **7,7** |

Aucune note sous 6, chaque moyenne ≥ 7 : seuil de l'éditeur atteint.

## Difficultés et décisions

| # | Testeur | Difficulté | Décision |
|---|---|---|---|
| 1 | T1 | « Who will run the check? » : ne sait pas choisir entre AFP et Victoria Police ; le sous-titre met « A$57 at the AFP » en avant | non retenu pour ce tour — à corriger : une ligne d'aide sous la question (police de son État pour les bénévoles) |
| 2 | T1 | Question bénévole en liste réglée sur « No » : risque de voir A$91.50 au lieu de A$31.10 | non retenu pour ce tour — à corriger : deux boutons « Paid job / Volunteer », sans valeur par défaut, avant le choix du service |
| 3 | T1 | « at least 10 business days » sans maximum ni rappel de l'AFP plus rapide | non retenu pour ce tour — à corriger : ligne « Need it faster? AFP… » ; aucun maximum inventé sans source |
| 4 | T1 | Rien pour l'Australie dans « With children » ni dans l'encadré « Applying for work with children? » | non retenu pour ce tour — à corriger avec source (Working with Children Check des États, non lue à ce jour) |
| 5 | T1 | Condition du numéro de bénévole (Community Volunteer Fee number) noyée dans la carte | non retenu pour ce tour — à corriger : la remonter sous le prix |
| 6 | T1 | Accueil : quatre pays et « old conviction » en tête, le cas courant n'est pas mis en avant | non retenu pour ce tour — choix de structure multi-pays, à revoir avec le menu |
| 7 | T1, T3 | Textes sous les outils longs et pleins de jargon (« spent », « disclosable court outcomes », « section 14A », « relevant work ») | non retenu pour ce tour — à corriger : trois puces courtes, détail dans le repli |
| 8 | T1 | Page 04 : l'exemple affiché (« paid job, AFP A$57 ») va contre son cas | non retenu pour ce tour — à corriger avec le point 2 |
| 9 | T2 | Prix total inconnu : « CA$25 RCMP fee + fingerprinting fee » sans ordre de grandeur | non retenu pour ce tour — à corriger : dire qui fixe le prix des empreintes ; aucun montant sans source |
| 10 | T2 | « without a match » incompris, « up to 120 » inquiétant sans conseil | non retenu pour ce tour — à corriger : reformuler (« if the RCMP must check your file by hand ») et « apply early » |
| 11 | T2 | Le résultat ne fait pas le lien avec « police certificate », le mot du consulat | non retenu pour ce tour — à corriger : une ligne sous le résultat visa |
| 12 | T2 | Pas d'étape suivante sous le résultat (seul lien : « Every check, country by country → ») | non retenu pour ce tour — à corriger : lien vers la page fingerprints / où se faire prendre les empreintes |
| 13 | T2 | Phrase de FAQ cassée sur la page Canadian certified check (11-suite2) | non retenu pour ce tour — à corriger en priorité (défaut de texte) |
| 14 | T2 | Même motif nommé de trois façons (« A visa or job abroad », « A visa or moving abroad », « A visa, travel or work abroad ») | non retenu pour ce tour — à corriger : un seul libellé |
| 15 | T2 | Le délai disparaît du résultat sur la page 11 | non retenu pour ce tour — à corriger : ligne « Usual wait » |
| 16 | T2 | Doute « name check » contre « certified check » pour un visa | non retenu pour ce tour — à trancher seulement sur source officielle (RCMP / IRCC) |
| 17 | T3 | « Still disclosed: … specified information » fait peur sans dire si cela le concerne | non retenu pour ce tour — à corriger : mots simples, sans affirmer ce que la loi ne dit pas |
| 18 | T3 | Le verdict ne dit pas pourquoi la condamnation est filtrée | non retenu pour ce tour — à corriger : ligne « Why: … » sous le verdict |
| 19 | T3 | Pas de « et maintenant ? » pour un bénévole ; le texte dit « employer » | non retenu pour ce tour — à corriger : « employer or organisation », étape e-vetting expliquée |
| 20 | T3 | Valeurs pré-remplies non signalées ; « Choose the type » dans un résultat vide | non retenu pour ce tour — à corriger : dire « answers below are pre-filled, check them » |
| 21 | T3 | Sigles et termes non expliqués (« e-vetting », « vetting disclosure ») | non retenu pour ce tour — à corriger avec le point 7 |
| 22 | T3 | Le nom « Police Check Cost » laisse croire à un service de police payant | non retenu pour ce tour — nom de domaine choisi ; la mention « Independent site, not a police or government service » est au premier écran |
