# MR-ESP-062L — Parcours annuel et diagnostic doux (TEST)
 
## Audit préalable et corrections
- Forme : dix grandes cartes sur l’accueil K formaient une longue liste. L place le parcours en premier, puis dix entrées en grille compacte, toutes conservées.
- Écriture : « essayé », « exploré », « validé » et « observé » sont séparés ; ne pas assimiler l’ouverture ou l’écoute d’un exercice à une compétence acquise.
- Placement : un seul thème recommandé, cinq périodes accessibles, six étapes et bilans en panneaux repliés. Aucune nouvelle banque de cours dupliquée.
 
## Réalisation
- 5 périodes de 6 thèmes, soit 30 étapes souples. Le premier thème est Saluer et prendre congé. Une mini-séance de 5 à 10 minutes à la fois, groupe de 3 à 5 mots, écoute puis oral ; pas de date imposée. L’enfant peut changer de période ou d’étape. Après exploration, il peut continuer sans attendre une évaluation.
- Recommandations calculées à partir des états réels C–E : groupes découverts, écoute guidée, modèles essayés, validation objective des mots, observation adulte distincte. Bilans D/G/H/I et remédiations suivent leur logique existante, coffre C et échéances réelles ; accès aux autres ateliers B–K, avancé facultatif seulement selon les conditions propres aux modules.
- Diagnostic facultatif, cinq écoutes de reconnaissance, possibilité « Je ne sais pas » et adulte lecteur, pause/reprise, aucun microphone, aucune note ni classement, aucune restriction d’accès. Recommande la période 1 pour un grand débutant ; ne diagnostique pas la prononciation ou la compréhension générale.
- L écrit uniquement sa clé par profil, `mr-esp-ce1-062l-v1` (préférence d’étape et réponses au diagnostic). Les autres modules gardent leurs propres clés ; import de L dans l’index principal réversible octet pour octet.
 
## Recette vérifiée
- `node espagnol-ce1/tests/check-062l-data.cjs` : 30 liens thématiques et parcours, 5 périodes, cinq questions, états de progression séparés, absence d’écriture dans le calcul.
- `check-062l-preview.py` : ouverture réelle de l’aperçu, 320/375/390/428/768/1024 px sans débordement horizontal ni texte bouton coupé, choix libre P5, diagnostic facultatif et reprise, groupe C réellement effectué, retour D à K, bilan verrouillé jusqu’aux guides requis, isolation des profils fictifs.
- `check-062l-integration.py` : entrée CE1 Culture générale > Espagnol, six tailles, diagnostic sauvegardé et repris dans mgram, groupe C modifiant la recommandation, navigation distincte entre profils A/B, anciens états fictifs français/anglais/mathématiques/bibliothèque inchangés, toutes entrées B–K et anglais encore accessibles, CP exclu ; aucune erreur JavaScript. Le fixture partiel de développement charge les styles réels et les dépendances des routes exercées, pas tous les contenus des autres cursus. La recette globale N devra charger la distribution entière.
- Écoute testée avec voix simulée es-ES ; l’audibilité sur le véritable iPhone n’est pas encore vérifiée.
- La direction artistique présente des panneaux blancs discrets et pictogrammes dans les couleurs de l’univers. Pas de nouvelle illustration 3D finale à ce stade. Aucune publication en production.
