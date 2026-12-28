# MR-FR-RESET-001 — Réinitialiser le parcours français CE1

Le bouton Réinitialiser le parcours apparaît dans les menus des fondamentaux, de chaque domaine, lecture et production écrite. Le choix du périmètre est obligatoire, suivi d'une confirmation. Réinitialisation possible d'un domaine (scolaire et avancé, bilan compris), des six domaines, de la lecture, de la production écrite ou de l'ensemble des nouveaux parcours français CE1. Les anciens jeux et exercices, les anciennes listes de fluence et les autres matières restent intacts.

Le filtrage travaille exclusivement sur les clés connues du profil actif dans mgram ; les autres profils et mr-prof sont préservés. Les validations, historiques, erreurs, évaluations, brouillons et compteurs de tentatives de la partie choisie sont supprimés. Les nouvelles banques de contenus ne changent pas. Écrire la nouvelle sauvegarde locale avant de modifier la mémoire ; annulation ou échec d'enregistrement ne doit pas effacer de données. Le retour après réinitialisation repasse en parcours scolaire. L'actualisation tactile est désactivée pendant la boîte de confirmation.

Recette : `node tests/mr-fr-reset-audit.cjs` et `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/chemin/chromium python tests/test_mr_reset.py`. Profils, acquisitions, écrits et autres scores fictifs exclusivement.
