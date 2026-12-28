# Mission Réussite — intégration navigation, leçons et univers après MR-FR-057

Base officielle : `10f24692387db99fcabc0db712903bf634129ecb`, code publié `abd0a8b`. Branche isolée `mr-ui-integrated-057`. Aucun push ni déploiement de cette branche par cette recette.

## Intégration sélective

- MR-UI-NAV-002 (`38d1cad`) : navigation réelle des matières, retours, conservation du contexte, geste d'actualisation et brouillons.
- MR-FR-055J-BIS (`ea7323e`) : 44 cours scolaires et 44 avancés avec fiche de cours et cinq mini-leçons par cours ; 440 mini-leçons réelles. Règle et exemples distincts de la seconde étape d'application, majuscule et ponctuation des phrases. Pas de réécriture des banques de questions ou des évaluations.
- MR-VOYAGE-004 (`e1ecf348`, arbre 44afe30) : quatre décors WebP et neuf calques PNG originaux, sans animation décorative automatique, et préférence d'univers séparée par profil. Accueil, Mon voyage, Matières, Histoires et Parent dans la barre du voyage. Les écrans pédagogiques gardent leur code couleur et leurs contenus réels. Aucun exemple fictif n'est injecté dans l'application.
- Un seul retour contextuel visible lorsque le moteur possède un retour local. Priorité à l'origine annuelle exacte si la leçon a été lancée depuis sa période ; sinon retour au parent local du cours. Accueil accessible par la barre, sans double bouton en haut. Dans les menus racine, le bouton de menu de matière est le retour contextuel. L'étape précédente d'une mini-leçon conserve son action propre. Les actions de mini-leçon sont ancrées au-dessus de la barre ; les exemples restent défilables.
- Le bouton Reprendre utilise les redirections historiques de MR-FR-057 lorsqu'une ancienne référence est conservée en mémoire, au lieu de recréer son ancienne mission.

## Protection de MR-FR-057

Réconciliation manuelle des conflits sur index, MRNIV et audits F/G : base nettoyée conservée et seulement les hooks d'interface sélectionnés. Aucun changement de `mr-quiz.js`, `mr-pres.js`, `mr-lecture-055d.js`, `mr-ecriture-055e.js`, des sept fichiers de données D/E/F/G/H/réseaux et bilans ni du carnet de lecteur (12 fichiers comparés octet par octet). `mr-imp.js` demeure absent. Les clefs de cache des fichiers effectivement modifiés ont été renouvelées avec préfixe 057 ; les autres ne sont pas rétrogradées.
Le job comparatif et le job 552 de MR-FR-057 sont conservés. Les recettes navigation, leçons et voyage sont ajoutées à la CI, navigateur Chrome du runner. Délai de la recette principale porté à 25 minutes ; contrôle 057 séparé inchangé.

## Recette locale (Chromium, profil fictif)

Preuves conservées dans le workspace `mr-ui-integrated-evidence/`, captures réelles 390 px dans `docs/recette/mr-ui-integrated-057/`. Aucun test sur données d'enfant réel.
- Comparatif MR-FR-057 : 756 → 499 missions dans le catalogue global, 257 retirées, 0 ajoutée, 479 modules protégés identiques ; 276 unités × 2 = 552 niveaux ; acquis historiques, deuxième profil, corrections, redirections et CP/CE2 conservés.
- Tous les audits statiques français et réinitialisation exécutés : réussite.
- Recette intégrale MR-FR-057 : **552/552 validations en navigateur**, 276 scolaires et 276 avancées, 5 100 réponses par parcours (10 200 au total), réouverture et acquisitions persistantes. Durée locale 373,4 s. Détail des 552 identifiants dans `docs/recette/mr-ui-integrated-057/validation-552.json`.
- Navigation et voyage : 6/6 tailles dans chaque recette. Quatre univers x six tailles, barre horizontale fixe de cinq actions, sélection et reload par profil, CP/CE2, parcours avancé déverrouillé par acquisition de test existante, retour contextuel exact et brouillon d’écriture. Verrou Parent essayé avec code erroné puis correct. Reprise via le vrai bouton Accueil d’une ancienne référence `cj-1` : route nettoyée, acquisition historique conservée et mission absente. L’entrée Histoires active le bon onglet.
- 440 mini-leçons, 88 fiches de cours, 2 423 exemples rendus : aucune étape vide, aucune répétition entre les deux étapes de la même leçon, aucune erreur majuscule/ponctuation selon le contrôle automatisé. Six largeurs validées (320, 375, 390, 428, 768, 1024), y compris boîte tactile et hit-test des actions au-dessus de la barre. Les exemples sont des contenus des leçons, non des exercices inventés pour le test.
- Actualisation tactile : cinq tailles Chromium (320, 375, 390, 428, 768), restauration du sous-menu exact, gestes parasites sans rechargement, leçon et brouillon conservés, échec réseau sans perte. Toutes les recettes locales listées ont terminé avec un code de sortie 0.
- Vocabulaire : 336 réponses via DOM, 25 réseaux, six tailles et CP. Oral : 392 activités DOM, six tailles, erreur de synthèse et micro synthétique (pas d'enregistrement d'enfant). Aucun changement des banques.

## Limites

- La programmation authentique des cinq périodes concerne à cette base le français CE1. Le parcours mathématique MR-MATH-056E reste séparé ; aucune fausse période ou nouveau contenu maths ajouté.
- Le verrou Parent est local à l'appareil, avec PIN salé et sans code en clair, mais pas une authentification serveur ; pas de récupération du PIN. Il ne garantit pas une protection contre une personne contrôlant le stockage du navigateur. Cette limite doit être acceptée avant mise en production.
- Tests Chromium réels à tailles mobiles et ordinateur ; pas de test physique Safari iOS ou tablette tactile réelle. Les captures montrent la vraie version locale candidate, et non les maquettes fictives. La recette sur intégration distante et production sera distincte.
- Retour arrière par revert des commits de cette branche d'intégration, sans revert du nettoyage 057 et sans suppression des acquisitions.
