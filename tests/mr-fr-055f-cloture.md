# MR-FR-055F — Vocabulaire et lexique CE1

## Réalisation
Nouveau parcours CE1 accessible depuis **Vocabulaire**. Les 18 réseaux et fiches du vocabulaire historique sont conservés et consultables ; ils sont réorganisés dans les six groupes du nouveau module. Sept réseaux complémentaires (alimentation, émotions, sport, arts, mathématiques, temps, habitat) portent la bibliothèque à 25 thèmes, 291 fiches au total (non 291 mots uniques). Chaque thème propose des fiches individuelles, une écoute, une révision et un réemploi écrit avec relecture explicite par un adulte. Le score de révision n'est pas présenté comme une validation de la production libre.

| Référence | Compétence |
|---|---|
| 055F-01 | Catégorisation et mots génériques |
| 055F-02 | Champs lexicaux |
| 055F-03 | Synonymes et nuances |
| 055F-04 | Antonymes contextualisés |
| 055F-05 | Familles et liens morphologiques |
| 055F-06 | Les préfixes |
| 055F-07 | Les suffixes |
| 055F-08 | Polysémie |
| 055F-09 | Déduire le sens grâce au contexte |
| 055F-10 | Ordre alphabétique et dictionnaire |
| 055F-11 | Expressions imagées |
| 055F-12 | Réemploi du lexique et précision |

12 compétences x parcours scolaire et approfondissement avancé = 24 niveaux. 312 supports distincts : 120 entraînements, 120 évaluations, 72 réévaluations ; 282 questions à choix, 20 classements alphabétiques tactiles, 10 saisies de mots. Les révisions de thèmes et réemplois libres s'ajoutent à ces supports. Les évaluations de cinq questions sont validées à 90 % (5/5, comme dans 055E) ; la nouvelle évaluation de trois questions requiert 3/3. Les erreurs donnent lieu à un retour ciblé et à une évaluation différente. Les deux banques d'évaluation alternent après un nouvel échec ; pas de génération illimitée annoncée. L'avancé est facultatif et débloqué par validation de la compétence scolaire. L'écoute est disponible en leçon et entraînement ; l'évaluation ne révèle pas les réponses avant le bilan.

La sauvegarde locale est liée au profil actif (clé mr055f_v1). Réinitialisation de ce seul parcours, ou du français CE1 entier, avec confirmation. Les activités historiques, leur stockage historique et les autres matières sont conservés. Le CP garde son vocabulaire existant. Les textes libres sont enregistrés localement et relus explicitement par un adulte ; aucune correction sémantique automatique ou authentification de la relecture n'est prétendue.

Références : [programme français cycle 2, BO du 31 octobre 2024](https://www.education.gouv.fr/bo/2024/Hebdo41/MENE2415135A) et [livret d'accompagnement CE1](https://eduscol.education.gouv.fr/sites/default/files/document/2026livretaccompagnementfrace1pdf-123917.pdf). Les réseaux sont disponibles dès maintenant ; leur placement dans les cinq périodes scolaires relève du chantier 055H, pas du présent chantier.

## Recette
- Audit Node : 312 supports uniques (consigne + propositions/objectif), 24 banques, choix et clés cohérents, 25 réseaux et référentiel historique préservé.
- Chromium local : 336 réponses via les contrôles réellement rendus sur 24 niveaux (entraînement, échec volontaire du test, reprise et réévaluation), 25 réseaux parcourus et quiz validés, conservation du réemploi et validation de relecture, réinitialisation isolée, CP inchangé. Six largeurs 320/375/390/428/768/1024 px, aucune erreur JavaScript. Les scripts sont ceux de la version candidate ; les illustrations du menu historique ne sont pas incluses dans la copie locale. Profil et textes fictifs ; pas de test sur un enfant ni de Safari iPhone réel.
- `node tests/mr-fr-055f-audit.cjs` ; `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/chemin/chromium python tests/test_mr_055f.py`.
- Publication de la branche principale distincte de la validation de la version candidate.
