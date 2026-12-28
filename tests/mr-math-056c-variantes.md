# MR-MATH-056C — variantes distinctes et qualité des supports mathématiques
Base : `f316e9d2dae84c18f67c67f14b2ded38ae7c7618` (correctif P0 validé en branche test).
Périmètre : les 199 modules mathématiques CE1 accessibles observés au chantier 056A. Les contenus hors périmètre, les cours initiaux, les identifiants, l'ordre et le nombre des étapes sont conservés.

## Changements
- 88 occurrences strictement identiques remplacées : lab-bil, pav-bil, pt-bil, he-bil (14 chacun) ; sui-bil (1), n-s1 (1), c-10 (6), g-seg (9), g-reg (3), g-per (4), g-air (3), g-fsa (3), g-ang (1).
- Les 18 occurrences supplémentaires répétées après suppression des champs feedback ont également été remplacées : dv-3/dv-4 (4), c-t/as-56 (6), g-air (1), p-tmp/p-dbm (3), n-c999 (1), fh-eg/fh-col (3).
- Chaque remplacement change réellement le support, la représentation, les nombres ou la tâche, et non simplement l'ordre des options. Les leçons de départ restent intactes, à l'exception de corrections linguistiques sans modification des réponses (« une colle », « d’arêtes », « 1 heure », « 1 carreau », pronoms de Léa/Zoé/Nina).
- Les quatre bilans reprennent les compétences travaillées mais avec labyrinthes entièrement nouveaux et chemins distincts ; pavages et formes irrégulières nouvelles ; tableaux de prêts de livres, boutique différente et inscriptions sportives ; horaires, durées et horloges numériques différentes. Les fractions interactives supplémentaires utilisent d'autres partages et une bande découpée en dix parts, au lieu de recopier le disque ou la tablette.
- Données et réponses sont générées ensemble dans `mr-math-056c.js`. Le numéro d’étape et sa compétence sont conservés. Le remplacement est gardé par empreinte des supports d'origine, vérifiée sur la référence exacte avant démarrage ; le module est laissé intact si une version ultérieure a modifié l'un des supports. Une application répétée ne remplace pas deux fois la banque.
- Le registre P0 porte désormais `contentVersion: 056c-1` pour les nouvelles tentatives sur un cours modifié ; aucune écriture ne réétiquette les anciennes validations, et un essai ancien interrompu reste ancien. Les acquis précédemment confirmés ne sont pas écrasés.

## Contrôles
`node tests/mr-math-056c-audit.cjs` : 106 variantes vérifiées par calculs indépendants. Labyrinthes : distance minimum recalculée par propagation sur la grille, positions et murs vérifiés par parcours des flèches. Pavages : comptage des cellules et motifs, périmètres par 4*cellules moins deux fois les contacts, aire par nombre de cellules. Mesures : graduations et longueurs. Horaires : calculs en minutes. Tableaux : sommes, différences, minima/maxima, double entrée, monnaie. Géométrie : déterminant d'alignement, produit scalaire de l'angle, segments et extrémités, solides. Fractions : nombre de parts, numérateur/dénominateur et réponse de lecture.

`PLAYWRIGHT_CHROMIUM_EXECUTABLE=/tmp/chromium python tests/test_mr_math_056c.py` : navigateur Chromium local, profil fictif CE1, comparaison du registre M accessible via les menus avec/sans correctif sur la même référence. Les comparaisons ne suppriment pas les visuels du test des signatures. Elles portent sur les 2 589 étapes hors type teach ; les exercices dynamiques et les mini-questions de leçons ne sont pas comptés dans cette métrique. Le test de rendu ouvre chaque cours depuis Maths/Calcul mental puis cible isolément chaque exercice modifié, sans injecter d'acquisition. Les contrôles réellement rendus sont utilisés pour donner une réponse, vérifier le corrigé et observer la première tentative P0. Six largeurs mobiles/tablettes/desktop (320, 375, 390, 428, 768, 1024 px), une variante par module concerné. Le test couvre également le maintien d'un acquis et d'une tentative ancienne interrompue.

Résultat attendu et contrôlé par code : 199 modules, 2 589 exercices avant/après, **88 → 0 répétitions strictes**, **106 → 0 répétitions en excluant uniquement feedback/compétence**, identifiants/longueurs/types conservés et banque de départ non réécrite.

## Limites
Cette clôture des répétitions strictes et des supports identiques avec feedback différent ne clôture pas le repérage de 213 répétitions pédagogiques du rapport 056A (signature grossière sans visuel). Certains exercices proches sont légitimes pour pratiquer un fait numérique ; les jugements pédagogiques restants devront être revus par compétence. Aucune modification du programme, de la progression annuelle ou des nouvelles notions manquantes n'est incluse. Le P0 ne crée toujours pas de banque inédite pour *chaque nouvelle tentative* : il évalue une série existante ; une banque distincte de réévaluation reste un projet séparé.

Aucune publication. Retour arrière : restaurer les fichiers du commit candidat à la base test, en conservant les preuves de version déjà enregistrées.

### Résultat effectivement observé
- Application de 106 variantes, 0 garde de version rejetée, et 16 corrections éditoriales hors variantes.
- 106 réponses rendues et validées par les vrais contrôles ; 132 écrans (22 modules × six largeurs), aucun débordement horizontal ni erreur JavaScript.
- Registre des acquis antérieurs préservé ; l'essai interrompu garde son ancien identifiant et la nouvelle tentative porte la nouvelle version.
- Les banques spécifiques CP/CE2 n'ont pas été modifiées. Les cours CE1 partagés dans un éventuel menu secondaire conservent leurs IDs et leur nombre d'étapes.
