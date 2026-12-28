# MR-MATH-056F — Calcul mental et automatismes CE1

Candidat de test, prolongement du chantier division validé au commit GitHub `0ac66cbb89707f313f978f5ea38931ecf9d36dd2`. Aucun changement de main/production ni effacement des acquis. Référence : [programme officiel cycle 2, annexe 4 du BO du 31 octobre 2024](https://www.education.gouv.fr/sites/default/files/document/Annexe%204%20%E2%80%93%20Programme%20de%20math%C3%A9matiques%20du%20cycle%202-403821.pdf), calcul mental CE1 : faits numériques, procédures, tables, moitiés, rangs et nombres jusqu'à 1 000.

## Contenu et différenciation

74 niveaux (37 scolaires et 37 avancés), un niveau par compétence et par parcours, le contrôle qualité général 056F-38 fait l'objet de cette recette. Les niveaux avancés demandent des nombres plus grands et des raisonnements plus autonomes ; aucune compétence scolaire ne requiert un niveau avancé. Les chantiers antérieurs sont réinvestis sans remplacer leurs méthodes spécifiques.

| Références | Contenu |
|---|---|
| 01–06 | Sens du calcul mental, décompositions et compléments à 10, 20, 100 et 1 000. |
| 07–15 | Doubles, moitiés, presque-doubles, déplacements de 1, 2, 10, 100, compensation par 9, 11, 19, 21. |
| 16–24 | Dizaines, décomposition, passage par la dizaine supérieure/inférieure, compensation, regroupement, stratégie adaptée. Plusieurs stratégies raisonnables sont acceptées avec le bon résultat. |
| 25–31 | Tables d'addition, soustraction et multiplication, partage mental, multiplication par 10 et décomposition, facteurs et autres nombres manquants. |
| 32–34 | Estimation avec convention d'arrondi indiquée, cohérence et problèmes courts. |
| 35–37 | Fluidité, chronomètre facultatif, meilleur score personnel, mémorisation espacée et bilan/remédiation. |
| 38 | Audit, recette fonctionnelle, captures et non-régression. |

3 330 supports à formulations distinctes : 148 exemples, 222 guidages, 370 entraînements, 2 220 évaluations (3 variantes de 10 par niveau), 370 reprises. Les faits numériques à mémoriser sont volontairement réactivés sous différentes formes ; une table ou un complément à dix ne peut pas contenir des faits arithmétiques nouveaux indéfiniment. Le moteur évite les doublons textuels, conserve les répétitions pédagogiquement nécessaires et renouvelle les questions après échec.

## Méthodes illustrées et quatre modes

- Complément à dix : 7 jetons bleus, 3 complémentaires jaunes, 7 + 3 = 10.
- Passage par la dizaine : 8 + 5 = 8 + 2 + 3 ; 10 + 3 = 13.
- Presque-double : 6 + 7 = 6 + 6 + 1 = 13.
- Compensation : 36 + 9 = 36 + 10 − 1 = 45, sur une droite graduée.
- Regroupement : 7 + 8 + 3 + 2 = (7 + 3) + (8 + 2) = 20.
- Découverte sans chronomètre ; entraînement avec indice visuel facultatif ; automatismes sans aide en évaluation ; défi personnel chronométré uniquement sur demande. Le meilleur score et les bonnes réponses au premier essai pendant la première minute sont enregistrés par profil, sans empêcher de continuer ou de valider après la minute.
- Révisions espacées : après une évaluation complète, les réussites prévoient un rappel à 1, 3, 7, 14 puis 30 jours. Une erreur rend la compétence à retravailler immédiatement. Le bouton « Réviser maintenant » sur l'accueil Maths propose les compétences dues, les reprises ne modifient pas les notes, et les échéances sont recalculées selon le résultat. Cette fonctionnalité locale ne déclenche pas de notification externe. Les profils ont leurs propres échéances.

## Règle globale MR-UI-NUM-001 — pavé numérique

Chaque champ de saisie numérique explicite et chaque type HTML `number` est contrôlé à l'insertion et au focus, pour garantir `inputmode=numeric`, ou `decimal` lorsque le champ autorise les décimales. Le réglage s'applique à toute Mission Réussite, y compris les anciens écrans, sans transformer les champs de dictée, mots, prénom ou production écrite en champs numériques. Les contrôles et claviers digitaux déjà intégrés sont conservés. Les nouveaux calculs mentaux disposent aussi d'un pavé 0–9 avec effacement, retour arrière, validation et possibilité d'utiliser le clavier natif. Champs à 16 px minimum pour limiter le zoom mobile ; code PIN reste masqué. Le test Chromium vérifie la déclaration de clavier et son fonctionnement, pas le rendu du clavier système Apple sur un iPhone physique.

## Recette réellement exécutée

- Audit indépendant PASS 74 niveaux, 3 330 supports et réponses, 119 880 recalculs de traces, prérequis, échéances et isolation de profils.
- Recette fonctionnelle complète Chromium PASS 74/74 : 740 réponses évaluées, 222 guidages, 370 entraînements, 148 exemples ; 14 rechargements, 192 configurations d'écran (320/375/390/428/768/1024 px × quatre univers × huit niveaux) sans erreur de console. Échec 8/10, reprise non notée, banque nouvelle, résultats incohérents, défi facultatif et meilleur score réellement enregistrés. Le test de révision espacée ouvre le bouton du menu, traite les échéances dues, vérifie le changement de date et la note inchangée.
- Audit clavier PASS 26 déclarations numériques, 7 champs texte protégés, insertion dynamique, type entier, décimal et PIN. Cinq nouveaux parcours testés par le vrai menu (numération, addition, multiplication, division, calcul mental). Pavé 7/effacement et surfaces de touche 44 px vérifiés.
- 444 cours actifs, dont 74 nouveaux calcul mental ; 10 anciennes entrées entièrement couvertes sont masquées et redirigées vers le niveau correspondant, sans effacer leurs anciennes coches : `c-10`, `c-100`, `c100-bil`, `ta-2`, `n-dou`, `n-moi`, `cm-ast`, `cm-tab`, `cm-bil`, `m056e-mult-facts`. Les activités distinctes de jauge et de fusée jusqu'à cent restent accessibles. Anciennes certifications de multiplication, division et français préservées.
- Recette CI finale du candidat à vérifier : anciens audits et recettes, 552 niveaux français, numération, addition/soustraction, multiplication, division et contrôle de l'inventaire exact des contenus préservés.

## Preuves mobiles (vraies captures navigateur, 390 px)

[Compléments 7 + 3](../docs/recette/mr-math-mental-056f/01-complement-7-plus-3.jpg) · [Passage par la dizaine](../docs/recette/mr-math-mental-056f/02-passage-8-plus-5.jpg) · [Presque-double](../docs/recette/mr-math-mental-056f/03-presque-double-6-plus-7.jpg) · [Compensation](../docs/recette/mr-math-mental-056f/04-compensation-36-plus-9.jpg) · [Regroupement](../docs/recette/mr-math-mental-056f/05-regrouper-7-8-3-2.jpg) · [Pavé et défi personnel](../docs/recette/mr-math-mental-056f/06-pave-numerique-et-defi.jpg) · [Chronomètre](../docs/recette/mr-math-mental-056f/07-defi-chronometre.jpg). Script `tests/capture_mr_math_mental_056f.py`, profil fictif et prérequis simulés pour les captures uniquement.

## Limites et retour arrière

Chromium local et CI ; WebKit/iPhone physique et capacité réelle d'un élève non vérifiés. Le défi mesure les réponses, pas une aptitude humaine globale. Les aides ne bloquent pas la saisie et ne changent aucune note en mode entraînement. Retour arrière test : reprendre `mr-math-div-056e` ; jamais de réinitialisation des acquis. Publication en production séparée sur autorisation.
