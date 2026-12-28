# MR-MATH-056B — Numération CE1 (chantier pédagogique)

Branche de travail indépendante, issue du candidat MR-MATH-056E. L’ancien garde-fou technique `mr-math-056b.js` conserve sa responsabilité de validation mesurée. Publication production non effectuée dans ce chantier.

## Couverture et référence

[Programme de mathématiques du cycle 2 – BO du 31 octobre 2024](https://www.education.gouv.fr/sites/default/files/document/Annexe%204%20%E2%80%93%20Programme%20de%20math%C3%A9matiques%20du%20cycle%202-403821.pdf), notamment pages 10–11 : centaine dès P1, quantités et nombres jusqu’à mille au plus tard P2, groupements et échanges, écritures et représentations, valeur positionnelle, comparaison et demi-droite graduée. Le choix de la programmation des autres compétences reste adaptable. Le mode avancé reste dans le champ entier 0–1 000 pour la numération ; il ne rend pas obligatoire le CE2.

| Référence | Compétence | Période proposée | Interaction principale |
|---|---|---:|---|
| 056B-01 | Dénombrer une collection | 1 | Objets 3D fixes, blocs, sélection et saisie numérique |
| 056B-02 | Groupements de dix | 1 | Sélection de dix blocs et échange réel |
| 056B-03 | Unités/dizaines | 1 | Tableau et deux champs numériques |
| 056B-04 | Centaines | 1 | Plaques de 100 et trois champs |
| 056B-05 | Nombre mille | 2 | Représentations variées, groupement manquant |
| 056B-06 | Lire jusqu’à 1 000 | 2 | Nom exact du nombre, lecture à voix haute |
| 056B-07 | Écrire en chiffres | 2 | Saisie à partir du nom écrit, écoute facultative |
| 056B-08 | Écrire en lettres | 2 | Production écrite, graphies habituelles acceptées |
| 056B-09 | Décomposer | 1 | Valeurs C/D/U saisies |
| 056B-10 | Recomposer | 1 | Groupements canoniques et non canoniques |
| 056B-11 | Valeur positionnelle | 1 | Valeur du chiffre selon son rang |
| 056B-12 | Échanges U/D/C | 1 | Blocs et échanges dans les deux sens |
| 056B-13 | Comparer | 2 | Choix du signe et représentations |
| 056B-14 | Ordre croissant | 2 | Sélection des cartes en ordre |
| 056B-15 | Ordre décroissant | 2 | Sélection des cartes en ordre |
| 056B-16 | Encadrer | 2 | Deux bornes numériques |
| 056B-17 | Demi-droite graduée | 2 | Lecture de repère et placement sur une graduation |
| 056B-18 | Précédent/suivant | 1 | Deux voisins, changements de dizaine/centaine |
| 056B-19 | Pas de 2/5/10 | 2 | Suites croissantes et décroissantes |
| 056B-20 | Compter de 100 en 100 | 2 | Changements de centaines |
| 056B-21 | Pair/impair | 3 | Paires, choix, sélection multiple |
| 056B-22 | Suites | 3 | Pas constants ou alternés explicites |
| 056B-23 | Problèmes de numération | 3 | Recomposer, modifier, compléter une collection |
| 056B-24 | Évaluation cumulative et remédiation | 5 | 3 formes complémentaires, reprises ciblées |
| 056B-25 | Contrôle qualité général | — | Audit indépendant et recette fonctionnelle |

Chaque compétence et le bilan ont **deux niveaux distincts** (scolaire/avancé), soit 48 nouveaux niveaux. Le mode avancé entraîne une compétence avec un champ plus large, des groupements non canoniques, des nombres proches, des séries à cinq termes, des retours en arrière ou une réponse multiple selon le concept. Il nécessite la validation scolaire de la même compétence ; il ne débloque ni ne bloque les compétences scolaires suivantes. Les prérequis sont explicitement scolaires et acycliques.

### Séquence pédagogique réelle

- 96 exemples illustrés : deux leçons par niveau avec justification.
- 144 applications guidées et 240 entraînements non notés : trois et cinq par niveau.
- 1 440 supports d’évaluation : trois formes de dix questions par niveau, réellement distinctes par contenu mathématique ; la signature ignore l’ordre des options ou cartes. Le bilan utilise des sous-compétences complémentaires à travers ses trois formes ; une forme unique ne prétend pas mesurer à elle seule chaque détail des 23 compétences.
- 240 exercices de reprise : cinq nouveaux supports ciblés par niveau. En cas d’échec, les sous-compétences manquées sont identifiées, deux tâches par sous-compétence sont proposées et la reprise ne change pas la preuve de réussite.
- Le seuil de validation est de 90 % au premier essai sur les dix questions, toutes évaluées. Les exemples, guidages et entraînements ne sont pas notés. Une erreur suivie d’une correction ne rapporte pas de point au premier essai.
- Après une tentative terminée ou interrompue, la prochaine banque est différente : B0 → B1 → B2 → B0. Après épuisement des trois formes, le cycle revient aux supports précédents ; aucune promesse de génération infinie.

### Illustrations exactes

Le kit visuel indépendant, validé par Ashley, représente les quantités en SVG dénombrables avec relief 3D fixe. Les unités, dizaines, centaines et milliers ont des couleurs mathématiques constantes. Les objets des quatre univers (cristaux, coquillages, valises et pommes) et les tableaux, paires, demi-droites, suites et blocs illustrent effectivement les exercices. Chaque échange est conditionné à la sélection effective de dix unités/dizaines ou d'un bloc à décomposer, et conserve strictement la quantité. Pour des quantités importantes en vue non manipulée, le multiplicateur « × n » rend explicite la répétition du bloc. Les enfants peuvent choisir le matériel, le tableau ou le calcul mental pour les questions où ces méthodes s’appliquent.

Le moteur reconnaît les quatre univers via `document.documentElement.dataset.voyage` (galaxie, iles, avion, terre-etoiles). Cette branche utilise la palette et les visuels du profil lorsqu’ils sont fournis par le module de présentation ; la préférence par profil appartient au module de présentation séparé. Aucune animation décorative automatique n’est créée.

### Conservation et retrait ciblé

Les 204 définitions historiques du 056E restent strictement inchangées (empreintes SHA-256 comparées dans le navigateur). 35 entrées anciennes de numération sont retirées du catalogue actif et redirigées vers une nouvelle compétence lors d’une reprise historique. Trois stations de rang/ordre ordinal (`ord-1`, `ord-2`, `m056e-rank100`) sont distinctes et préservées. Les autres domaines des mathématiques continuent d’utiliser les contenus validés. Le catalogue contient 245 niveaux actifs, dont 51 de numération (48 nouveaux + 3 rangs distincts). Aucune suppression des clés enregistrées, aucun reset des données. Une ancienne coche ou un ancien acquis associé est signalé comme historique à confirmer et n’est pas assimilé à la nouvelle certification. Un certificat antérieur mesuré reste dans son historique. Les anciens contenus physiquement présents servent la compatibilité des clés et les recettes historiques isolées, et ne constituent pas une seconde entrée active pour le nouveau programme.

## Recette et limites

Audit indépendant `tests/mr-math-num-056b-audit.cjs` : recalcul des 2 160 supports, 1 001 noms de nombres comparés à la référence du kit (graphies en lettres), signatures indépendantes, 48 niveaux, 1440 évaluations en trois formes, seuil de phase, prérequis, correspondance et retrait de l'ancien catalogue, bornes du champ. Les trois banques de chaque niveau ont trente signatures différentes.

Recette navigateur `tests/test_mr_math_num_056b.py` : résultats vérifiés avec un profil fictif uniquement. 48 niveaux parcourus avec 480 réponses évaluées, 144 guidages, 240 entraînements et 96 exemples effectivement affichés ; chaque série 10/10. 8/10 non certifié, reprise ciblée non notée, formes suivantes différentes et validation puis déblocage avancé. Conservation des anciennes données sur 12 rechargements. 144 écrans de six largeurs (320/375/390/428/768/1024) et quatre univers, sans débordement constaté. Routes CP, CE2, français, culture, histoires vérifiées sans erreur de console. Recette finale complémentaire réussie sur les 144 écrans : toutes les commandes du composant mesurent au moins 44 px en hauteur et largeur à l’arrondi de pixel près, quantité des objets/blocs vérifiée et sélection tactile réelle, interruption d’une nouvelle tentative puis rotation effective de banque avec historique interrompu. Aucune erreur JavaScript.

Le chantier mathématique P0 reste testé avec numération active (0/5, 4/5, 18/20, 17/20 et 14 widgets) ; les cinq cours 056D passent aussi avec le nouveau programme actif (150 réponses évaluées, 60 exercices guidés, 36 écrans). Les tests isolés historiques 056C et 056E chargent leurs composants antérieurs sans activer la nouvelle couche numération, pour préserver leurs assertions d'inventaire exactes ; la recette de numération vérifie l'intégration complète active. Aucune modification du français ou des autres matières. La CI et la recette conjointe avec la branche principale nettoyée et visuelle restent nécessaires avant toute publication.

La lecture orale réelle, la manipulation physique, la qualité de l’explication de l’enfant et le transfert sur papier demandent toujours l’observation d’un adulte. Les tests vérifient les fonctionnalités, les données, les réponses attendues et les erreurs signalées, pas une garantie du niveau réel de Miguel. Les chantiers calcul, fractions, grandeurs, géométrie, etc. restent distincts de cette reconstruction numération.
