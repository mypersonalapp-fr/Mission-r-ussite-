# MR-ESP-062J — Immersion espagnole (TEST)
Base I : db7245b0d35bb8ffc10ba39d76cb61d24ea64fb4. Main : 26a8db301fed7d7ee8f49dbe31fe3bd107ba52d6.
 
## Audit préalable et réponse
L'anglais 058J contient des univers d'immersion, textes parlés, accompagnement synthétisé et activités sans capture vocale. Le projet espagnol est grand débutant : reprendre cette logique, avec trois expériences concrètes par période et parcours, une seule courte scène à la fois. Ne pas copier les histoires, chansons, rythmes ou mélodies d'œuvres existantes. L'atelier est facultatif et ludique, sans pression, jamais présenté comme certification.
 
## Contenu livré
30 aventures réinvestissant les 30 thèmes, sur cinq périodes (10 histoires originales, 10 jeux de rôle, 10 comptines parlées). 30 scènes de récit et 30 dialogues guidés avec réponses et sens, 30 lignes de comptines originales. Chaque scène contient un pictogramme, un modèle espagnol, son sens français facultatif et, pour les récits/jeux, une question guidée. Débuter par écouter ou afficher le texte ; l'écoute est toujours facultative, adulte si synthèse indisponible. Les comptines parlées ont un motif instrumental original séparé (8 notes, moins de 5 s, dix motifs différents), produit avec WebAudio comme dans 058J. Pas de voix chantée, pas de chanson protégée, pas d'audio externe, pas de micro ni d'évaluation de prononciation. Sons arrêtés à la demande ou au changement d'écran.
 
Réponses guidées : l'enfant peut se tromper puis réessayer ; avancer exige la bonne réponse, mais aucun score d'examen ni sanction n'est enregistré. Les 60 signatures sont distinctes et les stratégies aveugles fixes/alternées/cycles plafonnent à 14/30. L'avancé se débloque par aventure après exploration accomplie en S ; ceci n'est pas assimilé à une maîtrise linguistique. La progression se conserve dans mr-esp-ce1-062j-v1 par profil, via l'adaptateur existant. Les textes de récit, jeux et comptines sont originaux ; illustrations = pictogrammes de scènes, pas de nouveaux personnages 3D définitifs.
 
## Contrôles
- B–J données : réussis. J : 30 aventures, 60 questions guidées, 30 lignes de comptines et 10 motifs, 30 thèmes couverts.
- Prévisualisation autonome : six largeurs 320/375/390/428/768/1024 sans débordement horizontal ou erreur JS. Lecture es-ES simulée, texte affichable, réponse erronée puis correcte, reprise, avancé verrouillé puis ouvert, jeu de rôle et options prononcées, graphe WebAudio natif (8 oscillateurs), arrêt volontaire et à la navigation, comptine sans score, autre profil vierge.
- Entrée réelle Culture générale → Espagnol → CE1 sur fixtures locales : six largeurs, passage de récit repris dans mgram après rechargement, profils CE1 séparés, accès B–I et anglais encore présents, CP exclu ; aucune erreur JS. Contrôle visuel à 390 px, cases centrées et une scène par page. Les sources anglaises 058J chargées pour la recette sont intactes.
- L'index principal a reçu uniquement une feuille de style, deux scripts et la nouvelle version du menu espagnol. Retirer ces seuls ajouts restitue byte pour byte le blob I (9dc0b859abc0fc17ec0c0c17b8e47afe7dcaf15d).
- Limites : simulation de la voix es-ES dans les tests et exécution du graphe WebAudio en Chromium, pas de preuve du timbre sur iPhone réel ni écoute physique. Aucun déploiement, aucune donnée réelle. K–N restent à faire ; l'accueil doit être condensé lors de L/M.
