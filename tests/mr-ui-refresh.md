# MR-UI-REFRESH-001 — Actualisation tactile

Sur l'accueil et les menus de consultation reconnus : partir du haut de l'écran, tirer vers le bas d'au moins 76 px et relâcher. Une vérification réseau HEAD précède le rechargement du document ; un écran de retour minimal est enregistré dans la session uniquement pour retrouver le menu consulté. Le geste ne modifie aucun résultat enregistré.

Dans un exercice, une mini-leçon, une rédaction, une partie de jeu, une histoire ou un formulaire, le geste n'entraîne jamais de rechargement. Les zones de dessin et les commandes tactiles restent prioritaires. Si la connexion échoue, l'écran courant reste affiché. Les gestes courts, horizontaux, vers le haut et effectués après défilement ne déclenchent pas de rafraîchissement.

Les tests utilisent un profil CE1 fictif et les véritables contrôles de l'application : accueil, parcours de français, retour au menu orthographe après rechargement, brouillon d'écriture inchangé, activité non interrompue, échec réseau. Tests Chromium avec contacts tactiles simulés et WebKit avec événements synthétiques ; pas de test sur un iPhone physique.

Le test de régression 055C ouvre le parcours normal avec le paramètre de session prévu à cet effet, plutôt que de masquer le splash dont le minuteur pouvait le rouvrir en cours de recette.

Retour arrière : revert du commit MR-UI-REFRESH-001. Aucune migration, aucune modification des contenus pédagogiques.
