# Suivi du chantier MR-ESP-062
 
| Étape | État vérifiable |
|---|---|
| A | Référentiel initial 30 thèmes et 14 chantiers dans le dépôt. |
| B | Atelier autonome implémenté et testé : 56 niveaux dont 32 évalués, 960 situations, 128 guidées, 24 tâches orales. Rapport `referentiel/recette-062b.md`. Audit complémentaire : suites de réponses corrigées, les quatre stratégies de devinette simples plafonnent à 7/10 sur les 96 banques. |
| C–N | À réaliser. |
 
**Point de reprise :** développer C (vocabulaire 30 thèmes) avec activités contextualisées originales, coffre et révisions. Contrôler systématiquement la répartition des bonnes réponses dans chaque nouvelle banque C–N : pas de séquence systématiquement fixe ou alternée, aucune stratégie triviale de position ne doit atteindre le seuil de maîtrise de 90 %, sauvegarder un ordre stable pendant une tentative. Réutiliser le contrat `MRESP_HOST` (state/persist/mount/home/asset) et prévoir l'adaptateur réel vers les fonctions hôtes du grand index. À l'intégration, insérer une seule entrée dans Culture générale (comme l'anglais) *en fin* des groupes existants afin de ne pas décaler leurs index ; accès CE1 seulement. Ajouter imports isolés, aucune modification des fichiers scolaires. Vérifier le véritable profil fictif de l'application principale et la navigation, sauvegarde vérifiée/rollback, puis audits des autres matières. Préserver la prévisualisation autonome pour essais, ne jamais publier cette page incomplète sur main.
 
Sources et preuve B dans le référentiel ; n'inventer aucun chiffre de validation. Seule la branche mr-esp-062-test a changé. Aucun déploiement, aucune donnée réelle. Ne pas solliciter Ashley pour chaque sous-lot ; remettre un bilan unique quand N est prêt.
