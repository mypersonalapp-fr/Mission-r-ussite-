# MR-GEO-059F — Orientation, cartes et boussole — recette TEST

## Audit avant modification
Base 059E : 428178560a5c8617bcae70dec964e7c2a3433086. Le parcours mathématique 056J comporte déjà des déplacements sur quadrillage, des repères géométriques et des codages ; le CP possède également des exercices de position. Aucun de ces contenus n'est modifié. La géographie introduit la lecture de plans de lieux, les points cardinaux, l'échelle, les symboles et l'orientation d'une carte. Les anciens acquis sont séparés : pas de conversion automatique.
- Forme : aucun parcours unique de mise en pratique de la lecture de plans dans le hub géographie ; éviter un empilement de grilles et d'écrans. Quatre étapes en cases centrées, fiches individuelles et un atelier de déplacement à quatre directions.
- Écriture : distinguer gauche/droite (point de vue), direction absolue, rangées/colonnes, nord géographique/nord magnétique, modèle fictif et navigation réelle. Pas de calcul d'échelle abstrait obligatoire.
- Placement : une nouvelle case dans le hub 059 existant ; boutons de retour cohérents, sources et indices dans des détails repliables.

## Contenu et fonctionnalités
- 20 repères (4 étapes de 5) : positions relatives, point de vue, quadrillage, coordonnées, vue de dessus, légende, parc, quartier, plan/carte, échelle élémentaire, points cardinaux, orientation nord haut et carte tournée, directions intermédiaires, boussole, code, obstacles, comparaison, consignes, prudence.
- 80 questions distinctes (40 scolaires et 40 avancées ; 52 avec visuels), 16 dessins/plan types originaux réutilisés pour l'apprentissage progressif. Les plans sont fictifs, avec description textuelle, symboles et nord indiqué. Les dessins ne sont pas des cartes IGN reproduites.
- Défi de 10 questions, validation à 9/10, avancé facultatif débloqué par le scolaire, mélange stable à la reprise, correction explicative, pas de chronomètre.
- Atelier : trois parcours réellement manipulables (4×4 et 5×5), directions N/E/S/O, trace des déplacements, refus des cases fermées et des bords, annulation du dernier pas, recommencer sans effacer le meilleur parcours, aide facultative, reprise au dernier déplacement. Les objectifs de 4, 5 et 8 déplacements correspondent aux plus courts parcours calculés ; un autre itinéraire réalisable peut aussi terminer l'atelier. Aucune géolocalisation, aucune demande de permission, aucune boussole physique du téléphone.
- Clé de sauvegarde mr-geo-ce1-059f-v1, profil individuel, réutilisation de la persistance du module géographie ; aucune écriture à l'ouverture, aucune modification sur rejet de mouvement, rollback si persistance impossible.

## Sources officielles
- [Éduscol – Se situer dans l'espace, maquette et plan au cycle 2](https://eduscol.education.gouv.fr/sites/default/files/document/ra16c2qmon2classeorgintro564779pdf-75936.pdf#page=2).
- [IGN – Lire une carte en cinq étapes](https://www.ign.fr/mag/apprendre-lire-une-carte-en-cinq-etapes) (légende, échelle, directions).
- [IGN – S'orienter sans GPS](https://www.ign.fr/mag/bien-sorienter-en-randonnee-sans-gps) (orientation, différence nord géographique et magnétique).
- Programme CE1 2026–27 : Questionner le monde cycle 2. Nouveau programme BO 28/05/2026 en vigueur CE1 à la rentrée 2027–28 : anticipation pédagogique.

## Tests réels, isolés
- Node : 80 questions uniques, 52 questions avec visuel, 20 fiches, quatre étapes, 16 dessins distincts, 25 permutations par étape et parcours, répartition de positions 3/3/4. Parcours par recherche en largeur (BFS), minima exacts 4/5/8, rejets de bord/obstacle et rejouabilité. Tests structurels A–E réussis de nouveau.
- Chromium local : 20 fiches réellement ouvertes, 80 réponses scolaires/avancées, 52 visuelles, 3 itinéraires accomplis, 109 contrôles d'affichage sans débordement (320, 375, 390, 428, 768, 1024 px), clair/sombre et deux profils fictifs. Reprise d'un défi et d'un trajet ; obstacle et bord bloqués sans écrire, annulation, recommencer préserve le meilleur résultat, arrivée réellement atteinte.
- Aucune erreur JavaScript ni ressource locale en échec ; fixtures français, maths, anglais, espagnol, bibliothèque, passeport et 059A–E préservées.
- Contrôle visuel : carte tournée en sombre, parcours interactif sur plan en clair ; amélioration de l'aiguille miniature et des libellés de lieux sans césure.
- Production et profils réels non modifiés.
