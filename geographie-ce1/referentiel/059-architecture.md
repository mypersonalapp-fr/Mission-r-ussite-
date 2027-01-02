# MR-GEO-059 — Géographie et découverte du monde CE1 (TEST)

## Référentiel et périmètre
Pour le CE1 2026–2027, le programme antérieur « Questionner le monde – Questionner l’espace et le temps » reste en vigueur. L'arrêté du 22 mai 2026 (BO n°22) introduit l'histoire-géographie en CE1 à la rentrée 2027–2028. On vise les repères spatiaux, la manipulation de cartes et globes, les représentations du proche au lointain, les modes de vie et les paysages. La découverte des pays, monuments, cultures et de l'espace approfondit ces attendus ; elle ne remplace ni les sorties, ni l'enseignement de classe. Cinq périodes, séances courtes, parcours scolaire et approfondissement facultatif (9/10 sur activités objectives, pas de chronomètre ni d'obligation de micro). L'enfant peut consulter les mini-leçons librement.

Sources : [Éduscol cycle 2](https://eduscol.education.gouv.fr/4770/ressources-d-accompagnement-pour-questionner-l-espace-et-le-temps-histoire-geographie-au-cycle-2), [BO n°22, 2026](https://www.education.gouv.fr/bo/2026/Hebdo22/MENE2608631A), [repères de fin de cycle](https://eduscol.education.gouv.fr/media/100143/download?attachment=#page=12).

## Audit du code publié (base a1bc6f7d13dff8626802afa1e3ed3380d99a4c99)
- `index.html` : 194 identifiants de pays uniques du référentiel CT, cartes WMAP et drapeaux FLG, 5 régions (Afrique, Amérique, Asie, Europe, Océanie). Les fiches pays et le jeu des drapeaux fonctionnent déjà ; ce total est celui du catalogue, pas une définition universelle du nombre d'États.
- 9 missions existantes en culture générale, dont « Les paysages », « Ma ville, mon village », « La France et le monde », « La Terre, le Soleil et la Lune », « Les déchets », « Protéger la nature », « L'eau et les phénomènes naturels » et deux bilans. Elles ne sont ni effacées ni renommées ; éviter des copies et réutiliser les acquis lorsque pertinent sans convertir automatiquement les scores en validation nouvelle.
- `monde/monde-anglophone.js` : 13 fiches communes. `monde/passeport-mondial.js` : passeport unique par ISO et par profil, drapeaux et anglais séparés. En 059B/059C, enrichir les fiches par ISO, vérifiées et sourcées, sans modifier la culture anglophone. En 059I, ajouter les acquis géographiques au passeport unique sans inventer des tampons rétrospectifs ni créer un deuxième passeport.
- Anomalies : pas de véritable entrée géographie CE1, pas de séquence systématique à partir du globe, pas de référentiel progressif des autres thèmes. La carte historique WMAP du jeu des pays ne présente aucun pays en Antarctique ; cela ne signifie pas que le continent n'existe pas. 059A utilise un fond terrestre indépendant Natural Earth (avec Antarctique), uniquement pour le globe et les repères physiques ; pas une nouvelle base de frontières ni de pays.
- Direction graphique : cartes centrées en deux colonnes comme l'anglais, thème clair/sombre de l'application, écrans d'activité distincts, pas de défilement excessif. N'ajouter les entrées que lorsqu'elles fonctionnent, ne pas afficher de fiches vides.

## Production réalisée en TEST
| Référence | Chantier | État |
|---|---|---|
| 059A | Terre, continents, océans, repères | Candidat TEST |
| 059B | Pays du monde : fiches et repères | Candidat TEST : 195 fiches, 39 étapes |
| 059C | Cultures, traditions et modes de vie | Candidat TEST : 20 escales, 80 exercices |
| 059D | France, régions et outre-mer | Candidat TEST : 18 régions, 20 repères, 80 exercices |
| 059E | Paysages et climats | Candidat TEST : 20 repères, 80 exercices |
| 059F | Orientation, plans, cartes et boussole | Candidat TEST : 20 repères, 80 exercices, 3 itinéraires |
| 059G | Monuments et merveilles du monde | Candidat TEST : 20 sites, 80 exercices |
| 059H | Espace, planètes et système solaire | Candidat TEST : 20 repères, 80 exercices, expérience jour-nuit |
| 059I | Passeport interactif unique | Candidat TEST : 195 pays et preuves distinctes |
| 059J | Progression annuelle, recette et validation | Candidat TEST : 5 périodes, 30 étapes, 50 questions de bilan |

Chaque chantier : mini-leçons complètes, repères observables, exercices différents et réponses expliquées, contrôle documentaire, tests de profils fictifs et petits écrans. Préserver français, mathématiques, anglais, espagnol, bibliothèque, parcours historiques et données utilisateur ; aucune publication sans accord après recette. Les faits de culture et de géographie ne doivent pas être inventés. Le cursus espagnol 062O (correction visuelle) peut évoluer indépendamment sur main ; recaler le seul branchement géographie sur main au moment de la recette finale, sans écraser d'autre modification.

Candidat J : 15 étapes conseillées, 15 extensions facultatives ; le catalogue complet demeure libre (68 unités/étapes, dont 39 voyages pays). La présentation 062O effectivement approuvée est conservée à l’identique par contrôle des 1 204 fichiers protégés et de tous les éléments d’index hors intégration géographique. Aucun changement de production. Voir [recette 059J](recette-059j.md).
