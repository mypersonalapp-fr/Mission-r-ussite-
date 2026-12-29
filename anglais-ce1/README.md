# MR-ANG-058A — Référentiel CE1, 2026–2027

Dossier autonome, **proposition à valider**. Cette branche ne remplace ni l’ancien anglais ni aucune autre matière et ne charge aucun nouveau script dans `index.html`. Les 30 thèmes et les correspondances scolaire/avancé décrivent des objectifs, pas 60 cours exécutables.

## Décision de conformité

Le [BO n° 31 du 30/07/2020](https://www.education.gouv.fr/bo/20/Hebdo31/MENE2018714A.htm) reste le texte de référence pour le CE1 pendant 2026–2027, confirmé par [Éduscol – Enseigner au cycle 2](https://eduscol.education.gouv.fr/4347/enseigner-au-cycle-2?menu_id=69). Selon l’article 3 de l’[arrêté 2026](https://www.education.gouv.fr/bo/2026/Hebdo12/MENE2602911A), le nouveau programme s’applique au CE1 en 2027–2028, pas en 2026–2027. Une fiche de transition sera nécessaire l’année prochaine. Les [attendus CE1 anglais](https://eduscol.education.gouv.fr/sites/default/files/document/2024lvattendus-de-fin-danneece1anglaispdf-105060.pdf) servent à relier les objectifs aux descripteurs de fin d'année. A1 oral est le cap du cycle, et Pré-A1 sert d’appui. La certification d'un niveau CECRL n'est pas produite par l'application.

Le scolaire couvre surtout trois activités orales, avec phonologie, lexique en situation, culture et **médiation** (coopération, repères culturels, aide à comprendre). Une trace écrite déjà entendue peut soutenir l’oral ; ni lecture autonome, ni dictée, ni rédaction ou conjugaison théorique ne sont des prérequis obligatoires du CE1. Le parcours avancé les développe facultativement. La priorité orale s'applique à la notation : une évaluation sans production communicative ne suffit pas à certifier l’expression orale.

## Cartographie et progression

- `referentiel/competences.json` : 18 objectifs transversaux internes, avec sources et pages, cœur scolaire et écrit facultatif.
- `vocabulaire/themes.json` : 30 contextes, chacun un objectif oral, une phrase modèle originale, une tâche scolaire, un défi avancé distinct et des prérequis explicites. La sélection des thèmes est éditoriale ; elle n'est pas un inventaire exhaustif du programme officiel.
- `progression/periodes.json` : cinq périodes et ordre topologique des thèmes, indépendance du scolaire par rapport à l’avancé. Les contextes d’extension ne verrouillent pas les objectifs centraux.
- `architecture.md` : contrat des contenus, moteur, validation, audio, données privées et transition.
- `referentiel/recette-058a.md` : inventaire historique, contrôle des 28 références, limites.
- `tests/check-referentiel.py` : contrôles de structure et couverture ; `python anglais-ce1/tests/check-referentiel.py` à la racine du dépôt.

## Chantiers suivants (non réalisés ici)

058B phonétique/prononciation; C vocabulaire; D compréhension orale; E expression orale; F interactions; G lecture; H écriture; I grammaire; J histoires et chants; K culture; L progression; M harmonisation; N recette, migration et retrait de l'ancien anglais. Les dossiers ont un contrat de contenu, mais pas de leçons/audios réels à ce stade. Une intégration progressive suivra validation, avec tests du parcours réellement visible et une publication autorisée séparément.
