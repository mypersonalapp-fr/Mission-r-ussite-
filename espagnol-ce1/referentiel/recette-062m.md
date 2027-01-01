# MR-ESP-062M — Harmonisation et accessibilité (TEST)
 
## Anomalies constatées avant correction
- Forme / placement : le conteneur de l'accueil réel hérite d'une grille du moteur hôte. Le bouton principal et la grille des ateliers occupaient chacun une demi-largeur, coupant visuellement les mots (ex. « Je comprends ») malgré l'absence de débordement horizontal. Une vérification visuelle sur 390 px a révélé le défaut que le seul calcul de débordement n'avait pas détecté.
- Couleurs : sélection violette ou bleue même lorsque l'enfant change d'univers ; harmoniser sans imposer de fond jaune, conserver des panneaux blancs discrets.
- Navigation au clavier : lors d'un remplacement de l'écran, le focus tombait sur le document. Fixer le focus du titre uniquement lors d'une navigation activée au clavier et non d'un toucher.
 
## Modifications
- Règles CSS limitées à l'espagnol : accueil en pleine largeur, grille d'ateliers 2 colonnes, quatre palettes Galaxie, Îles, Avion, Terre & étoiles reliées au sélecteur réellement existant, contraste de l'accent, cibles accessibles, focus visible et préférence de mouvement réduit.
- Réutilisation du visuel fixe existant de Rico sur le parcours (pas de nouvelle illustration 3D générée). Les pictogrammes pédagogiques sont conservés ; l'iconographie de chaque activité n'est pas entièrement 3D. Ne pas présenter ces pictogrammes comme illustrations originales 3D.
- Un script d'accessibilité sans stockage, ni modification du moteur hôte, place le focus au titre après un changement d'écran déclenché au clavier. Pas d'interception de la saisie, ni de la navigation tactile, ni du lecteur des autres matières.
- Le texte, les banques, les critères, les parcours et les mécanismes de sauvegarde B–L restent inchangés. L'index principal reçoit seulement une feuille et un script ciblés ainsi que la version du fichier d'accueil.
 
## Recette
- Aperçu : 12 écrans (accueil, parcours, dix ateliers) × quatre univers × six largeurs (320/375/390/428/768/1024) = **288 contrôles**. Aucun débordement horizontal, aucune cible de bouton visible < 40 px, aucune erreur JavaScript. Le ratio de contraste blanc/accent minimal mesuré est 6,27:1. Assertions supplémentaires : le bouton principal, la grille et ses colonnes utilisent toute la largeur prévue.
- Entrée réelle CE1 : même grille de **288 contrôles**, univers sélectionnés par la véritable fenêtre de profil, quatre couleurs vérifiées, largeur des colonnes et absence de débordement, sans créer de progrès à l'ouverture. Focus clavier aller/retour testé dans les deux contextes. Valeurs fictives des autres matières et entrée anglais conservées.
- Inspection visuelle des quatre univers à 390 px ; après correction, les mots et les cartes sont lisibles sur la largeur complète. Controles L rejoués après harmonisation.
- Tests Chromium sur profils fictifs en distribution partielle, pas de test sur iPhone physique, ni test complet lecteur d'écran, ni certification WCAG. N doit encore effectuer la recette générale du cursus complet.
- Aucune mise en production ni donnée réelle.
