# Suivi du chantier MR-ESP-062
 
| Étape | État vérifiable |
|---|---|
| A | Référentiel initial 30 thèmes et 14 chantiers dans le dépôt. |
| B | Atelier autonome implémenté et testé : 56 niveaux dont 32 évalués, 960 situations, 128 guidées, 24 tâches orales. Rapport `referentiel/recette-062b.md`. Audit complémentaire : suites de réponses corrigées, les quatre stratégies de devinette simples plafonnent à 7/10 sur les 96 banques. |
| C | Vocabulaire : 30 thèmes, 300 entrées lexicales, 90 groupes de découverte, 60 niveaux, 180 banques et 1 800 situations (rappel des mêmes mots selon trois modalités par niveau). Coffre et révisions, tests en interface. Rapport `referentiel/recette-062c.md`. |
| Intégration B–C | Entrée CE1 dans Culture générale, adaptateur du profil et navigation réels testés sur la branche. |
| D | Compréhension orale : 30 thèmes, 180 cartes guidées, 10 bilans de période, 30 banques / 300 situations distinctes. Recette réelle D, C réexécutée. Rapport `referentiel/recette-062d.md`. |
| E–N | À réaliser. |
 
**Point de reprise :** développer E (expression orale) puis F–N. E : modèles audibles, répétition, description simple, expression et choix; ne pas prétendre évaluer automatiquement la prononciation; observation adulte explicite, micro facultatif, respect des hésitations. Réutiliser les acquis de C/D sans pression. Miguel commence totalement de zéro : priorité oral et mini-séances de 3 à 5 expressions, première période bonjour/prénom/émotions, acquisition progressive ; 062B reste complémentaire et commence par les voyelles. Les 30 thèmes de `vocabulaire/data.js` sont désormais réutilisables comme corpus lexical ; D fournit des situations originales graduées, trois banques par bilan de période. Contrôler chaque banque : pas de réponses fixes/alternées, aucune stratégie triviale de position ne doit atteindre 90 %, sauvegarder un ordre stable. Ajouter les nouveaux modules à `home-ui.js` et aux imports de l'index test et de la prévisualisation autonome ; préserver la clé de profil mgram et tous les autres modules. Rejouer les tests B/C et d'intégration progressivement. Contrôler la DA 3D (pictogrammes actuels et Rico, pas de nouvelles illustrations 3D définitives à ce stade). Les niveaux et volumes ne sont pas un objectif arbitraire ; les dix premiers nombres sont déjà disponibles, approfondir progressivement les nombres 11–20 et les autres éléments du référentiel.
 
Sources et preuve B dans le référentiel ; n'inventer aucun chiffre de validation. Seule la branche mr-esp-062-test a changé. Aucun déploiement, aucune donnée réelle. Ne pas solliciter Ashley pour chaque sous-lot ; remettre un bilan unique quand N est prêt.
