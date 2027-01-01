# MR-ESP-062G — Je découvre les mots écrits
État : version TEST, aucune publication. Base A–F : abbac134328502bcf47f66fe156a28848aa2e641.

## Audit préalable et choix
Le référentiel prévoit de découvrir l'écrit à partir des mots rencontrés à l'oral. La branche ne comportait pas de lecture espagnole et le menu n'avait que B–F. L'anglais 058G propose un parcours de lecture complémentaire ; ne pas rendre la lecture obligatoire pour apprendre à s'exprimer. Pour une première année, trois mots familiers maximum par thème et par séance, puis phrases très courtes, pas de dictée ni grammaire dans G. Les consignes restent en français. Aucune notation de vitesse ou de voix.
Le contrôle visuel initial à 320 px a révélé un menu trop long (862 px), réduit à 713 px dans la prévisualisation, incluant la barre de sélection TEST. Pas de débordement horizontal. Les réponses et textes sont centrés dans leurs cases, sans nouveau fond jaune. La recette intégrée nécessite les feuilles de style réelles existantes ; leur absence dans le premier montage local faisait déborder la barre de navigation globale. Aucun changement de cette barre ni des autres matières.
Les textes et questions ont été vérifiés ensemble : 120 courts textes originaux, accords de base et accents, questions françaises, ponctuation espagnole, vocabulaire réinvesti ; première période saluer, se présenter, émotions, nombres simples, couleurs, école. Pas de contenu surnaturel. Les images actuelles sont des pictogrammes réutilisés ; aucune nouvelle illustration 3D définitive n'est revendiquée.

## Contenu réel
- 30 thèmes répartis en 5 périodes ; 60 parcours guidés (30 découverte et 30 avancés facultatifs), 180 cartes de rappel de mots.
- 120 courts textes originaux (deux par thème/par parcours), 180 questions lexicales de lecture.
- 10 bilans (5 périodes × 2 parcours), trois banques distinctes de 10 questions par bilan ; 300 questions, 300 signatures distinctes. Les banques reprennent les mêmes mots dans des contextes de lecture différents ; il ne s'agit pas de 300 nouveaux mots.
- En découverte guidée, écoute avant reconnaissance de l'écriture ; adulte possible quand la synthèse vocale est indisponible. En bilan autonome, aucun bouton audio ; en lecture accompagnée, aide et score séparés, sans validation automatique autonome.
- 9/10 requis, trois banques distinctes, reprise des seules erreurs puis épreuve, avant réutilisation explicite accompagnée par adulte. L'avancé ne bloque aucun autre atelier.
- Reprise de la dernière question, aucune écriture des acquis existants B–F. Clé séparée `mr-esp-ce1-062g-v1` dans le stockage de profil déjà présent.

## Preuves
`node espagnol-ce1/tests/check-062g-data.cjs` : 30 thèmes, 180 cartes guidées, 10 bilans, 30 banques, 300 questions, 120 textes indépendants ; stratégies de devinette (positions constantes, cycle de trois, alternances) plafonnées à 7/10.
`check-062g-preview.py` : Chromium réel, 6 tailles (320/375/390/428/768/1024), réponses et navigation sans débordement, lecture orale simulée es-ES et aide adulte, navigation et reprise, deux profils fictifs isolés, six thèmes, score accompagné séparé, échec 8/10, deux remédiations, autre banque 10/10 et déblocage avancé. Zéro erreur JavaScript. Résultats `tests/evidence-062g.json`.
`check-062g-integration.py` : entrée CE1 réelle Culture générale → Espagnol → G, progrès de lecture enregistré dans mgram et relu, profils A/B fictifs et absence CP, données fictives des autres matières intactes, retour aux ateliers B–F et accès à la progression anglais. Six tailles ; zéro erreur JavaScript. Résultats `tests/evidence-062g-integration.json`. Le serveur local reproduisait l'index réel et les fichiers CSS d'origine avec les modules espagnols, navigation et progression anglais nécessaires ; la recette annuelle toutes matières reste à faire lors de N.
Contrôle byte-à-byte : retrait des seuls nouveaux liens/scripts G et remise de la version précédente du home-ui reconstitue exactement l'index source Git 9f177ee7bdda1dece2bde256c16d2beaa17dd338. Aucun fichier français, maths, anglais ou bibliothèque modifié.
Limites : voix simulée pour le parcours audio, pas de vérification sonore sur iPhone physique ; textes courts et supports visuels simples à enrichir dans J/M ; pas d'usage des données de Miguel.
