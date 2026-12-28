# MR-MATH-056G — Résolution de problèmes CE1, version 056g-1

Branche de recette uniquement. Base intégrée MR-MATH-056F : `9c2fd96b101ec4406f0b55ab0ee902c399138568`. Aucune migration, aucune modification de `main`, aucune donnée d'élève réelle utilisée.

## Référence pédagogique

- Programme officiel cycle 2, arrêté du 22 octobre 2024, BO n° 41 du 31 octobre 2024, applicable depuis la rentrée 2025-2026 : [texte officiel](https://www.education.gouv.fr/bo/2024/Hebdo41/MENE2415135A).
- [Programme de mathématiques cycle 2](https://www.education.gouv.fr/sites/default/files/document/Bulletin%20officiel%20n%C2%B0%2041%20du%2031%20octobre%202024-403824.pdf), section CE1 « La résolution de problèmes », pages du programme correspondantes : structures parties-tout, comparaison, deux étapes additives, multiplication, partage équitable, groupement, reste, deux étapes mixtes. Les représentations sont des outils au service du raisonnement, sans imposer toujours la même procédure.
- [Accompagnement Éduscol du programme](https://eduscol.education.gouv.fr/4746/ressources-d-accompagnement-du-programme-de-mathematiques-au-cycle-2).

Le référentiel 056G-01 à 056G-38 est intégré ; 056G-39 désigne la recette, pas un cours. Les 75 niveaux se répartissent en 37 scolaires et 38 avancés. Les problèmes à trois étapes sont réservés au niveau avancé facultatif (056G-28) ; les contenances sont introduites comme approfondissement facultatif en 056G-26 avancé, car l’objectif formel de contenance est au CE2. Le parcours scolaire de 056G-26 travaille les masses. Les durées, longueurs, monnaie et masses restent des résolutions de problèmes, pas un remplacement de leurs futurs modules spécifiques.

## Contenu et intégration

- 3 375 supports distincts en texte : 150 exemples expliqués, 225 guidés, 375 entraînements, 2 250 items d’évaluation (3 banques disjointes de 10 par niveau), 375 remédiations. Chaque évaluation change de banque après une tentative ; rotation sur trois banques, non renouvellement infini.
- Interactions : 1 584 saisies numériques, 417 saisies de plusieurs étapes, 180 manipulations/dessins de collections, 186 écritures d’égalité, 94 choix de stratégie puis égalité, 462 sélections liées à la lecture des données, 360 productions ouvertes et 92 phrases-réponses. Les nombres et objets sont générés de façon déterministe ; absence de doublons textuels exacts au sein de la banque. Les objets affichés dans les groupes ont un comptage exact, les barres respectent les proportions ; les dessins à inventer sont dédupliqués par nombre de groupes, quantité et type d'objet.
- Les productions libres ne sont jamais validées par une prétendue analyse sémantique automatique : saisie réelle, critères explicites, vérification humaine et confirmation déclarative. Le relevé distingue les réponses accompagnées des réponses automatiquement vérifiées. L'identité de l'adulte n'est pas authentifiée ; on ne présente pas une confirmation déclarative comme une preuve autonome.
- Pavé numérique natif `inputmode=numeric` et pavé intégré, corrections explicatives, seuil 9/10 au premier essai, remédiation ciblée non certifiante, conservation des acquis et des profils. Navigation principale accessible en fin d’exercice, sans recouvrement des commandes ; retour en haut, audio de l’énoncé en haut de la carte. Les quatre thèmes existants sont respectés.
- 298 niveaux 056B–F conservés, 75 ajoutés, total de 373 niveaux dans les nouveaux ateliers. Catalogue CE1 : 506 cours actifs (444 + 75 − 13 anciens doublons, uniquement masqués du catalogue avec redirections ; IDs et progression historiques intacts). Les entrées déjà redirigées par les précédents chantiers ne changent pas de destination.

## Recette locale

- Audit Node `tests/mr-math-problems-056g-audit.cjs` : 75 niveaux, 3 375 supports, 3 283 traces de calcul contrôlées, 2 457 représentations contrôlées, dont 549 représentations de groupes et illustrations ; 452 productions à validation humaine ; progression et prérequis, banques et identifiants distincts.
- `tests/test_mr_math_problems_056g.py` : vrai point d'entrée de l'application, profil fictif, 750 évaluations, 225 exercices guidés, 375 entraînements, 150 exemples illustrés ; 100 validations accompagnées déclaratives obtenues au travers des commandes de l'interface (l'agent de test simule l'adulte, et ne constitue pas un jugement humain réel). Échec volontaire à 8/10, reprise ciblée, absence de modification silencieuse des acquis, banque différente, résultats et redirections conservés. Recette des commandes de manipulation et du clavier numérique.
- Contrôles de navigation et affichage : six largeurs (320/375/390/428/768/1024 px), quatre thèmes, huit types d'écran soit 192 écrans. Aucun débordement horizontal ; commandes tactiles contrôlées. Les captures réelles à 428 px sont sous `tests/screenshots-math-problems-056g/`.
- Non-régression locale : neuf audits Node (056C, 056D, 056E, numération, addition, multiplication, division, calcul mental et français 055J) ; recette navigateur 056F : 740 évaluations, 222 guidées, 370 entraînements, 148 exemples, 192 écrans, aucun incident JS ; recette navigateur 056E d'origine isolée : 280 réponses, 78 écrans, restauration tactile et sauvegarde, accès Français, Culture, Histoires, CP et CE2 sans erreur JS.

## Limites

Recette locale Chromium avec tailles d'écran émulées, non un test réel sur iPhone/iPad. L'audio dépend de la voix française installée sur le terminal ; sa prononciation n'est pas attestée sur l'appareil physique. Le workflow GitHub QA est étendu au nouveau chantier et les anciens tests sont adaptés uniquement à l'inventaire ou à l'isolation du périmètre historique. Ne pas considérer le workflow distant comme achevé tant que son résultat GitHub n'est pas disponible. Mise en production soumise à autorisation séparée.
