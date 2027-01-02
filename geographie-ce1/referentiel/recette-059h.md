# MR-GEO-059H — Espace et système solaire (TEST)

## Audit avant modification
Leçon historique `env-1` (« La Terre, le Soleil et la Lune », dans mr-quiz.js) : enseignement et bilan existants ; aucune conversion ni suppression. Le nouveau parcours s'ajoute à la géographie CE1 sans changer ce cours ni ses acquis. Forme : quatre groupes de cinq fiches, boutons centrés à deux colonnes, contenu bref et mode clair/sombre. Écriture : distinction rotation/révolution, saisons et phases ; huit planètes dans l'ordre depuis le Soleil, Pluton planète naine, illustrations explicitement non à l'échelle. Placement : accès unique depuis le hub 059, pas de nouveau menu parallèle. Contrôle visuel : séparation corrigée entre Soleil/Mercure et Jupiter/Saturne, Neptune et libellé entièrement visibles sur écran étroit.

## Production réelle
- 20 mini-leçons originales (Terre et ciel, Lune et gravité, planètes, exploration) : 40 paragraphes, 20 définitions, 20 schémas SVG originaux. Sources contextuelles NASA (9 références).
- 80 questions distinctes, 40 scolaires et 40 avancées ; 20 avec illustration. Quatre défis de 10 questions par mode. Validation 9/10 ; avancé facultatif déverrouillé après réussite scolaire. Réponses équilibrées et mélangées, aucune limite de temps.
- Expérience volontaire « Faire tourner la Terre » : quatre positions d'un repère, cercle éclairé et sombre, avance par quart de tour et remise au début. Pas d'animation imposée, aucune localisation demandée, aucune modification des acquis quand l'enfant manipule le schéma.
- Saisie sauvegardée par profil via le même hôte géographie (`mr-geo-ce1-059h-v1`), reprise de tentative, meilleur score conservé et erreurs de sauvegarde signalées. Les modules précédents ne sont pas modifiés.
- Observation sûre : jamais de regard direct vers le Soleil, lunettes ordinaires inadaptées ; présence d'un adulte compétent et dispositif adapté.

## Sources
- [Système solaire](https://science.nasa.gov/solar-system/solar-system-facts/) et [huit planètes](https://science.nasa.gov/solar-system/planets/)
- [Soleil](https://science.nasa.gov/sun/facts/), [Lune et phases](https://science.nasa.gov/moon/top-moon-questions/), [saisons](https://spaceplace.nasa.gov/seasons/en/)
- [Astéroïdes, comètes, planètes naines](https://science.nasa.gov/solar-system/10-things-whats-that-space-rock/), [sécurité d'observation](https://science.nasa.gov/eclipses/safety/)
- [Univers et galaxies](https://science.nasa.gov/exoplanets/what-is-the-universe/), [station spatiale](https://www.nasa.gov/missions/station/spot-the-station-frequently-asked-questions/)
- Vérification du 2 janvier 2027 ; textes originaux, schémas conceptuels, aucun média protégé reproduit.

## Recette exécutée
- Node : 20 fiches, 20 scènes distinctes, 80 questions uniques, 20 exercices illustrés, 25 permutations par mode et groupe ; distribution 3/3/4, options valides.
- Tests structurels A–H réussis.
- Chromium Playwright : depuis l'entrée CE1 réelle, 20/20 fiches ouvertes, 80 réponses, 20 questions illustrées, expérience des quatre positions et réinitialisation, 67 vérifications de largeur, 6 formats en mode clair/sombre, 2 profils fictifs, reprise en cours, avancé verrouillé puis déverrouillé, réponse erronée suivie d'un résultat 9/10. 0 erreur JavaScript, 0 fichier local introuvable. Captures vérifiées (menu et système solaire). Fixtures français, anglais, bibliothèque, espagnol, passeport et A–G intactes.
- Aucune donnée réelle ni production modifiée. iPhone physique non testé. Recette intégrale J et approbation explicite impératives avant publication.
