# MR-ESP-062N — Recette finale de développement en TEST
 
## Cadre, vérifié le 2 janvier 2027
- [Repères officiels de progression cycle 2, programme 2020](https://eduscol.education.gouv.fr/sites/default/files/document/2024lvreperes-annuels-progression-c2pdf-105057.pdf) : compréhension et expression orale prioritaires, phrases familières, initiation à l’écrit adaptée.
- [Arrêté du 26 février 2026, BO du 19 mars 2026, article 3](https://www.education.gouv.fr/bo/2026/Hebdo12/MENE2602911A) : nouveau CE1 à la rentrée 2027–2028, pas à l’année 2026–2027 en cours. L’annexe cycle 2 situe le niveau attendu du CE1 au pré-A1 oral dans le parcours ordinaire, privilégie la médiation et réserve la mise en œuvre structurée de l’écrit au CE2. Aucune certification ni prétention de remplacer les 54h scolaires annuelles. Lecture, écrit, grammaire et avancé restent complémentaires et ne bloquent pas le parcours oral.
- [Exemples pédagogiques Éduscol espagnol 2019](https://eduscol.education.gouv.fr/sites/default/files/document/exemplemiseenoeuvreespagnol1151682pdf-75147.pdf) : modèles, supports visuels, interaction et petits projets. Les textes, exercices et musiques de l’application sont originaux ; aucun morceau protégé repris.
 
### Correspondance
| Activité | Implémentation |
|---|---|
| Comprendre à l’oral, reconnaître et agir | B phonologie, C vocabulaire, D écoute guidée et bilans |
| Reproduire, se présenter, décrire, raconter | E modèles et observations qualitatives, J récits et jeux |
| Réagir, dialoguer, exprimer émotions et souhaits | F dialogues, rôles, clarification, entraide |
| Découvrir des repères culturels, coopérer et expliciter | K passeport culturel, F échanges, cinq situations L de médiation orale ajoutées en N |
| Écrit complémentaire | G lecture, H copie/reconstitution/carnet, I phrases/grammaire, facultatifs |
| Progression individuelle | L 30 étapes souples, diagnostic non obligatoire, coffre C, remédiations, avancé facultatif |
 
## Anomalies constatées et corrections N
- Le référentiel restait en statut initial après les réalisations. Actualisation des états test et de la distinction entre programmes 2026–27 et 2027–28.
- Médiation moins explicite : cinq situations originales de transmission du sens, une par période, sans note, aide adulte et reprise, à titre facultatif.
- I proposait deux banques distinctes par bilan. Ajout de 100 phrases de récupération, soit 10 troisièmes banques, sans modifier les deux premières ni les 60 modèles guidés (comparaison exacte des objets). Après deux échecs et remédiations, troisième banque réellement jouée ; pas de réponse-position triviale atteignant 90 %. Total I : 300 questions, 30 banques, 20 ateliers.
- Les deux contrôles anciens du pipeline générique échouent déjà sur le main de référence (voir ci-dessous). Ne pas les masquer ni modifier des cursus protégés pour rendre artificiellement le contrôle vert.
 
## Résultats locaux sur le dépôt complet
- 36 scripts espagnols réussis : 11 audits de données B–L ; 12 suites navigateur aperçu B–M ; 11 suites d’intégration réelle CE1 C–M ; simulation annuelle N et comparaison complète du périmètre protégé N. Après la correction de I, tests données, aperçu (trois banques) et intégration rejoués. Les scripts exécutent les activités et leurs mécanismes de sauvegarde sur profils fictifs, pas des acquisitions injectées.
- Simulation annuelle sur les cinq périodes : 30 thèmes, 90 petits groupes, 300 fiches mots, 300 réponses vocabulaire, 90 cartes d’écoute, 50 réponses de bilans d’écoute, 90 modèles d’expression, 30 essais autonomes, cinq observations adultes simulées et cinq essais de médiation. Rechargement après chaque période, second profil isolé, données fictives des autres matières intactes. Zéro erreur JavaScript, zéro ressource locale en 404 pendant ce scénario.
- Audits des données : B 56 niveaux (32 objectifs/24 expression), C 60, D 10 bilans, E 60, F 30 ; G/H/I 10 bilans chacun, J 30 expériences et K 20 visites indépendantes. Les labels de niveau ne sont pas un score global ni une mesure de progrès réel. Trois banques objectives selon le module ; les tâches orales ouvertes ne sont pas notées automatiquement.
- 46 contrôles existants français/mathématiques/anglais/bibliothèque réussis : audits de données et cinq suites navigateur (menu français, maths M-BIS, 055I, reprise anglais, bibliothèque 060C14). Les 20 livres et les 60 ouvertures / neuf lectures intégrales de la recette bibliothèque réussissent sur le dépôt complet.
- Base production `26a8db301fed7d7ee8f49dbe31fe3bd107ba52d6` : 1 084 fichiers existants identiques octet pour octet hors index. L’index retrouve exactement les octets de main après retrait des seuls imports/entrée/adaptateur espagnols. Inventaires chargés dans deux vrais navigateurs : 1 376 missions hôtes, 276 unités annuelles françaises (552 niveaux), 20 livres et les états fictifs identiques. Audit maths M-BIS et inventaire anglais (809 niveaux) réussis. L’ajout d’un workflow de recette ne modifie aucun fichier existant hors index.
- 576 contrôles d’affichage M sur quatre univers et six largeurs, focus clavier et largeur du menu contrôlés dans l’application réelle. 
- Les résultats bruts sont conservés dans `recette-062n-evidence.json`. Le nouveau workflow `MR-ESP-062 recette` relance les tests espagnols sans déploiement, accès dépôt en lecture seule.
 
## Tests globaux hérités et limites
Comparaison des deux runs GitHub existants, [main 53148444222](https://github.com/mypersonalapp-fr/Mission-r-ussite-/actions/runs/53148444222) et [branche M 53215950802](https://github.com/mypersonalapp-fr/Mission-r-ussite-/actions/runs/53215950802). Les mêmes échecs, aux mêmes lignes, sont antérieurs à l’espagnol :
- `tests/test_mr_navigation.py:58` : l’ancien test attend un bouton de barre masqué pendant le changement de matière.
- `tests/test_mr_057_routes.py:27` : référence historique antérieure à l’anglais refondu et aux nouveaux niveaux maths ; comparaison d’inventaire obsolète.
- Job de recette annuelle maths réussi sur les deux commits. Ne pas déclarer « tous les tests du dépôt verts ». Ne pas modifier d’autres matières sans accord.
 
La voix es-ES et les observations adultes sont simulées dans les tests automatisés ; la véritable voix sur iPhone, le microphone physique et l’usage avec Miguel ne sont pas vérifiés. Les activités J sont des comptines parlées avec accompagnements instrumentaux originaux, pas des chansons chantées. Rico est le visuel 3D existant, les autres illustrations sont principalement des pictogrammes. Le fichier HTML TEST autonome est une prévisualisation séparée, avec sauvegardes fictives ; testé dans Chromium local, pas dans Safari iOS.
 
**Publication :** aucune fusion, aucun déploiement ni saisie réelle. Recette dédiée GitHub réussie ; attendre une autorisation explicite. Main et les autres cursus restent inchangés.

### Correction de compatibilité de la recette dédiée
Le premier run dédié [53222366341](https://github.com/mypersonalapp-fr/Mission-r-ussite-/actions/runs/53222366341) a réussi les audits et les aperçus B–F, puis Google Chrome s’est fermé au démarrage de G avec `TargetClosedError`. Le paramètre `--single-process` utilisé par le binaire Chromium temporaire local est désormais réservé à ce binaire ; Chrome standard utilise le mode multiprocessus déjà employé dans les autres tests. Aucun critère, donnée, interface ni scénario n’a été supprimé ; les sorties d’erreur sont aussi archivées. La recette complète est relancée.

### Validation GitHub finale — 2 janvier 2027
[Run 53228705896](https://github.com/mypersonalapp-fr/Mission-r-ussite-/actions/runs/53228705896), job `164836381241` : **succès**, commit `87785d6a8ff899ca0e10270b724c08bd47dc62a9`. Tous les scripts dédiés, dont le parcours annuel intégral, ont abouti. [Journaux de recette](https://github.com/mypersonalapp-fr/Mission-r-ussite-/actions/runs/53228705896/artifacts/18436958266), archivage à durée limitée. Le pipeline global N [53222366176](https://github.com/mypersonalapp-fr/Mission-r-ussite-/actions/runs/53222366176) confirme encore les deux échecs hérités déjà présents sur main, et le job de maths réussi. Cette clôture documentaire ne change ni l'application ni les tests. La publication reste soumise à accord explicite.
