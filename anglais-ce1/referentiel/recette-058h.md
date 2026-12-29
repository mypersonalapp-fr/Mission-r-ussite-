# MR-ANG-058H — candidat écriture (non publié)
## Périmètre
46 compétences, 92 niveaux (46 scolaires complémentaires et 46 avancés facultatifs), huit univers. 058H-47/48 : évaluation/remédiation et recette, transversales. Le référentiel officiel pour CE1 2026-2027 met l'accent sur l'oral : [attendus CE1 anglais](https://eduscol.education.gouv.fr/sites/default/files/document/2024lvattendus-de-fin-danneece1anglaispdf-105060.pdf). Le [BO du 19 mars 2026](https://www.education.gouv.fr/bo/2026/Hebdo12/MENE2602911A) indique que les nouveaux programmes CE1 entrent en vigueur en 2027-2028. Ne pas faire des ateliers écrits des prérequis obligatoires du cursus oral.
## Inventaire calculé
- 1 104 entraînements (552 par cursus), 1 824 items d'évaluation (trois banques par compétence), 368 items de remédiation. 3 296 situations au total, 0 doublon textuel exact selon signature consigne/audio/modèle/illustration.
- 1 840 réponses contraintes et 1 456 productions libres.
- Copie, lettres, mots, expressions, dictée, remise en ordre, espaces et ponctuation, transformation, mini-leçons ; zones de texte réelles, rédaction de messages, descriptions et récits ; cahier de production avec brouillons et versions sauvegardés par profil via le mécanisme de sauvegarde existant.
- Le seuil de 90 % concerne les réponses contraintes. Pour une réponse libre, suggestions sur quelques règles déterministes (par exemple I likes, apels), critères et attestation adulte ; aucun score automatique de grammaire globale ou de pertinence, aucune transmission du texte à un fournisseur externe.
- Écoute dictée par synthèse vocale locale du navigateur, priorité à une voix en-GB et alternative adulte en cas d'indisponibilité. Écoute normale, ralentie, par segments. Test navigateur simule la voix, pas la qualité de prononciation d'un appareil réel.
- Trois banques inédites ; après épuisement, les séries déjà rencontrées sont des révisions explicitement identifiées, pas de fausse nouvelle validation.
## Limites / suites
Le nombre des activités est réel, mais la répartition des 1 020 cibles par sous-type du cahier des charges n'est pas identique (structure 12 items par niveau). L'originalité textuelle ne garantit pas à elle seule une variété pédagogique parfaite : revue humaine à compléter. Le correcteur déterministe n'est pas un moteur universel de correction linguistique ; les productions inconnues passent par l'observation adulte, sans automatiser la qualité du texte. La validation adulte n'est pas un contrôle d'identité technique.
Les supports visuels sont pictogrammes et le personnage Rico existant, non une nouvelle banque d'illustrations 3D. La dictée inclut mots, phrases et courtes séquences de deux phrases ; la suite de dictées de sons, dialogues et textes longs détaillée par le cahier des charges reste à enrichir. Pas de test physique iPhone.
058G absent de la branche principale lors de l'inventaire ; il n'est pas remplacé par 058H.
## Recette
Lancer `node anglais-ce1/tests/check-058h-data.cjs` et `python anglais-ce1/tests/check-058h.py`. Tester en parallèle la recette générale et comparer tous les blobs hors anglais ; ne pas publier avant autorisation.
