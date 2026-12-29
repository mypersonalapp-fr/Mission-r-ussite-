# MR-MATH-056N — Rapport de recette du candidat CE1

## Version et inventaire mesurés

Candidat fonctionnel : `2078fd19becc3f0754a02b6f69e062dba9d94e29`. Référence production avant livraison : `1a81c70a0280cb6782590ad5ab09817ba38b896b`. Publication non réalisée à cette étape.

Comptage des banques chargées dans Node, sans estimation :

| Domaine (fichier de données) | Niveaux | Supports |
|---|---:|---:|
| Numération B | 48 | 2 160 |
| Addition/soustraction C | 60 | 2 700 |
| Multiplication D | 61 | 2 745 |
| Division E | 55 | 2 475 |
| Calcul mental F | 74 | 3 330 |
| Problèmes G | 75 | 3 375 |
| Fractions H | 68 | 3 060 |
| Grandeurs et mesures I | 80 | 3 600 |
| Géométrie J | 195 | 8 775 |
| Données K | 119 | 5 355 |
| Compléments L/M | 11 | 495 |
| **Total** | **846** | **38 070** |

412 scolaires ; 434 avancés ; 412 correspondances vérifiées. 846 mini-leçons comportant 1 692 exemples, 2 538 exercices guidés, 4 230 entraînements autonomes, 2 538 banques d'évaluation (25 380 questions), 4 230 supports de remédiation. À part, 18 bilans × 3 variantes × 13 questions = 702 questions distinctes. Les supports de leçon, d'entraînement et d'évaluation ne sont pas un seul type d'exercice.

Catalogue : 1 078 entrées, dont 232 historiques archivées/non actives. Les anciennes références ne figurent plus dans le parcours CE1 actif ; elles sont conservées pour redirection, historique et dépendances CP/CE2. Aucun effacement de données ni de fichiers partagés sans preuve de non-utilisation.

## Conformité pédagogique : matrice de couverture de premier niveau

