# MR-FR-055C — restructuration CE1 (26 décembre 2026)

Base conservée : commit 834f648d682e4537b2b77d6d16d57c8692482c90, y compris les travaux de recette existants. Les 220 positions par parcours, les clés de validation et les autres cours ne changent pas.

## Progression

- Orthographe : 7 séries × 5 niveaux × 2 parcours (70 niveaux). Les accents, graphèmes complexes, c/ç, g/gu/ge, s/ss, m devant m/b/p, lettres finales, accords, homophones et mots invariables possèdent chacun des règles et exemples propres. Le parcours scolaire utilise des choix; l'avancé demande une écriture sans proposition. 10 entraînements et 10 évaluations distinctes dans chaque parcours.
- Dictée : 6 séries × 5 niveaux × 2 parcours (60 niveaux), des syllabes aux petits textes. Les banques déjà présentes ont été réorganisées, des phrases contextualisées et des textes cohérents ajoutés. 600 entraînements, 600 évaluations et 600 nouvelles tentatives distinctes. Les petits textes progressent de deux phrases brèves aux textes cumulant accords, pronoms, homophones et ponctuation.
- Les 63 cibles de remédiation existantes sont conservées. Réutiliser un mot étudié en orthographe dans une dictée est un transfert d'apprentissage volontaire, non un doublon de question; les banques de dictée restent disjointes.

Référence pédagogique : [programme de français du cycle 2, BO n°41 du 31 octobre 2024](https://www.education.gouv.fr/bo/2024/Hebdo41/MENE2415135A). Le parcours avancé constitue un approfondissement, pas une exigence officielle CE1 supplémentaire.

## Recette exécutée

- `node --check mr-niveaux.js` : réussi.
- `node tests/mr-fr-055c-audit.cjs` : 4 400 entraînements (ensemble des deux parcours de grammaire/orthographe/dictée), 1 400 questions d'orthographe entraînement/évaluation, 600 dictées d'entraînement, 1 200 évaluations/nouvelles tentatives de dictée, 63 cibles de remédiation; aucune duplication de question d'entraînement ou de cible entre les banques de dictée testées.
- `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/tmp/chromium python tests/test_mr_055c.py` : navigateur Chromium headless, largeur mobile 390 px, serveur HTTP local; chargement, clic audio, erreur/correction, évaluation et déblocage; puis ouverture des mini-leçons et 2 600 réponses via les contrôles réellement rendus, 130 niveaux validés, sans erreur JavaScript ou ressource locale principale en échec.
- Les réponses sont injectées depuis les cibles attendues par un crochet de test local, absent du code livré. Ce test prouve le circuit de réponse/validation, pas la qualité de prononciation d'une voix iOS réelle.
- Aucun effacement de progression, aucune modification des autres modules.

Retour arrière : revert du commit de cette intervention; aucun changement de schéma ni migration de données.
