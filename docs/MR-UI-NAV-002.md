# MR-UI-NAV-002 — Continuité de navigation

Constat : sur « Mon année de français », le seul retour disponible était Accueil, qui quittait la matière. Les flèches d'un détail de période et de certains parcours revenaient trop haut dans l'arborescence.

## Correction
- Retour direct au menu de la matière Français ou Maths depuis les écrans qui utilisent l'en-tête commun ; Accueil reste distinct.
- Menu Français : accès aux sept entrées CE1, dont vocabulaire, production écrite, oral et année scolaire. Le menu s'ouvre sur l'écran en cours, peut être fermé sans changer de page et respecte les accès du niveau.
- Retours locaux normalisés (44 px et libellé explicite). Un détail de compétence annuel revient à sa liste d'origine, y compris révisions et prérequis. Une activité lancée depuis la programmation annuelle peut revenir à son contexte précédent ; la sauvegarde et le changement de profil ne mélangent pas les parcours.
- Oral et vocabulaire : retour aux compétences ou réseaux plutôt qu'au menu général depuis une activité. Reprise des sessions existantes sans modifier les acquis. Un changement depuis une ancienne question de grammaire non persistée avertit avant de quitter ; l'évaluation n'est pas déclarée réussie par la navigation.
- Glissement depuis le bord gauche vers la droite (95 px minimum), limité aux écrans sans activité sensible ; ne déclenche pas depuis un champ, un jeu ou un geste vertical. Le bouton retour est toujours disponible.
- Actualisation tactile : le menu annuel, la période, le domaine, la liste orale/lexique sont restaurés lorsqu'ils sont consultables sans interrompre une activité.
- Les banques de questions et les valeurs de progression ne sont pas modifiées.

## Recette locale
- tests/test_mr_navigation.py : 6 largeurs, profil CE1 fictif, navigation réelle entre sept parcours, retour au domaine depuis une activité annuelle, geste tactile synthétique, retour aux listes oral et lexique, reprise du brouillon d'écriture après passage à la lecture, accès Maths/calcul mental/logique/Histoires/Culture/Jeux, vérification des acquis et débordements.
- tests/test_mr_055h.py : 100 activités de bilan, déblocages, six largeurs ; réussi.
- tests/test_mr_pull_refresh.py : cinq largeurs Chromium, retour au menu exact y compris domaine annuel, liste lexique et oral ; protection du brouillon et panne réseau ; réussi.
- Neuf audits JS de français réussis. Aucun profil réel utilisé. Les captures suivantes proviennent d'un profil fictif à 390 px :
  - [Année et bouton Français](recette/MR-UI-NAV-002-annee.png)
  - [Menu Français](recette/MR-UI-NAV-002-menu.png)

Ce correctif n'est pas une nouvelle recette exhaustive de tous les anciens exercices ou des autres classes. Le geste a été reproduit dans le navigateur, et non sur iPhone physique. Aucun changement de base de données. Le retour arrière consiste à revert le commit MR-UI-NAV-002.
