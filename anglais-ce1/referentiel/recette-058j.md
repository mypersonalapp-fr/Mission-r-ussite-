# MR-ANG-058J — état de réalisation et recette
## Périmètre
40 références de compétences 058J-01 à 058J-40, chacune proposée en scolaire et avancé (80 parcours). 058J-41/42 = règles de recette et remédiation, non niveaux supplémentaires.
99 supports éditoriaux originaux : 12 comptines, 12 chansons pédagogiques (textes et motifs instrumentaux, voix parlée), 12 histoires, 12 aventures, 15 lieux, 12 dialogues, 12 énigmes, 12 thèmes créatifs. Les 6 titres d'histoires demandés figurent dans la bibliothèque, avec leurs textes originaux.
960 affectations d'activité, 924 signatures distinctes (dédupliquées par contenu et consigne ; 420 occurrences objectives, 540 qualitatives). Ces nombres ne sont pas 960 histoires ou chansons différentes : les supports sont réinvestis. L'objectif proposé de 620 supports et activités répartis par type/cursus reste une cible éditoriale ; les quantités de chansons et histoires par type ne sont pas toutes atteintes.

## Droits
Aucun fichier audio, mélodie ou paroles d'un titre traditionnel ou commercial cité dans le cahier des charges n'a été importé. Les 12 motifs instrumentaux ont été composés pour ce module, sans référence mélodique à un titre existant ; les 24 textes courts sont originaux. Les titres traditionnels cités dans le cahier des charges attendent une vérification d'une édition/autorisation utilisable ; ils ne sont pas annoncés comme disponibles.
Aucun recours à un modèle de prononciation noté, à un microphone ni à un stockage audio.

## Recette — preuves et limites
| Contrôle | État |
|---|---|
| Histoires originales et cohérentes | 12 récits avec problème, résolution et séquence |
| Niveau linguistique | Texte court CE1, prolongements guidés/raisonnement avancé ; relecture pédagogique éditoriale à poursuivre |
| Exactitude des réponses | Audit des clés, choix distincts, ordre, branches, banques disjointes |
| Droits | Contenus originaux uniquement ; répertoire traditionnel non activé |
| Audio normal/ralenti | Commandes de synthèse vocale et Web Audio ; voix locale selon appareil |
| Synchronisation | Indicateur de progression instrumentale ; pas de synchronisation labiale ni de chant enregistré |
| Personnages et art | Réutilisation des visuels présents, pas de remplacement pendant interaction |
| Aventure réelle | Routes et objets distincts ; état réutilisable |
| Missions à embranchements | Deux routes par aventure, choix de l'objet et suite spécifique |
| Objets | Sélection, ordre, utilisation ; pas encore déplacement libre/physique 3D |
| Réduction des animations | Par défaut, désactivation des mouvements de position |
| Microphone | Non requis ; parole libre |
| Enregistrements | Aucun |
| Remédiation | Support séparé et aide ciblée ; échec ne retire pas les acquis |
| Évaluations | Trois banques différentes par compétence/cursus ; après épuisement, révision déclarée |
| Seuil objectif | 90 % ; observations adultes sans score automatique |
| Doublons | Identifiants et banques disjointes, réemploi pédagogique déclaré |
| Cursus | 40 + 40, verrou avancé par acquis correspondant, aucune obligation |
| Sauvegarde | État du parcours, choix de branche et texte fictif uniquement si sauvegarde explicite |
| Mobile | Tests réels Chromium avec profils fictifs en 320/390/428 px |
| Direction artistique | Visuels fixes 3D existants, pas de nouvel environnement 3D continu |
| Non-régression | Uniquement une nouvelle case et ressources isolées, clés français/maths et anglais existant conservées |

Tests : `node anglais-ce1/tests/check-058j-data.cjs` et `python anglais-ce1/tests/check-058j.py` (profil fictif, TTS simulée ; accompagnement Web Audio démarré dans Chromium). Les tests ne certifient pas la qualité acoustique d'une voix sur tous les iPhone. Les fonctionnalités de chant vocal enregistré, animation complète, déplacement libre, synchronisation labiale et répertoire traditionnel ne sont pas déclarées achevées.
