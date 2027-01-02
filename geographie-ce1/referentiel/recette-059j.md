# MR-GEO-059J — Progression annuelle et recette générale (TEST)

## Audit préalable et périmètre
Les étapes A–I ont été implémentées et testées au fur et à mesure. Aucun enchaînement annuel ni bilan de période n'existait encore. Les entrées directes aux groupes étaient internes à leurs modules ; extension minimale des API pour utiliser les vraies activités sans recopier de leçons ou de scores. Forme : deux colonnes centrées, hub compact (9 cartes et bouton Année, visibles sur 390 × 844), une période par écran, compléments repliés. Écriture : « repères conseillés », « bilan », « compléments facultatifs » ; ne pas présenter 195 capitales comme obligation du CE1. Placement : bouton « Mon année · 5 périodes » dans le hub géographie, retour à la période après une activité, aucune autre matière modifiée. Les profils peuvent choisir directement leur période et revenir sur les précédentes.

Programme CE1 de référence : Questionner le monde, espace et temps, année 2026–2027 ; nouveau programme d'histoire-géographie annoncé pour CE1 2027–2028. Ce parcours complémentaire ne remplace ni la classe ni les observations concrètes. [Éduscol](https://eduscol.education.gouv.fr/4770/ressources-d-accompagnement-pour-questionner-l-espace-et-le-temps-histoire-geographie-au-cycle-2), [BO n°22 de 2026](https://www.education.gouv.fr/bo/2026/Hebdo22/MENE2608631A). Séances de 5 à 10 minutes, aucune pression de vitesse, pas de microphone obligatoire.

## Progression proposée
| Période | Repères conseillés | Compléments facultatifs |
|---|---|---|
| 1 — Autour de moi | orientation et position, plan et légende, paysage local, commune/région/pays | boussole, itinéraires |
| 2 — France et paysages | reliefs/eau, météo/milieux, nord et ouest de la France | autres régions, outre-mer, climats/protection |
| 3 — Notre planète | globe/planisphère, continents, océans, échelles de territoire | équateur/pôles, pays voisins |
| 4 — Voyager et rencontrer | saveurs et savoir-faire, traditions et partage | matières, techniques, voyages Afrique centrale et ouest/nord |
| 5 — Du ciel à l'espace | Terre/Soleil, jour/nuit, Lune et gravité | planètes, exploration, monuments France/Europe et Afrique/Proche-Orient |

30 entrées (15 conseillées et 15 facultatives, sans dupliquer les vrais modules), 5 bilans originaux de 10 questions. 68 unités/étapes disponibles librement au total. Les autres pays, régions, sites, cultures et exercices avancés restent accessibles depuis le hub ; pas de blocage en début d'année civile. Validation de chaque repère : meilleur résultat scolaire 9/10 ; période : tous les repères conseillés de la période validés ET meilleur bilan 9/10. Un bilan réussi seul ne valide pas toute la période. Scores par profil et reprise de bilan (`mr-geo-ce1-059j-v1`), conservation du meilleur résultat, aucune écriture à l'ouverture.

## Bilan chiffré A–J
- A : 5 compétences, 100 exercices, 30 questions de carte, globe.
- B : 195 fiches pays canoniques, 39 étapes, 780 exercices.
- C–H : 120 mini-leçons (6 modules de 20), 480 exercices, 18 régions, 20 sites patrimoniaux, 3 itinéraires et une expérience de rotation de la Terre.
- I : un passeport mondial unique, 195 pays, preuves distinctes sans tampons fictifs.
- J : 30 étapes conseillées/facultatives, 50 questions de bilan supplémentaires.
- Total : **1 410 questions**, 5 périodes, 68 unités/étapes d’activité et 5 bilans ; les 30 entrées de progression ne sont pas de nouveaux exercices.

## Intégration de la présentation espagnole 062O approuvée
Version de référence main `7ad304655687b10b16f8cb28c0543c8aaa625fec` ; candidat fusionné en TEST uniquement. Comparaison exacte des fichiers : **1 204 blobs préexistants inchangés**. Les seules exceptions autorisées de fichiers préexistants sont index.html, monde/README.md et monde/passeport-mondial.js. Le test reconstitue index.html main octet pour octet après retrait des seules 37 importations géographie, du branchement, de l'ajout de la Tchéquie et du lien géographique ; version espagnole et toutes les autres entrées intactes. Fichiers nouveaux limités à geographie-ce1, monde/geographie-pays.js et workflow de recette dédié. Aucun effacement de fichiers main. Pas de migration des acquis. Test [check-059j-protection.py](../tests/check-059j-protection.py).

## Recette 059J
- Node : 5 périodes, 30 routes réelles et uniques, 15/15 étapes conseillées/facultatives, 50 questions uniques, 25 permutations équilibrées 3/3/4, contrôle seuil 9 et aucune certification artificielle.
- Chromium : 30 entrées actives et retours à la bonne période, 70 réponses (dont une validation réelle F01, cinq bilans, échec et réussite au seuil de 9), reprise après actualisation, lignes de progression 9/10, une période validée seulement avec ses repères, deux profils fictifs isolés, 71 contrôles de largeur sur 6 formats en mode sombre et clair ; zéro erreur JavaScript ou ressource locale introuvable. Captures vérifiées (hub compact, année, période 3).
- Protection : 1 204 fichiers inchangés, index autrement identique à la présentation 062O. Les validations de recette globale sont enregistrées par le workflow dédié MR-GEO-059 et ses journaux ; ne pas considérer la production comme publiée avant vérification de ce run et validation explicite.
- Limites : environnement navigateur Chromium, pas un iPhone physique ; sorties réelles, apprentissage accompagné et météo locale ne sont pas simulés comme acquis. La QA générale a deux échecs historiques signalés avant cet ajout (test_mr_navigation.py et test_mr_057_routes.py) ; ne pas déclarer une CI générale verte sans preuve.

### Recette globale locale et lanceur CI
Réexécution locale des dix recettes A–J sur le candidat intégrant 062O : 633 contrôles d'écran, 770 réponses jouées (reprises et tentatives incluses), 0 erreur JS, 0 fichier local introuvable. Recette anglaise 058K complète réussie à 320/390/428 px et interface espagnole 062O (48 écrans, 22 routes, contraste minimal 5,24:1). Le premier workflow GitHub a validé le contrôle des 1 204 fichiers et le bloc I–J ; son test anglais a été interrompu par la fermeture du navigateur avant les assertions (le lanceur historique force --single-process/--no-zygote). Le correctif se limite au nouveau lanceur de recette 059J : exactement la fonction test() anglaise préexistante, sans changer ses assertions ni son fichier, exécutée avec le modèle de processus standard sur Chrome GitHub. Les navigateurs locaux monoprocessus gardent les arguments adaptés. Aucun fichier anglais de production ni de test préexistant modifié.
