# MR-FR-057 — Nettoyage contrôlé de l'ancien français CE1

## Périmètre et sauvegarde
- Base vérifiée : `9e081202ad823493fc038b79680c46211c26af3a` (main avant suppression).
- Sauvegarde distante intacte : [backup-mr-fr-057-20261228](https://github.com/mypersonalapp-fr/Mission-r-ussite-/tree/backup-mr-fr-057-20261228).
- Copie locale de l'arbre Git : `MR-FR-057-backup-9e08120.tar.gz`, SHA-256 `ebf027d2ae38442652597ff758c03979ba068edc6c152cafcc22d5e4680f953f`. Tag local `mr-fr-057-local-before-9e08120`.
- Développement dans la branche candidate isolée. Publication autorisée : `main` avancé sans forçage vers le commit testé `abd0a8b64f3eb3a08f29e98c69b2aad9bdf0257f` le 28/12/2026.
- Retour arrière code : repartir de la branche de sauvegarde ou annuler les commits MR-FR-057 par `git revert` après intégration. Ne pas effacer les données utilisateur et ne pas restaurer d'anciennes sauvegardes de progression.

## Inventaire et suppression réelle
L'inventaire des missions de l'ancien moteur M a été réalisé dans Chromium avant et après, avec marquage des matières. Comparaison : **756 → 499 modules**, **257 identifiants supprimés**, aucun ajouté. Il ne s'agit pas des 552 niveaux numériques du nouveau français. Réduction réelle de 1 440 753 octets sur index, mr-quiz.js, mr-pres.js et mr-imp.js.

Suppression ciblée par nœuds AST JavaScript (objets de mission avec ID explicite et étapes uniques, pas de suppression globale par préfixe) : 264 définitions de missions, incluant une partie remplacée ou redéfinie historiquement ; 19 entrées de mini-questions, 52 entrées d'extensions par mission, 213 correspondances MAP devenues orphelines. Les ID historiques restent dans un manifeste de redirection (sans leçon, note ni question) afin de conserver les clés de progression et reprendre vers le nouveau cursus. Les anciennes clés et erreurs ne sont pas réattribuées arbitrairement à de nouveaux acquis.

Inventaire détaillé et preuve après comparaison navigateur : [recette/mr-fr-057-inventory.json](recette/mr-fr-057-inventory.json). **479 modules protégés comparés intégralement par ID, drapeaux pédagogiques et nombre d'étapes**, identiques. Le test compare également la liste complète des compétences annuelles et les banques de chronométrage, les 25 réseaux de mots et les 20 séances de fluence historiques.

## Éléments explicitement conservés
- Nouveau français : 220 mini-leçons fondamentales ×2 (440), 14 lecture ×2 (28), 16 écriture ×2 (32), 12 vocabulaire ×2 (24), 14 oral ×2 (28) = **276 scolaires + 276 avancés = 552**. Identifiants, titres, périodes, équivalences scolaire/avancé et dépendances restent identiques à la baseline.
- Données des nouveaux modules D/E/F/G et bilans H, carnet J, évaluations, corrections, remédiations : fichiers de banques inchangés. Fondamentaux : seuls les accès, le calcul d'affichage des nouveaux acquis et la compatibilité de reprise changent ; les générateurs et les banques sont conservés.
- CP/CE2, maths, arts/culture, logique, jeux, images, sons, animations, navigation commune : conservés.
- `BANK.conjug` et données qui l'alimentent : utilisés par le défi chrono commun ; vieux cours correspondants non accessibles comme parcours CE1. `MRVD`, fichiers vocabulaire historiques, réseaux : utilisés par CP, jeux et nouveau lexique ; ne pas les supprimer. `FLD` est nécessaire aux 20 séances de mots déjà existantes, accessibles depuis nouveau module Lecture. `MRREM` et références à l'historique restent nécessaires au suivi partagé et aux maths ; les demandes de reprise française CE1 dirigent vers le nouveau programme.
- Données personnelles : aucun reset, migration destructive, `localStorage.clear()`, suppression d'acquis ou changement des clés de progression. Tests uniquement sur profils fictifs. L'ancienne progression reste stockée et les étoiles historiques sont prises en compte selon leur catégorie d'origine ; elle n'est pas automatiquement convertie en validation de nouveaux niveaux différents. Aucun indice d'aventure neuf n'est déclenché par les anciens acquis déjà présents du nouveau programme.
- Les contenus illustrés distincts/histoires ne sont pas supprimés par hypothèse. Le module Histoires reste fonctionnel sans exposer les anciens parcours français dans les nouveaux menus.
- `mr-imp.js` est le seul fichier pédagogique entièrement obsolète après retrait de ses trois cours CE1 (cj-5, cj-6, det-cah) : fichier et chargement supprimés. `mr-pres.js` reste chargé car il fournit trois cours CP.

## 15 actions
| Réf. | État et preuve |
|---|---|
| 057-01 | Inventaire statique des définitions/références et inventaire dynamique M (756 modules) ; dépendances CP/CE2, math, chrono, lexique, lecture, suivi. mr-imp.js entièrement obsolète après retrait des cours reformulés ; les autres fichiers partagés sont préservés. |
| 057-02 | Sauvegarde distante au SHA initial et archive vérifiée. |
| 057-03 | 257 missions historiques remplacées retirées du moteur (264 définitions). |
| 057-04 | Étapes d'entraînement et bilan historiques propres aux missions retirées supprimées avec leurs objets. |
| 057-05 | 19 mini-banque par mission, 52 extensions et 213 clés de correspondance retirées ; banques communes maintenues. |
| 057-06 | Menu français historique et menu conjugaison parallèle supprimés ; anciennes entrées Lecture/Lexique/Oral supprimées. |
| 057-07 | Fonctions d'interface exclusives au vieux menu et contournement `bypass` supprimés. Fonctions communes préservées. |
| 057-08 | Styles exclusifs embarqués dans le menu conjugaison supprimés en même temps ; styles génériques des widgets et animations conservés. |
| 057-09 | Unification des accès CE1 : Conjugaison vers domaine actuel, Lecture/Lexique vers leurs parcours actuels ; reprise ancienne et remédiation dirigées vers domaine actuel sans perte d'acquis. |
| 057-10 | Pas de service worker ou suppression globale du cache : jeton `057-20261228` appliqué exclusivement aux sept scripts modifiés et toujours chargés ; le huitième, mr-imp.js, est retiré du chargement. Aucune modification de `localStorage`. |
| 057-11 | Inventaire annuel de 552 identique, comparatif des 479 missions protégées, banques de chrono, lexique et fluence ; 9 audits Node. |
| 057-12 | Test profils fictifs : validation existante scolaire/avancé, ancien acquis, ancienne reprise, progression math, historique remédiation, autre profil, survivent à accès et rechargement. |
| 057-13 | Recette locale : **552/552 niveaux validés (276 + 276), 10 200 réponses via les contrôles rendus**, après fractionnement du navigateur en petits lots ; acquis persistants après réouverture. Preuve JSON. Le navigateur local avait chargé la candidate initiale avant les derniers ajustements d’accès et retrait final de mr-imp.js, sans modification des 552 contenus ; la candidate finale exacte a ensuite réussi la [recette GitHub 52330035971](https://github.com/mypersonalapp-fr/Mission-r-ussite-/actions/runs/52330035971), 552/552 et 10 200 réponses supplémentaires. |
| 057-14 | Recette navigateur comparative finale exacte, routes CP/CE2, autres matières et retour Accueil réussis. 9 audits statiques PASS ; recettes 055A-BIS, C, D, E, F, G, H, reset et pull-refresh réussies (D/E relancées après correction). La recette historique et la job 057 dédiée ont toutes deux réussi sur le code final exact. |
| 057-15 | Publié et vérifié le 28/12/2026 : huit ressources publiques identiques au commit testé ; le fichier supprimé `mr-imp.js` renvoie HTTP 404. |

## Compatibilité des branches parallèles (aucune fusion)
`git merge-tree --write-tree --messages` :
- `mr-fr-055j-bis-lecons` (`ea7323e7025ede62b386330d13511d36639214c2`) : conflits index.html, mr-niveaux.js, tests/mr-fr-055f-audit.cjs et tests/mr-fr-055g-audit.cjs.
- `mr-ui-nav-002` (`38d1cadccbd3986dbc23ed624c7eed46243a6361`) : conflits index.html et les deux audits de cache.
- Résoudre en conservant les modifications des mini-leçons et navigation déjà préparées, les nouvelles redirections MR-FR-057 et un jeton de cache coordonné. Ne pas réintroduire les anciens accès. Les outils de conflit n'ont écrit aucun changement dans l'arbre de travail.


## Résultats locaux de recette (profil fictif)
- [Inventaire comparatif de la candidate finale](recette/mr-fr-057-inventory.json).
- [Recette locale des 552 niveaux](recette/mr-fr-057-552-local.json) : 8 800 réponses fondamentaux, 560 lecture, 320 écrit, 240 lexique et 280 oral = 10 200 réponses. Les 552 validations sont obtenues par interaction navigateur, pas par injection des validations. Réponses et observations adultes de test simulées ; aucun jugement ni donnée de Miguel.
- Première exécution en une seule évaluation JavaScript interrompue par un crash de Chromium : non comptabilisée. Fractionnement par niveau : succès.
- Le test 055D/E initial a révélé un indice d'aventure parasite lors du retour à Accueil ; correction des étoiles historiques, puis les deux recettes ont réussi. Smoke explicite de retour Accueil après 276 acquisitions fictives : accès Maths, Histoires, Culture générale et Jeux.
- Tests historiques en local réussis : 055A-BIS 2 240 réponses, C 2 600, D 812 (reprises comprises), E 416 réponses + 32 reprises + décisions adultes simulées, F 336 + réseaux, G 392, H bilans, réinitialisation et rechargement tactile. Les suites 055I/J complètes ont réussi dans la CI finale.
- La job GitHub dédiée 057 utilise Chrome du runner si aucun chemin d'exécutable local n'est fourni, et charge la baseline exacte via second checkout.

## Vérification de production
- [Application officielle](https://mypersonalapp-fr.github.io/Mission-r-ussite-/), commit applicatif testé `abd0a8b64f3eb3a08f29e98c69b2aad9bdf0257f`, [recette complète GitHub](https://github.com/mypersonalapp-fr/Mission-r-ussite-/actions/runs/52330035971) : deux jobs réussis.
- Téléchargement sans cache : empreinte Git identique pour `index.html`, `mr-quiz.js`, `mr-niveaux.js`, `mr-ecriture-055e.js`, `mr-lecture-055d.js`, `mr-vocab-055f.js`, `mr-oral-055g.js`, `mr-pres.js`. `mr-imp.js` retiré du site (HTTP 404). Aucun changement des données réelles.
- Les tests utilisent des profils fictifs et ne certifient pas la maîtrise réelle de l'enfant. Les autres branches restent indépendantes.
