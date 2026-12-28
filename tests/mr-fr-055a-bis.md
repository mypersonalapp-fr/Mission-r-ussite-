# MR-FR-055A-BIS — Qualité du parcours Autour de la phrase (CE1)

Correction des consignes « Quelle est une phrase ? » et « Quelle est une phrase complète ? ». Les 35 niveaux scolaires et 35 niveaux avancés (7 blocs de compétences) ne réutilisent plus la petite banque commune de 10 phrases. Les mini-leçons ont des exemples propres à chaque niveau. Les 44 situations thématiques et les supports dédiés (polysémie, inférence, imaginaire, énumération) fournissent 4 séries distinctes par niveau : entraînement, première évaluation, remédiation ciblée et deuxième évaluation. Les deux séries d'évaluation alternent ensuite ; la banque n'est pas infinie. Même consigne possible quand on travaille la même notion, mais les supports changent. La banque de bilan historique est conservée, sauf correction de la formulation signalée.

Tests exécutés sur copie locale de la page, scripts de production et nouveau mr-niveaux.js, profil fictif Chromium 131 :
- 2 800 supports distincts (70 niveaux × 4 séries × 10), absence de doublon exact de consigne et choix/objectif ; validité des clés, choix distincts, groupes à ordonner et réponses écrites.
- 2 240 interactions de réponse dans les contrôles réellement rendus : pour chacun des 70 niveaux, 10 entraînements, 10 évaluations dont 2 erreurs, 2 reprises et 10 réévaluations ; échec et réussite contrôlés.
- 6 largeurs, 320, 375, 390, 428, 768, 1024 px ; aucune erreur JavaScript dans la recette. Les images du menu général ne sont pas incluses dans cette copie de test ; aucune évaluation de prononciation sur iPhone.
- Les réponses/critères de la banque sont des supports générés à partir de cadres cohérents, relus par thème. L'audit automatique ne constitue pas une relecture humaine exhaustive de chaque formulation.
- Les clés de progression ne changent pas et les anciens acquis restent enregistrés. Aucun changement des modules 055B/C/D/E.

Recettes : `node tests/mr-fr-055a-bis-audit.cjs` et `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/chemin/chromium python tests/test_mr_055a_bis.py`.
