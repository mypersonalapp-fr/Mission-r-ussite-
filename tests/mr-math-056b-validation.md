# MR-MATH-056B — correction P0 du moteur CE1
Base navigation candidate 38d1cadccbd3986dbc23ed624c7eed46243a6361. Aucun changement de main et aucune publication dans ce chantier.

## Ce qui change
- Les anciens `save[id]` (Miguel et autres profils) sont conservés. Une coche ancienne est affichée « Historique · à confirmer », pas « Validé ». Le nouveau registre `mr_math_056b_v1` est distinct dans la sauvegarde de chaque profil. Les anciennes barres du menu incluent encore les coches historiques et une note le précise.
- Chaque nouvelle tentative conserve le nombre d'étapes, erreurs au premier essai, état complet/incomplet, note, historique des 20 dernières tentatives et certification séparée. Un essai interrompu est conservé au redémarrage. Un nouvel essai commence de zéro ; pas de reprise exacte de l'écran en cours après reload.
- Maîtrise enregistrée seulement avec tous les exercices évaluables terminés et au moins 90 % des étapes justes au premier essai (arrondi du seuil vers le haut). Une seconde erreur numérique peut afficher la solution et débloquer la poursuite de la correction, mais ne rapporte aucun point. Une étape composée (colonnes, associations, fractions, horloges) n'est juste que si elle s'achève sans erreur, même si plusieurs manipulations sont nécessaires.
- Les étapes de leçon, animations de découverte et guidages qui ne vérifient pas une réponse autonome ne rapportent pas de point. Les widgets qui évaluent effectivement une réponse sont intégrés (w-pick/grid/line/cut/fl/tube/rkt, horloge réglée non libre, calendrier cible). Les types inconnus n'obtiennent aucune certification par défaut.
- « Mission terminée · à retravailler » pour une note insuffisante, un parcours incomplet ou sans épreuve évaluée ; aucune coche nouvelle ni bouton Mission suivante. L'accès aux autres cours reste libre (pas de verrou généralisé, conformément au parcours existant). La reprise ciblée contient les erreurs avec aide/consigne et possibilité de relancer les banques historiques de remédiation lorsqu'elles existent. Ces banques sont également contrôlées, sans convertir une étiquette ancienne en certification.
- Les tentatives correctement résolues peuvent être relancées. Un échec ultérieur ne retire pas une réussite précédemment confirmée, mais le dernier résultat et la reprise restent visibles.
- Les exercices spécialisés de conversion longueurs et d'orientation utilisent le score premier essai à 90 % au lieu des anciennes coches automatiques/70 %. Les tables valident chaque table après son exercice autonome à 90 %, pas via la méthode guidée ; l'ensemble est acquis seulement lorsque toutes les tables 2–10 ont une nouvelle validation. L'échelle des nombres conserve les records et enregistre les résultats des niveaux.
- L'ancien bilan intermédiaire susceptible d'annoncer « tout est maîtrisé » est remplacé en fin de mission CE1 par le résultat mesuré.
- Les anciens scores/progressions français, CP, CE2 et les données d'autres matières ne sont pas modifiés par ce moteur. Les ensembles d'exercices et les contenus pédagogiques existants ne sont pas réécrits.

## Limites explicites
Ce résultat mesure les réponses d'une série, pas une validation pédagogique indépendante du programme. Le nouvel essai reprend la même banque existante ; des banques disjointes et exercices inédits de remédiation restent à créer au chantier P1. Le correctif n'invente pas de nouveaux contenus, ne crée pas le graphe des prérequis et ne certifie pas les contenus de la totalité des 199 leçons. Les modes externalisés ont été modifiés et contrôlés par vérification de contrat, mais les parcours complets de leurs interfaces spécialisées ne sont pas tous rejoués. Les manipulations guidées exclues du score peuvent avoir des limites pédagogiques signalées au rapport d'audit 056A.

## Recette
`PLAYWRIGHT_CHROMIUM_EXECUTABLE=/tmp/chromium python tests/test_mr_math_056b.py`, Chromium réel headless, profil fictif CE1, serveur HTTP local :
- Accueil → Maths → Astuces → Enlever 5. 0/5 après deux réponses erronées par exercice : pas de nouveau certificat, historique intact, cinq erreurs visibles.
- 4/5 refusé, 5/5 validé après nouvelle tentative ; bilan de calcul mental 18/20 accepté, 17/20 refusé, précédente acquisition conservée.
- Rechargement, tentative interrompue, historique, état de reprise ciblée, garde-fou parcours contourné ; 320/375/390/428/768/1024 px sans débordement sur résultat/reprises.
- Sondes isolées avec données d'une question réelle copiées dans des missions fictives à une étape : match, sort, build, tapmany, col, fr, ck, fic, fic2, tabnb, widgets w-pick/grid/cut/tube. Les erreurs sont détectées dans les 14 cas ; 11 cas sont achevés après erreur, score 0 ; dans les trois sondes ck/tabnb/w-cut laissées incomplètes aucune certification. Aucun acquis injecté dans le navigateur ; les sondes sont des tests locaux. 
- Règle stricte par test de contrat (numérateur/total invalide, 0 question, 90 % et série incomplète).
- Non-régression : recette navigation sur 6 largeurs, audit MR-FR-055C et MR-FR-RESET, recette MR-FR-055C (2 600 réponses sur 130 niveaux) réussis.

Retour arrière : les fichiers de ce commit peuvent être restaurés à la base 38d1cad. Aucune migration destructrice ; nouveau registre de résultats distinct. 
