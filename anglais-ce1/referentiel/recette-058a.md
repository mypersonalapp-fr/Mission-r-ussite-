# MR-ANG-058A — État au 29/12/2026

## Inventaire de l'ancien anglais (lecture seule)

Base `main` examinée : `1a81c70a0280cb6782590ad5ab09817ba38b896b`. Le menu de culture générale (`index.html`, `QGR`, rubrique Anglais) propose cinq sous-rubriques. L'anglais n'est pas absent :

| Source constatée | Contenu inventorié |
|---|---|
| `mr-quiz.js`, `ang-1` à `ang-18` | 18 missions historiques : monuments et Angleterre, jeux, alphabet/épellation, vocabulaire, vie quotidienne et présentation ; 282 étapes dont 43 enseignements, 215 choix, 14 constructions et 10 associations |
| `index.html`, `ang-ev`, `ang-sy` | 2 entrées supplémentaires pour vocabulaire et jeu de syllabes |
| `mr-voc-en-data.js` | 15 groupes réellement présents, malgré le libellé ancien « 14 thèmes », 180 fiches et 90 items de quiz (comptage du tableau JavaScript). 125 noms de fichiers image principaux référencés ne sont pas présents sous `img/en/` ; la présence d'un emoji ou d'une autre ressource de secours doit être distinguée d'une illustration 3D vérifiée. |
| `mr-en.js` | 5 collections couleurs/nombres (11 couleurs, 1–10, 11–20, dizaines, 21–99 hors dizaines), 1 coloriage ; 4 modes d’exercices et cartes, voix de synthèse navigateur en-GB débit 0,8 |
| `mr-voc-en.js`, `mr-sy.js` | moteur fiches/jeu, transcription approximative en français et audio synthétisé ; dépendances `index.html`, état `save`, `mr-voce-done`, `fe_...`, `ang-sy` |

Ces chiffres sont des inventaires de composants différents ; ils ne sont pas additionnables en « niveaux » du nouveau parcours. La dominance des QCM, l'écrit prioritaire dans plusieurs jeux et la phonétique francisée sont des écarts de conception à traiter. Les sources ne montrent pas un moteur complet d'interaction orale adaptative ni une validation vocale fiable. Cela ne prouve pas qu'aucune activité orale n'existe dans l'ancien anglais. Les contenus de culture (Angleterre) demandent une diversification au-delà des monuments britanniques. Aucun fichier/image/acquis existant supprimé.

## Grille des 28 références

« Conception prête » signifie que le livrable du référentiel est consultable dans ce dossier. « Réalisé » signifie une vérification concrète de 058A ; pas d'implémentation B–N. Les contenus réellement jouables et la validation exhaustive des compétences par un enseignant restent à réaliser.

| Référence | Livrable / preuve | État |
|---|---|---|
| 058A-01 | BO 2020, Éduscol CE1 2026–27 et arrêté 2026 art. 3, sources datées dans README et `competences.json` | Vérification réalisée |
| 058A-02 | 16 objectifs centraux (écoute, expression, interaction, médiation, phonologie, lexique et structures); 2 objectifs écrits en appui/option | Conception prête, pas certification |
| 058A-03 | Oral observable et cap A1 du cycle ; objectifs thématiques `themes.json` | Conception prête |
| 058A-04 | L01–L03, compréhension d'histoire, information, consigne-action | Conception prête |
| 058A-05 | S01–S03, reproduction, récit, présentation et description | Conception prête |
| 058A-06 | I01–I04 + M03 : échanges, souhaits, clarification et coopération | Conception prête |
| 058A-07 | R01 : écrit bref en appui facultatif de l'oral, approfondissement non bloquant | Conception prête |
| 058A-08 | W01 : trace écrite et écriture avancée, non exigée pour oral | Conception prête |
| 058A-09 | V01 et 30 contextes, modèles contextualisés | Conception prête |
| 058A-10 | P01 et cahier phonologique, architecture (contrastes, rythme, intonation), pas audio produit | Conception prête |
| 058A-11 | G01 : structures mémorisées à l'oral ; analyse explicite facultative | Conception prête |
| 058A-12 | M01–M03, variété culturelle et coopération ; thèmes 29/30 | Conception prête |
| 058A-13 | `themes.json`, 30 thèmes numérotés | Réalisé, test des IDs |
| 058A-14 | Graphe explicite par thème et indépendance avancé/extension | Réalisé, test topologique |
| 058A-15 | Ordonnancement annuel des thèmes, rituels et bilans | Conception prête |
| 058A-16 | `periodes.json`, 5 périodes et 30 entrées scolaires uniques | Réalisé, test de couverture |
| 058A-17 | 30 objectifs scolaires et distinction contexte central/extension | Conception prête |
| 058A-18 | 30 objectifs avancés spécifiques, chacun associé à son scolaire | Conception prête, test correspondances |
| 058A-19 | Méthodes : simulation, écoute, manipulation, jeu de rôle et rappel | Conception prête |
| 058A-20 | Contrat d'interaction (listen-action, oral-task, séquence, etc.) | Conception prête, activités B–K à créer |
| 058A-21 | Cahier audio normal/ralenti, accent, contrôle qualité, alternative micro, confidentialité | Conception prête, tests appareils/voix à faire |
| 058A-22 | Épreuves neuves, seuil 90 %, oral réel/validation accompagnée, bilans | Conception prête, moteur à créer |
| 058A-23 | Typologie d'erreurs, correction et banques renouvelées | Conception prête |
| 058A-24 | Rappels J+1/3/7/14/30 adaptables | Conception prête |
| 058A-25 | DA existante, 3D fixe, accessibilité et navigation | Conception prête ; images et tests visuels nouveaux à faire |
| 058A-26 | 17 dossiers, contrats versionnés, aucun import runtime | Réalisé pour structure + test |
| 058A-27 | Branche isolée, diff limité à `anglais-ce1/`, aucun commit sur main | Réalisé pour ce lot ; tests non-régression à répéter en N |
| 058A-28 | Grille présente, référence officielle contrôlée, référentiel structuré | **À valider** ; aucune publication ni déclaration de conformité intégrale du futur programme |

## Limites et suite

Le test de structure vérifie 18 objectifs, dont 16 centraux ; couverture interne via 30 thèmes, 30 couples scolaire-avancé et 5 périodes, et absence de dépendances avancées vers le scolaire. Ces objectifs ne sont pas un comptage officiel des compétences. La validation humaine du contenu des futurs cours, l'exactitude de toutes les productions, l'écoute sur appareil physique, l'adaptativité et la recette du futur programme ne sont pas démontrées en 058A. Les 30 thèmes sont des propositions éditoriales et les deux parcours demeurent indépendants. Étape suivante 058B : créer phonologie, activités orales et support audio réel, puis tester sur un échantillon de voix ordinaires/adultes autorisées avant toute étude impliquant des enfants. Le chantier mathématiques reste indépendant.

### Vérification navigateur de l’accès utilisateur historique

`PLAYWRIGHT_CHROMIUM_EXECUTABLE=/tmp/chromium python anglais-ce1/tests/check-legacy-entry.py` : **PASS 390 px et 428 px**. Parcours réel accueil → culture générale → anglais → cinq rubriques → quelques mots → six collections/jeux → couleurs → 11 mots; marqueurs d’acquis fictifs en français, mathématiques et anglais conservés. Le test ouvre le code historique local, pas un nouveau programme ou un compte réel. Aucun test auditif sur iPhone physique n'est déclaré.
