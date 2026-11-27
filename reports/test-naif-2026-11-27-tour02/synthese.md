# Synthèse — test naïf, tour 02 (policecheckcost.com, 2026-11-27)

Version testée : `12ba6a6` (voir `version.txt`), factory du 27/11 portée (D, D3, D4 ; D6 non porté). Captures : passage
`check-puis-captures.sh` sorti à 0 (`logs/passage-tour02.log`), 108 images, erreurs JS : 0, un lot de 40 images par
testeur. Testeurs `opus` lancés un par un. Consigne de l'éditeur : un seul tour, aucune correction après le tour ;
chaque ligne porte donc « non retenu pour ce tour », avec « à corriger » quand le reproche est fondé.

## Notes

| Testeur | Persona | Clarté | Facilité | Utilité |
|---|---|---|---|---|
| 1 | Sarah, 45 ans, Melbourne (bénévole, Victoria) | 8 | 8 | 7 |
| 2 | Jordan, 24 ans, Toronto (visa de travail) | 8 | 8 | 7 |
| 3 | Brendan, 61 ans, Cork (Garda vetting, vieille condamnation) | 7 | 7 | 9 |
| **Moyenne** | | **7,7** | **7,7** | **7,7** |

Tour 01 : 7,3 / 7,3 / 7,7. Aucune note sous 6, chaque moyenne ≥ 7 : seuil atteint, notes gardées ou améliorées.

## Difficultés et décisions

| # | Testeur | Difficulté | Décision |
|---|---|---|---|
| 1 | T1 | Sans numéro de bénévole, quel prix ? Le tarif standard A$91.50 n'est pas dans le résultat | non retenu pour ce tour — à corriger : ligne « Without that number: A$91.50 » (vicFees déjà lu) |
| 2 | T1 | « at least 10 business days » : un minimum, pas de date | non retenu pour ce tour — aucun maximum publié par Victoria Police ; « apply early » possible, aucun délai inventé |
| 3 | T1 | Accueil : « Volunteering » ou « Work with children » ? son cas est les deux | non retenu pour ce tour — à corriger : libellé « Volunteering (including with children) » |
| 4 | T1 | Encart « with children » sans l'Australie (Working with Children Check) | non retenu pour ce tour — aucune source WWCC lue ; à traiter seulement sur source officielle |
| 5 | T1 | Chapeau « A$57 at the AFP » lu avant son prix | non retenu pour ce tour — à corriger : chapeau sans prix, ou les deux tarifs |
| 6 | T1 | Phrase coupée « fees increase from 1 … » et date du 30 June 2026 | non retenu pour ce tour — capture coupée ; la phrase cite la source (hausse chaque 1er juillet), à relire |
| 7 | T1 | « Who will run the check? » : l'aide vient sous les boutons | non retenu pour ce tour — aide déjà ajoutée à ce tour ; question par lieu à étudier |
| 8 | T1 | Mention de mémoire « We keep your choice… » au milieu du résultat | non retenu pour ce tour — composant de la factory |
| 9 | T2 | Coût total des empreintes inconnu | non retenu pour ce tour — la GRC ne publie pas ce prix ; aucun chiffre sans source (règle de rigueur) |
| 10 | T2 | « up to 120 » sans conseil | non retenu pour ce tour — à corriger : « about 6 months, apply early » dans la ligne (l'étape suivante le dit déjà sur l'accueil) |
| 11 | T2 | Pourquoi empreintes plutôt qu'une vérification par nom pour un visa | non retenu pour ce tour — non tranché par la source RCMP lue ; le site renvoie à l'organisme qui demande |
| 12 | T2 | Quatre noms pour le même certificat | non retenu pour ce tour — à corriger : un seul nom « RCMP certified criminal record check (fingerprints) » |
| 13 | T2 | Page « Police certificate for abroad » cachée ; « Or go straight to » pas l'air cliquable | non retenu pour ce tour — à corriger : lien dans le résultat visa, liens soulignés |
| 14 | T2, T3 | « National police check » sans « Australia » dans le titre | non retenu pour ce tour — à corriger (titres et H1, attention check-snippets) |
| 15 | T2 | FAQ de l'accueil ouverte sur un prix australien | non retenu pour ce tour — à corriger : réponse qui commence par « It depends on the country » |
| 16 | T2 | « Where is the check from? » ambigu | non retenu pour ce tour — à corriger : « Which country’s police check do you need? » |
| 17 | T3 | Oui / Non non enfoncés avec « Example: Yes » : le verdict est-il le sien ? | non retenu pour ce tour — comportement de la factory (D) ; à signaler à la factory |
| 18 | T3 | « Still shown… specified information » inquiète encore | non retenu pour ce tour — à corriger : phrase courte dans la ligne, sans « rare » (non sourcé) |
| 19 | T3 | Accroche « Cost » de l'accueil hors sujet pour une vieille condamnation | non retenu pour ce tour — nom de domaine ; lien « Worried about an old conviction? » à rendre plus voyant |
| 20 | T3 | Sigles AFP, WA, RCMP, « section 14A » | non retenu pour ce tour — à corriger : développer à la première occurrence |
| 21 | T3 | « Why » trop compact, césure « sen-tence » | non retenu pour ce tour — à corriger : phrase simple ; césure de la factory (`hyphens-auto` des lignes) |
| 22 | T3 | « work with children » : le bénévolat est-il inclus ? | non retenu pour ce tour — à corriger : « paid or volunteer work » (NVB Act : « relevant work or activities ») |
| 23 | T3 | « Garda vetting (Ireland) » deux fois dans le menu | non retenu pour ce tour — à corriger : libellé distinct sous « Old conviction » |
