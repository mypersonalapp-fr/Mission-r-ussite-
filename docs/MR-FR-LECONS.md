# MR-FR-055J-BIS — Leçons et exemples distincts

La leçon « Nommer une personne » reproduisait exactement la même règle et les mêmes lignes d'exemples dans les deux étapes. La cause était le rendu commun des 220 mini-leçons historiques, dans les deux parcours ; les anciennes recettes vérifiaient l'accès aux exercices, sans comparer les deux écrans.

## Correction
- La découverte présente la règle et ses premiers exemples. L'application présente une méthode et d'autres exemples expliqués, jamais une copie des lignes de découverte.
- Les exemples de la compétence signalée sont de vraies phrases : « Le passager attend le bus. », « La lectrice ouvre son roman. », puis notamment « Le médecin examine son patient. » et « Un musicien joue dans un orchestre. ».
- Les exemples affichés commencent par une majuscule et se terminent par une ponctuation. Les graphies des mots isolés, des noms communs, des fragments grammaticaux cités et des distracteurs volontairement erronés restent inchangées. On ne met pas artificiellement de majuscule à un nom commun isolé.
- Le bouton « Lire la leçon du cours » ouvre une fiche distincte contenant les cinq notions, leurs règles et exemples. La fiche reste accessible en consultation quels que soient les déblocages des exercices. Le retour ramène au même cours. Les mini-leçons indiquent « Leçon et exercices ».
- Aucun changement des banques de réponses, des seuils d'acquisition ou clés de progression. Le contrôle automatisé des 440 leçons ouvre une prévisualisation des niveaux verrouillés pour vérifier leur contenu, sans déclarer d'acquis.
- La direction artistique officielle reste inchangée dans ce correctif pédagogique ; les nouvelles propositions visuelles sont séparées.

## Recette
Chromium, profil CE1 fictif : 440 mini-leçons (220 scolaires et 220 avancées), 880 étapes rendues, 2 423 exemples affichés, aucun exemple strictement répété entre les deux étapes du même niveau et aucune étape d'application vide. Les 88 fiches de cours (44 × 2) comportent cinq notions. Toutes les phrases d'encadrement des exemples contrôlées commencent par une majuscule et terminent par un signe de ponctuation. Test de navigation réelle de la rubrique « Reconnaître le nom », bouton cours, retours, deux étapes, démarrage de l'exercice et six largeurs (320/375/390/428/768/1024 px), sans erreur de console ni débordement.
Ces contrôles ne constituent pas une relecture grammaticale humaine exhaustive de chaque ancienne consigne/distracteur ou de tous les exemples de chaque module annexe.
- [Découverte](recette/MR-FR-LECONS-decouverte.png)
- [Application](recette/MR-FR-LECONS-application.png)
- [Leçon du cours](recette/MR-FR-LECONS-cours.png)

Test : `tests/test_mr_fr_lecons.py`. Retour arrière : revert du commit de correction ; aucun changement de base de données.
