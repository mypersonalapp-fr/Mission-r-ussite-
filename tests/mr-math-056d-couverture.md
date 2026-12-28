# MR-MATH-056D — combler des manques du programme CE1
Base test : `0ddeb0b05ba9b3edbc16d6e1c0b0f717576279df`. Aucun changement ni déploiement en production.

## Justification pédagogique et source
[Arrêté du 22 octobre 2024, BO n°41 du 31 octobre 2024](https://www.education.gouv.fr/bo/2024/Hebdo41/MENE2415135A) applicable à partir de la rentrée 2025–2026 ; [Annexe 4, programme de mathématiques du cycle 2](https://www.education.gouv.fr/sites/default/files/document/Annexe%204%20%E2%80%93%20Programme%20de%20math%C3%A9matiques%20du%20cycle%202-403821.pdf), sections CE1 « Les fractions » et « Organisation et gestion de données » (pages 11–13 et 38).
Le CE1 manipule des fractions d'un même tout, d'abord unitaires puis non unitaires, inférieures ou égales à 1, compare dans les cas simples, additionne/soustrait des fractions de même dénominateur et cherche les compléments au tout. Dénominateurs prescrits : 2, 3, 4, 5, 6, 8, 10. La progression du concret à la représentation puis à l'écriture symbolique et la verbalisation sont centrales. Pour les données, il s'agit notamment de collecter des observations qualitatives, de les classer, de produire un tableau ou un diagramme en barres et de les interpréter ; l'axe vertical est gradué de un en un.

L'audit 056A avait repéré 21 modules de fractions comprenant déjà la découverte, les parts égales, l'écriture, la comparaison, les problèmes, et des bandes/droites. Aucune occurrence de calcul explicite de fractions de même dénominateur n'avait été trouvée dans les consignes/choix inspectés. Les modules `gr-1/gr-2, tab-1, pt-4, pt-bil` faisaient surtout lire, choisir, comparer des informations déjà présentées ; une collecte et une production de diagramme n'avaient pas été démontrées. On ajoute seulement cette couverture, sans remplacer les acquis ni réécrire ces modules.

## Cinq nouveaux cours visibles en CE1
Dans Accueil → Maths → Fractions :
- `m056d-fr-add` : Additionner des fractions d'un même tout ;
- `m056d-fr-sub` : Soustraire des fractions d'un même tout ;
- `m056d-fr-complement` : Compléter une fraction jusqu'à 1.

Dans Accueil → Maths → Problèmes et monnaie :
- `m056d-data-table` : Recueillir des données et construire un tableau ;
- `m056d-data-bar` : Construire un diagramme en barres.

Les trois cours de fractions comprennent un exemple complet inédit, un passage concret guidé (proposer papier/crayon), une manipulation active de parts égales (ajouter/retirer/compléter) puis l'écriture d'une fraction, numérateur et dénominateur. L'élève choisit une explication et reformule avec ses mots ; les tâches suivantes comprennent un calcul sans dessin. Les deux autres cours permettent à l'enfant de classer les observations fictives une à une, de compter réellement les marques, de saisir les effectifs d'un vrai tableau, de construire chaque barre avec les unités d'une échelle fixe graduée de un en un ; réponse numérique de lecture/total/écart. Dix tâches évaluées de la banque diagrammes intègrent la chaîne entière collecte → classement → tableau → diagramme → interprétation. Les réponses sont contrôlées à chaque étape ; les mauvaises classifications ou hauteurs sont réellement refusées, un résultat blanc n'est pas assimilé à zéro.

Aucune fraction sur droite graduée, aucun dénominateur hors liste, aucune fraction supérieure à un n'est imposée dans les nouveaux cours. Le module historique `fr-5` n'a pas été modifié et ne constitue pas un prérequis des nouveaux cours. Les banques spécifiques CP/CE2 ne sont pas modifiées.

## Banques et préservation des preuves
- 2 mini-leçons par cours, 4 entraînements guidés distincts puis 10 évaluations, trois formes par compétence. Total : 5 cours, 20 exercices guidés uniques, 150 exercices d'évaluation uniques.
- Chaque nouvelle tentative (y compris après interruption) passe à la forme suivante : B0 → B1 → B2 → B0 si les trois ont déjà été parcourues. L’entraînement guidé peut être refait : il reste non noté. Les trois formes évaluées de chaque compétence sont strictement distinctes, et les signatures de supports ne se recoupent pas avec celles de l’entraînement.
- Pour les fractions, les 30 tuples numériques évalués de chaque compétence sont uniques entre banques. Addition et soustraction : faits numériques d'entraînement différents des évaluations. Compléments au tout : seulement 31 couples de fractions unitaires/composées dans le champ choisi ; certaines valeurs numériques d'entraînement doivent réapparaître. Elles passent alors d'une manipulation concrète à un calcul symbolique, ou de l'écriture symbolique à la manipulation. Le test interdit la réutilisation du même fait dans la même représentation, sans prétendre à zéro répétition numérique. L'exemple complet utilise la combinaison laissée hors évaluation.
- Données : les catégories et observations (collecte) ou catégories et effectifs (diagramme) sont également distinctes des autres banques, sans se contenter de changer la phase ou le feedback. Toutes les données sont fictives et comportent de 3 à 5 catégories, moins de 100 observations, des valeurs entières, parfois un effectif nul.
- Moteur P0 : les exercices guidés sont exclus du dénominateur. Le 90 % au premier essai ne devient valide qu'après achèvement des dix évaluations ; une correction après erreur ne change pas la note. Les nouvelles acquisitions possèdent la version de contenu `056d-1-b0/1/2`, les anciennes certifications / preuves ne sont ni effacées ni requalifiées.

## Recette
- `node tests/mr-math-056d-audit.cjs` : recalcul des 170 réponses de référence (fractions, collectes, effectifs, interprétations, bornes), validation des trois banques de 10 par compétence, contrôle strict de l'unicité des évaluations et de la séparation entraînement/évaluation sans tenir compte d'une simple étiquette de phase. Les 7 dénominateurs sont représentés dans chaque compétence de fractions au total.
- `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/tmp/chromium python tests/test_mr_math_056d.py` : navigateur Chromium headless réel, profil fictif CE1. L'entrée se fait par Accueil/Maths puis les contrôles de menu des 5 cours ; clics des parts, saisies de fractions, choix d'explications, classement de chaque observation, remplissage des cellules du tableau, réglage effectif des hauteurs, vérification et feedback. Traversée des 150 évaluations (3 banques × 10 × 5), 60 exercices guidés rejoués et 10 chaînes intégrées collecte/tableau/diagramme ; 8/10 refusé, reprise ciblée, forme suivante 10/10, erreur de hauteur déduite, 9/10 accepté selon règle P0 ; persistance et ancien acquis vérifiés après rechargement. Vérification à 320/375/390/428/768/1024 px (36 écrans représentatifs, aucune erreur JS).
- Non-régression : recettes P0 et 056C déjà en place, le périmètre historique des 199 modules / 2 589 exercices est distingué des 5 nouveaux dans le test de dédoublonnage existant, sans changer ses assertions. Nouveaux tests ajoutés au workflow GitHub QA.

## Limites
La reformulation orale est encouragée et la compréhension de la démarche est vérifiée via un choix explicite ; la prononciation/la qualité d'une explication orale libre n'est pas reconnue automatiquement. Les manipulations physiques restent externes à l'écran et ne sont pas certifiées par un clic. Le test de navigation/interaction prouve le fonctionnement, pas l'acquisition pédagogique de l'élève réel. Ce chantier ne traite pas les autres écarts de programme, le graphe de prérequis, les 213 ressemblances pédagogiques à examiner, ni la progression annuelle entière. Au-delà de trois tentatives, les formes tournent ; aucune génération infinie de banque n'est revendiquée.

Retour arrière : restaurer les fichiers du commit candidat sur la branche de travail. Les nouvelles preuves persistées ont leurs IDs dédiés et ne migrent aucune donnée ancienne.
