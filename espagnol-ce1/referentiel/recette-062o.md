# MR-ESP-062O — Menu harmonisé avec l'anglais (TEST)

## Anomalies constatées (captures iPhone, 2 janvier 2027)
- Le titre et le sous-titre utilisaient une couleur sombre sur le fond sombre, donc étaient presque illisibles.
- Les ateliers étaient des boutons horizontaux clairs, à la différence des cases verticales homogènes de l'anglais. Le vocabulaire gardait un ancien surlignage blanc permanent.
- Le grand bloc de parcours prenait trop de place et le retour était tout en bas.

## Correction ciblée
- Tuiles de deux colonnes, avec pictogramme, intitulé et sous-titre centrés. Couleurs, contours et couleurs du texte issus des mêmes variables de thème que l'anglais.
- Parcours conservé dans une bande compacte, retour en haut, 10 ateliers accessibles, en reprenant les véritables décomptes existants. Aucun renvoi supprimé ni calcul de progression changé.
- Seuls `home-ui.js`, `harmonisation/style.css` et les deux versions de cache de l'index sont modifiés ; données pédagogiques, autres cours et clés de stockage inchangés.

## Recette du 2 janvier
- `check-062o-menu.py` : 48 contrôles (2 modes, 4 univers, 6 largeurs), comparaison des trois couleurs de chacune des 10 cases avec l'anglais ; contraste texte/fond minimum 5,24:1, zéro débordement horizontal et zéro erreur JavaScript.
- 22 parcours d'entrée/retour des ateliers et du parcours annuel (clair/sombre), valeurs des autres matières fictives préservées, aucune progression enregistrée à la seule ouverture.
- Captures de l'entrée réelle en 390 px revues en mode clair et sombre. Test navigateur Chromium, pas de test sur le téléphone physique.
- Aucun déploiement en production sans validation.