Référence : [BO du 31 octobre 2024, programme mathématiques cycle 2, annexe 4](https://www.education.gouv.fr/sites/default/files/document/Annexe%204%20%E2%80%93%20Programme%20de%20math%C3%A9matiques%20du%20cycle%202-403821.pdf). Vérification de l'architecture et des grands attendus, non homologation officielle ni relecture par enseignant de chaque support.

| Attendu/domaine | Couverture scolaire | Approfondissement / décision |
|---|---|---|
| Entiers jusqu'à 1 000, dénombrer, lire/écrire, valeur positionnelle, ordre et rang | B + L/M rangs ordinaux | Suites répétitives et évolutives jusqu'au rang 100 : 90 supports vérifiés, dont 27 motifs et 18 suites évolutives |
| Addition, soustraction, calcul posé, automatismes | C et F | Recherche de chiffres manquants, stratégies multiples |
| Multiplication, groupements, tables et calcul mental | D et F | Décomposition et multiplication posée en approfondissement |
| Partage/groupement et problèmes de division | E et G | Reste, problèmes multi-étapes, vocabulaire formel avancé |
| Fractions, parts égales, lecture/représentation et comparaison | H | Opérations avancées, fractions au-delà des attendus de base |
| Problèmes, modélisation et phrase-réponse | G et autres domaines | Situations composites et justification ; sens des réponses libres sous validation accompagnée |
| Longueurs, masses, contenances, monnaie, temps et durées | I | Instruments interactifs et activités concrètes |
| Positions, déplacements, figures, solides, instruments et constructions | J | Compas et tracé du cercle rétablis dans le scolaire, exercices pratiques réels proposés ; patrons/axes obliques avancés |
| Tableaux, pictogrammes, lecture de données, graphiques et problèmes | K | Évolution/diagrammes complexes en approfondissement |
| Progression, consolidation, diagnostic, bilans et révisions | L/M | 5 périodes et 18 bilans, seuil 90 %, parcours avancé facultatif |

Les limites de la conformité détaillée portent sur la pertinence de chaque mini-leçon et l'adéquation exacte des volumes/attendus par période ; la couverture des domaines et des prérequis est contrôlée, pas une certification de chaque contenu.

## Preuves de simulation annuelle

[CI parcours annuels 52473421177](https://github.com/mypersonalapp-fr/Mission-r-ussite-/actions/runs/52473421177) : les trois jobs réussis. Parcours par interactions réelles DOM à partir de profils fictifs vierges, sans injection d'acquis.

| Profil | Diagnostic | Scolaire | Avancé | Réponses aux niveaux |
|---|---|---:|---:|---:|
| Fragile | 5/13, banque de remplacement | 412 | 0 | 4 120 |
| Intermédiaire | 9/13, banque de remplacement | 412 | 0 | 4 120 |
| Avancé | Simulation complète | 412 | 434 | 8 460 |
| Total | | 1 236 | 434 | 16 700 |

1 670 validations de niveaux et 16 700 réponses ; cinq périodes scolaires 75/99/92/78/68, avancées 75/99/95/86/79. [Artefact fragile](https://github.com/mypersonalapp-fr/Mission-r-ussite-/actions/runs/52473421177/artifacts/18123998040), [intermédiaire](https://github.com/mypersonalapp-fr/Mission-r-ussite-/actions/runs/52473421177/artifacts/18123679462), [avancé](https://github.com/mypersonalapp-fr/Mission-r-ussite-/actions/runs/52473421177/artifacts/18125570685).
La simulation prouve le chemin fonctionnel, non la réussite scolaire réelle d'un enfant.

[QA générale 52473421119](https://github.com/mypersonalapp-fr/Mission-r-ussite-/actions/runs/52473421119) : job recette-annuelle-maths réussi (18 bilans par profil, 24 écrans, 18 durées, seuil et renouvellement, 702 réponses contrôlées indépendamment). Job nettoyage-ce1 réussi : inventaires français 552 niveaux identiques, 10 200 réponses, CP/CE2 et autres matières vérifiés, sauvegardes et réouverture. 056I isolé [52468243067](https://github.com/mypersonalapp-fr/Mission-r-ussite-/actions/runs/52468243067) : 80 niveaux, 800 réponses, 216 écrans et [captures](https://github.com/mypersonalapp-fr/Mission-r-ussite-/actions/runs/52468243067/artifacts/18123046399).
Job général recette 162330306551 : SUCCESS, tous les tests terminés sans échec, y compris les audits des domaines B–K, les parcours FR, le pavé numérique, les quatre univers, la 3D géométrique manipulable et les huit projets de données réellement construits. Les audits isolés sans activation du module L/M affichent 850 entrées actives ; le catalogue intégré complet avec L/M active 846. Les contrôles spécifiques incluent 5 187 contrôles géométriques, 5 355 réponses/états initiaux de données et 3 421 graphiques vérifiés ; 33 déclarations numériques et 7 champs texte protégés. Les tests de réponses ouvertes simulent la validation adulte, ils ne la remplacent pas.

## Références 056N-01 à 111 — état de recette et limites

| Références | Contrôle | État / preuve |
|---|---|---|
| 01, 04–07 | Inventaire, cinq périodes, graphe, correspondances | Vérifiés automatiquement : 846, 412 correspondances, pas de cycle, prérequis manquant ou d'avancé obligatoire |
| 02–03 | Programme applicable, couverture obligatoire | Matrice ci-dessus et corrections compas/cercle/ordre ; relecture exhaustive officielle de chaque item à consolider |
| 08–14 | Mini-leçons, exemples, méthodes, consignes, difficulté, autonomie et avancé | Architecture et parcours validés ; qualité pédagogique humaine exhaustive non démontrée |
| 15–28 | Calculs, alternatives, fractions, instruments, géométrie, données, problèmes | Audits mathématiques par domaine, réponses indépendantes, 16 700 réponses ; pas d'attestation d'exhaustivité de toute ambiguïté ou de chaque variante libre |
| 29–32 | Inventaire, doublons et diversité | Comptages exacts ; audits locaux par domaine, 446 doublons de bilans corrigés dans les 702 questions L/M ; répétitions volontaires préservées |
| 33–42 | Interactions, réponses, seuil, évaluations, remédiation, révisions et bilans | Vérifications dynamiques, 54 bilans, banques fraîches, seuil 90 %. Validation accompagnée des réponses ouvertes ; pas de garantie humaine exhaustive |
| 43–49 | Boutons, retours, audio, illustrations, manipulations, solides | Recettes automatisées par domaine et parcours ; écoute réelle sur appareil et appréciation des illustrations à compléter |
| 50–56 | Déverrouillage, sauvegarde, restauration, profils, statistiques | CI annuelle, QA annuelle et non-régression FR. Profils fictifs uniquement |
| 57–60 | Performances, JS, ressources, compatibilité | CI navigateur Chromium simulé, pas de mesure exhaustive de performance ni matrice de navigateurs physiques |
| 61–70 | DA, polices, espacements, images, contrastes et tailles d'écran | Tests multi-largeurs et captures ; validation esthétique humaine/accessibilité réelle à compléter |
| 71–85 | Trois profils, cinq périodes, scolaire autonome, avancé, échecs, remédiations, révisions et parent | Trois scénarios réels DOM et 54 bilans ; échecs/renouvellements simulés, UI parent vérifiée. Aucune donnée réelle |
| 86–90 | Sauvegarde/archives/inventaire/dépendances | Version production conservée dans Git ; 232 références historiques ; dépendances CP/CE2 protégées |
| 91–97 | Retrait des anciens parcours et nettoyage | Un catalogue CE1 actif ; historiques et fichiers communs conservés. Suppression physique exhaustive et preuve cache sur téléphone non réalisées |
| 98–104 | Protection FR, profils et autres matières ; non-régression, recette | Non-régression 552 niveaux et 10 200 réponses FR, sauvegarde et profils fictifs, recette générale exacte réussie |
| 105–107 | Rapport, version test, retour arrière | Ce rapport ; candidat exact et parent de production identifiés ; restauration de code via Git sans effacer les acquis |
| 108–111 | Autorisation, publication, vérification, clôture | En attente. Aucune publication autorisée pour ce candidat. |

## Grille des 22 critères de clôture

| Critère | État |
|---|---|
| Couverture des attendus officiels | Couverture des domaines et écarts corrigés ; validation détaillée prudente |
| Compétences scolaires rattachées aux périodes | Vérifié |
| Scolaires associés à un approfondissement | Vérifié 412/412 |
| Prérequis contrôlés | Vérifié |
| Banques de réponses vérifiées | Audits par domaine ; couverture exhaustive des réponses alternatives à confirmer |
| Aucune erreur mathématique connue | Aucune dans les audits terminés ; pas de garantie absolue |
| Aucun doublon exact non justifié | Contrôles par domaine ; aucun doublon dans 702 bilans ; contrôle transversal manuel à consolider |
| Aucune anomalie pédagogique bloquante | Parcours simulés OK ; validation pédagogique humaine restante |
| Aucune anomalie technique bloquante | Tous les jobs CI réussis ; aucune anomalie bloquante connue |
| Évaluations renouvelées | Vérifié |
| Remédiations fonctionnelles | Vérifié sur scénarios testés |
| Révisions espacées fonctionnelles | Vérifié par recette annuelle |
| Sauvegarde/restauration | Vérifié sur profils fictifs |
| Cinq périodes simulées | Vérifié |
| Trois profils fictifs | Vérifié |
| Scolaire sans avancé | Vérifié |
| Compatibilité mobile | Tailles simulées ; appareils physiques non testés |
| Ancien programme retiré | Inactif dans catalogue CE1 ; archives/dépendances conservées |
| Français protégé | Vérifié |
| Tests automatisés réussis | Réussis sur commit fonctionnel exact 2078fd19 |
| Publication vérifiée | Non publiée |
| Rapport final disponible | Rapport candidat ; clôture non prononcée |

## Retour arrière

Conserver la référence de production précédente et celle du candidat, déployer uniquement après autorisation et réussite des tests. En cas d'anomalie bloquante, restaurer le code précédent par commit de rétablissement (sans revenir sur les écritures utilisateurs), puis vérifier les ressources réellement servies. Pas de suppression de données utilisateur ou de certificats réels. Avant de dire « clôturé », vérifier le commit hébergé et les parcours mobiles réels ou déclarer précisément les limites acceptées.

