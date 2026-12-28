# MR-FR-055G — Expression et compréhension orale CE1

## Réalisation
Entrée dans le menu Français → Oral, également accessible depuis le menu général Français CE1. Les autres parcours restent inchangés.

| Référence | Compétence |
|---|---|
| 055G-01 | Écouter une consigne simple, agir sur les pictogrammes |
| 055G-02 | Exécuter deux ou trois consignes successives dans l'ordre |
| 055G-03 | Comprendre une phrase entendue |
| 055G-04 | Comprendre une histoire orale |
| 055G-05 | Retenir une information utile dans un message |
| 055G-06 | Répondre oralement à une question |
| 055G-07 | Formuler une phrase orale complète |
| 055G-08 | Reformuler une consigne |
| 055G-09 | Décrire une scène pictographique |
| 055G-10 | Raconter des événements dans l'ordre |
| 055G-11 | Exprimer des émotions et des opinions |
| 055G-12 | Expliquer et justifier |
| 055G-13 | Répondre à deux tours d'un dialogue scénarisé |
| 055G-14 | Enrichir l'expression orale |
| 055G-15 | Évaluations, reprise ciblée, nouvelles séries distinctes et suivi |
| 055G-16 | Audit et recette navigateur, tests de non-régression |

14 compétences, 28 niveaux (scolaire et avancé), 364 supports distincts : 140 entraînements, 140 évaluations, 84 réévaluations ; 104 questions d'écoute à choix, 26 séquences tactiles, 234 activités de production orale dont 26 dialogues à deux tours. Les niveaux de cinq ou trois activités nécessitent 5/5 ou 3/3 pour atteindre 90 %. Après une réévaluation insuffisante, alternance de deux banques d'évaluation finies ; pas de génération illimitée annoncée.

## Oral réel, confidentialité et limites
L'audio est déclenché volontairement par le bouton Écouter. La synthèse vocale utilise fr-FR. Les réponses se déverrouillent après fin de lecture, ou après lecture orale par l'adulte via transcription réservée à l'accompagnant. Aucune transcription à lire dans les questions. Les réécoutes sont permises sans pénalité. Le navigateur ou le système peut ne pas fournir de voix française ; la lecture accompagnée reste disponible. La production orale ne demande pas de réponse saisie. Elle peut se faire directement avec l'adulte ou via le micro facultatif, demandé explicitement, enregistrant au maximum 60 secondes sur l'appareil. Le contenu audio est un objet temporaire : aucune sauvegarde ou transmission du fichier, révocation de l'URL et arrêt des pistes à la sortie ; les observations et résultats restent dans la sauvegarde locale du profil. La relecture exige une décision pour chaque critère et confirmation de l'adulte. Ni la prononciation, ni les pauses, ni le bégaiement, ni l'accent ne sont notés automatiquement. La relecture n'est pas une authentification de la personne. Les dialogues sont scénarisés et non une conversation adaptative générée par IA. Les images de description sont des scènes pictographiques, pas des photos.

Références : [programme français cycle 2, BO du 31 octobre 2024](https://www.education.gouv.fr/bo/2024/Hebdo41/MENE2415135A), [ressources d'accompagnement Éduscol](https://eduscol.education.gouv.fr/4740/ressources-d-accompagnement-du-programme-de-francais-au-cycle-2). La programmation des périodes est le chantier 055H.

## Recette
- Audit structurel : 364 supports uniques, banques et réponses valides, 26 dialogues à deux tours, aucune API d'envoi audio.
- Chromium local : 392 interactions via les contrôles effectivement rendus ; 28 niveaux parcourus, entraînement, échec volontaire et reprise puis réévaluation ; blocage de l'avancé et des réponses avant l'écoute, validation adulte indispensable aux activités libres, deux tours de dialogue, simulation de panne de synthèse et lecture accompagnée, sauvegarde / reprise. Microphone **fictif** de Chromium : création d'un enregistrement MediaRecorder, URL blob locale, réécoute avant validation, disparition à la sortie, aucun son enregistré dans localStorage. Six largeurs 320/375/390/428/768/1024 px, aucune erreur JavaScript. Les scripts sont ceux de la version candidate ; les illustrations du menu historique ne sont pas incluses dans cette copie locale.
- Synthèse vocale simulée pour contrôler le texte transmis au moteur, la locale et le verrouillage : ce test ne contrôle pas le son ou la prononciation réelle du téléphone. Aucun compte réel, enfant ou micro réel utilisé.
- Réinitialisation isolée de l'oral et inclusion dans la réinitialisation de tout le français CE1.
- `node tests/mr-fr-055g-audit.cjs` ; `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/chemin/chromium python tests/test_mr_055g.py`.
