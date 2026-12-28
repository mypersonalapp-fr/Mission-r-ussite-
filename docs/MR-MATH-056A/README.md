# MR-MATH-056A — Audit des mathématiques CE1
**Référence vérifiée :** main `9e081202ad823493fc038b79680c46211c26af3a`.
**Périmètre :** Mathématiques/Calcul mental, profil CE1 fictif, aucune écriture sur dépôts distants ni application d'origine. Audit d'existant, pas recette de corrections ni validation intégrale de la justesse pédagogique.

## Résumé vérifié
- 203 identifiants uniques via les menus accessibles (202 modules portant mth et sans CP/CE2 dans M, dont 199 accessibles ; 4 modules historiques hors mth s'ajoutent au menu).
- 36 nombres, 39 problèmes/monnaie, 43 géométrie/mesures, 21 fractions, 21 heure (dont 4 histoire), 5 astuces, 42 calcul, plus entraînements chronométrés dynamiques distincts. L'inventaire par ID détaillé figure dans inventaire.csv.
- Dans les 199 modules : 468 étapes de leçon, 2 589 exercices statiques (1197 choix,1085 numériques,99 horloge,89 fractions,31 construire,21 associer,19 classement,18 colonnes,15 tableaux de numération,5 choisir schéma,4 fiches type fic,4 fic2,2 tapmany). Les moteurs dynamiques/quiz annexes et les sous-questions ne sont pas comptés comme exercices statiques.
- 88 occurrences supplémentaires d'exercices strictement identiques (83 groupes), 106 supplémentaires en excluant seulement feedback/étiquettes et non les supports visuels. Aucun ID du registre mth dupliqué.
- 1197 réponses de choix contrôlées structurellement : indices valides/options distinctes ; 111 opérations binaires simples repérées automatiquement recalculées, 468 expressions arithmétiques dans les feedbacks recalculées : 0 divergence dans ces sous-ensembles. Ce n'est pas une preuve que les problèmes, visuels et corrigés restants sont tous justes.
- **Anomalie bloquante reproduite en navigateur :** dans « Enlever 5 » (as-m5), répondre 0 aux cinq calculs, deux fois pour chacun, affiche la réponse et débloque Suivant. Après les cinq calculs tous faux, save['as-m5']=1 et l'app affiche « Mission réussie ! Tu as maîtrisé : Enlever 5 », avec 0 reprise maths détectée. La progression « réussie » ne mesure donc pas l'acquisition de cette notion. (Journal math-proof.log, ligne WRONG ALL.) 

## 056A-01 — Inventaire des cours existants
Source : index.html, modules M et GR de maths() ; menus réels MRORD collectés après ouverture de Maths/Calcul mental sous CE1. CSV exhaustif des identifiants accessibles et de ceux signalés mth. Trois entrées mth non parcourues directement par les menus : rem (reprise déclenchée conditionnellement), n-cmp et n-dm (doublons de compétences possibles, pas supprimés). Les historiques his-1/2/3/bil appartiennent au menu temps mais non au périmètre d'exercices mth comptés.

## 056A-02 — Compétences
219 étiquettes nt distinctes, parmi les 199 modules accessibles ; ce sont des étiquettes brutes et non 219 compétences officielles indépendantes. MRREM possède 645 entrées de compétence et 51 groupes pour l'ensemble des matières (pas uniquement maths). Les domaines présents couvrent numération, opérations, calcul mental, problèmes, fractions, mesures, monnaie, heure/durée, figures/solides, repérage, tableaux/diagrammes. Cartographie par id du CSV. Pas de catalogue par période ou référentiel officiel CE1 math autonome.

## 056A-03 — Exercices et évaluations
2 589 exercices statiques/468 leçons. 16 IDs contenant « bil » ou suffixe fin, parmi lesquels 1 historique ; existence de bilans et de missions finales mais la majorité réutilise le moteur ordinaire, qui marque fini comme réussi après résolution/affichage des solutions. Pas d'évaluation autonome uniforme, scores au premier essai, banques disjointes et réévaluation séparée comparables au français. Entraînement dynamique et défis chrono présents mais volumes variables, non inventoriés comme une banque finie.

## 056A-04 — Conformité officielle 2026–2027
Références primaires :
- Arrêté du 22 octobre 2024, BO n°41 du 31 octobre 2024, NOR MENE2415135A, article 3 : application dès la rentrée 2025–2026. https://www.education.gouv.fr/bo/2024/Hebdo41/MENE2415135A
- Annexe 4 du même arrêté, sections CE1, https://www.education.gouv.fr/sites/default/files/document/Annexe%204%20%E2%80%93%20Programme%20de%20math%C3%A9matiques%20du%20cycle%202-403821.pdf
- Ressources d'accompagnement officielles, https://eduscol.education.gouv.fr/4746/ressources-d-accompagnement-du-programme-de-mathematiques-au-cycle-2

Le programme est organisé par année et périodes : nombres jusqu'à mille dès P1, fractions d'un tout introduites P2 puis comparées P4, addition et soustraction de fractions à même dénominateur (annexe pp. 11–13), problèmes structurés, calcul mental quotidien, longueurs et masses, monnaie, temps/durées, espace/géométrie et données. L'approche attendue va du matériel à la représentation puis à l'écriture mathématique, avec verbalisation. Les contenus de la plateforme couvrent plusieurs familles requises, mais une conformité complète ne peut pas être certifiée.

## 056A-05 — Manques ou couverture insuffisante
- Fractions : parts, comparaison, partage, bande, problèmes existants ; dans les 21 modules de fractions, aucune occurrence de calcul explicite « 2/5 + 1/5 » ou analogue détectée dans questions/consignes/options. Les opérations et complément de fraction d'un tout doivent être cartographiés et enrichis, avec dénominateurs officiels 2,3,4,5,6,8,10 ; présence ponctuelle de 1,7 hors liste d'attendus. Distinguer part d'un tout et fraction-nombre sur droite (CE2).
- Données : gr-1/gr-2, tab-1, pt-4 et pt-bil surtout lecture/interprétation ou choix, classement/association ; aucune production de diagramme en barres/enquête réelle démontrée. Concevoir collecte, tableau, diagramme puis interprétation.
- Les problèmes de multiplication, partage, comparaison, transformation existent ; démonstration de couverture exhaustive de toutes les structures officielles et progression par période non faite ; cartographier chaque structure, tester des cas non routiniers et faire verbaliser.
- Estimation et références concrètes de longueur/masse, reproduction/tracé d'une figure avec instrument, procédures de calcul mental exigées : vérifier couverture exhaustive avec le référentiel, non confirmée à ce stade.

## 056A-06 — Erreurs mathématiques
Pas d'erreur sur 111 calculs binaires reconnaissables ni 468 égalités simples ou chaînes opératoires de feedback ; options valides structurellement sur 1197 choix. Ne pas déclarer zéro erreur globale : problèmes à contexte, visuels, réponses libres dynamiques et générateurs n'ont pas tous été résolus. Prioriser vérification des réponses et supports illustrés, notamment divisions avec reste, mesures, horloges, fractions, unités et colonnes avec emprunts. Exemples d'écart à l'attendu et non d'erreur arithmétique : n-mil présente 2345, m-addp feedback 4221, m-soul 3800 ; hors champ scolaire CE1 jusqu'à 1000.

## 056A-07 — Erreurs pédagogiques
Anomalie critique validée avec 5 réponses toutes fausses, deux essais par calcul : écran indique maîtrise et coche le cours, sans remédiation. Le code numStep autorise progression après affichage de solution et finish écrit le succès sans contrôle quantifié. Leçons et bilans partagent le même moteur. Les bilans du nombre et du calcul mental ont un grand nombre de bonnes réponses initialement à l'index 0 dans les données : vérifier mélange des options par moteur avant de conclure à biais visible. Le classement actuel mélange progression scolaire, activités de révision, astuces et notions d'anticipation. Étiquette « Introduction CE2 : millilitre » présente dans géométrie/mesures accessible sans mode avancé distinct.

## 056A-08 — Doublons exacts
Sur 2589 exercices hors teach, groupement JSON tri des clés avec visuels conservés : 2501 uniques, 83 groupes répétés, 88 occurrences en trop. Sans champs hint/ok/ko/nt/fok/fko/lead : 2483 uniques, 101 groupes, 106 occurrences en trop. Exemples : g-reg étapes 2/5 et 9/10 ; pt-2 étape 4 et pt-bil 6 ; pt-1 étape 2 et pt-bil 2 ; he-5 étapes 2/7/11 reprises dans he-bil 2/3/4. Les bilans doivent proposer de nouveaux exercices et non les réponses mémorisées.

## 056A-09 — Doublons pédagogiques
151 groupes/213 occurrences répétées sur une signature plus grossière, QCM et num seulement : consigne normalisée + options triées + réponse, sans image. Cette métrique est un repérage pour revue et non un chiffre de vrais doublons pédagogiques, certaines images diffèrent légitimement. Répétitions inter-cours notamment division partage dv-1/dv-3, tableaux d'apprentissage réutilisés en bilan, exercices tables et astuces. Distinguer reprise espacée intentionnelle, transfert et redondance sans difficulté nouvelle.

## 056A-10 — Progression
Menus organisés découverte/entraînement/bilan par heuristique de nom/id, pas ordonnancement validé par prérequis. Dans le menu quotidien NXT parcourt d'abord fractions, puis nombres, heure, géométrie, problèmes, sans tenir compte de P1/P2 ni maîtrise mesurée. Préférer progression en 5 périodes, centaine P1, fractions d'un tout P2 et comparaison P4, calcul mental quotidien et problèmes récurrents ; pas de révision complète obligatoire CP.

## 056A-11 — Méthodes
Existant : addition/soustraction en ligne et posées, alignement U/D/C, échange 10 unités/1 dizaine ; emprunt en soustraction, groupements égaux et partage, calcul mental par dizaines, compléments, doubles/moitiés, tables, schémas en barres. Recettes spécifiques de tables 5/7/9 : en appoint après sens des opérations. Approfondir explicitation des démarches, décompositions, stratégies diversifiées (dizaines/unités, passage dizaine, compensation, résultats connus), liens entre schémas et équations, choisir méthode selon la situation. Multiplication posée CE2 à ne pas imposer CE1.

## 056A-12 — Représentations/manipulations
Les données contiennent SVG/illustrations pour blocs de base 10, jauges, lignes, règle, horloges, fractions, tableaux, graphes et schémas en barres. Types interactifs présents : ck/fr/col/tabnb/choisir schéma/build/sort/match. Les 7 leçons ouvertes sur navigateur rendent illustrations et contrôles à 390 px sans débordement ; pas de validation complète des manipulations ni des dessins à l'échelle. Ajouter tâches concrètes hors écran ou simulées, liberté de refaire, verbalisation et transfert symbolique ; manipuler ≠ maîtriser.

## 056A-13 — Scolaire/avancé
Aucun choix scolaire/avancé transversal constaté dans les menus Maths/Calcul mental. Révision CP est distincte mais CE2/approfondissement mélangés : milliers au-delà de 1000, mesure contenance/litre-millilitre, droite graduée pour fractions-nombres, aire, périmètre, classifications angles aigu/obtus. Marquer clairement enrichissements, hors tronc obligatoire. Les 5 périodes et mode s/a du français ne constituent pas une progression maths.

## 056A-14 — Correction/remédiation
Feedback disponible en choix et numérique ; MRREM code associant nt/canon et reprises. Pourtant as-m5 : cinq erreurs volontaires passées après affichage de solution, niveau réussi, compteur de reprise 0. Certaines compétences nt non raccordées ou moteur ne rapporte pas toutes erreurs (cause exacte à isoler). Séparer résolution guidée/évaluation au premier essai ; diagnostic par stratégie/compétence, erreurs récurrentes, nouveaux exercices après reprise, historique et règle de maîtrise explicite.

## 056A-15 — Prérequis et déblocages
Menus montrent groupes, état save[id], mais accès sans prérequis observé par ouverture de leçons de chaque onglet sur profil vierge. L'application propose mission suivante selon MRORD ou ID voisin, non selon graphe de dépendances. Ne pas bloquer révisions/diagnostic ; proposer test de départ et graphe prérequis, niveau évalué seulement validé selon résultat, pas le simple achèvement.

## 056A-16 — Plan et recette
1. P0 : corriger le moteur et la sémantique de réussite ; test faux/faux, reprise correcte, score au premier essai, réouverture, absence de faux déblocage ; protéger historiques existants et différencier ancien statut.
2. P1 : référentiel CE1 par période et voies scolaire/avancé, préserver 199 identifiants, séparer notions anticipées. Numération et opérations, problèmes, fractions, grandeurs et mesures, géométrie, données.
3. P1 : traiter les manques officiels (fractions opérations/compléments, production de données, couverture problèmes/procédures) et manipulations, contrôler chaque objet question/réponse/visuel, pas suppression automatique de doublons.
4. P1 : faire des banques distinctes entraînement/évaluation/réévaluation, remédiation personnalisée liée aux erreurs réelles et non à la position de réponse.
5. P2 : tester les parcours complets, tailles 320/375/390/428 et tablette/desktop, robustesse persistance, calculs limites, erreurs/réessais, non-régression français et CP/CE2 avant publication.

**Preuves :** scripts math-inventory.py, math-proof.py, logs math-browser.log/math-proof.log et inventaire CSV. Les pages ont été servies localement (commit exact), navigateur Chromium réel headless, profil fictif CE1, pas d'injection d'acquis. Aucun code applicatif modifié. Les 7 ouvertures n'ont pas produit d'exception JS ; le test volontaire d'échec a révélé une anomalie métier. Une connexion HTTP interrompue après fermeture du navigateur a produit BrokenPipe dans le serveur de test ; ce n'est pas une erreur d'application. 
**Statut :** audit initial effectué, conformité intégrale et correction non validées. Pas de publication.
