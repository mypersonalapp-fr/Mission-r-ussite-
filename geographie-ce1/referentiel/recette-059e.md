# MR-GEO-059E — Paysages et climats — recette TEST

## Audit et périmètre
- Base : c287ee03d54c22f417058b19baddb3514f5fceb0 (059A à D). L'ancien espace-temps contient notamment « Les paysages » ; les anciennes missions restent disponibles avec leurs acquis. Aucun remplacement ni migration.
- Forme / écriture / placement : le nouveau hub ne proposait pas de parcours complet pour observer le relief, les milieux et le climat ; éviter d'ajouter un long catalogue, de confondre météo et climat ou d'assimiler un paysage à tous les habitants d'un milieu. Le parcours des repères a quatre cartes et des fiches individuelles, avec vocabulaire et sources repliables.
- 4 étapes de 5 repères, 20 mini-leçons originales illustrées, 80 exercices distincts (40 scolaires et 40 avancés, 21 exercices avec dessin à observer), explication après chaque réponse. Défi de 10 questions : 9/10 pour validation scolaire et accès à l'avancé, sans chronomètre. Reprise d'un défi et suivi des repères découverts. Les réponses et positions sont mélangées, avec distribution 3/3/4.
- 20 schémas SVG originaux : ville, campagne, plans du paysage, plaine, plateau, montagne et vallée, littoral, rivière/fleuve, forêt, prairie/savane, déserts chaud/froid, forêt humide, météo/climat, zones climatiques, saisons, climat océanique, semi-continental, méditerranéen, contraste altitude/tropical et aménagement d'une rue. Ils ne sont ni photographies ni cartes à l'échelle ; pas de mesures inventées.
- Données isolées : clé mr-geo-ce1-059e-v1 ; lecture sans écriture ; sauvegarde par profil via le même hôte géographie, retour à l'état précédent si la persistance échoue. Pas d'accès géolocalisation, pas d'animation obligatoire, ni micro. Aucun changement de programme déjà publié.

## Sources
- [Éduscol : compétences cycle 2, paysages proches/urbains/ruraux/littoraux/de montagne](https://eduscol.education.gouv.fr/media/100143/download?attachment=#page=13).
- [BO du 28 mai 2026](https://www.education.gouv.fr/bo/2026/Hebdo22/MENE2608631A), nouveaux repères CE1 applicables à partir de la rentrée 2027–2028 (anticipation, pas affirmation qu'ils sont déjà obligatoires en janvier 2027).
- [Météo-France : météo et climat](https://meteofrance.com/meteo-a-z/quelle-difference-entre-meteo-et-climat), [saisons](https://meteofrance.com/meteo-a-z/saisons), [climats de l'Hexagone et de Corse](https://meteofrance.com/changement-climatique/le-climat-en-france-hexagonale-et-corse), [climats en outre-mer](https://meteofrance.com/changement-climatique/les-climats-en-outre-mer), [changement climatique](https://meteofrance.com/changement-climatique/quest-ce-que-le-changement-climatique).
- [Éduscol : attendus EDD cycle 2](https://eduscol.education.gouv.fr/sites/default/files/document/2024-attendus-edd-cycle-2pdf-107997.pdf#page=22) : observer l'évolution du paysage et identifier des actions adaptées.
- Les climats français présentés sont des exemples (pas une classification exhaustive) ; les zones générales sont des repères schématiques. Textes reformulés et dessins originaux.

## Recette
- Structure Node : 20 repères et 20 SVG distincts, 4 groupes, 80 questions uniques, 21 visuelles, 25 permutations par groupe/parcours, 3/3/4 positions ; 059A–D rejoués avec succès.
- Chromium local (application réelle en HTTP local) : 20 fiches ouvertes, 80 réponses scolaires/avancées, dont 21 avec visuels, 63 contrôles de dimensions/absence de débordement (320, 375, 390, 428, 768, 1024 px), clair et sombre, reprise après rechargement, deux profils fictifs et scores 9/10 et 10/10. Zéro exception JS et zéro ressource locale en erreur. Fixtures 059A–D, français, maths, anglais, espagnol, bibliothèque et passeport intactes.
- Contrôle visuel : menu clair compact et fiche fleuve sombre. Correction du schéma vu du dessus (fond terrestre, flèches d'écoulement).
- Aucune mise en production ni consultation/écriture des profils réels.
