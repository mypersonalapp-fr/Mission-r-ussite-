# MR-VOYAGE-004 — candidat isolé

Base : branche de navigation MR-UI-NAV-002, commit `38d1cadccbd3986dbc23ed624c7eed46243a6361`. Aucun push, aucun déploiement ni modification de main. À intégrer seulement après validation MR-FR-057.

## Livré

- Les quatre univers réellement chargés : Galaxie, Îles, Avion, Terre & étoiles. Les quatre décors WebP et les neuf sprites PNG proviennent de l’archive Library originale `libfile_1f99f650e6c48191b4738fcef9d4010c` (manifest inclus). CSS utilise des images indépendantes, sans déplacement, clignotement ni animation décorative automatique. Les animations de jeux pédagogiques ne sont pas désactivées globalement.
- Accueil compact avec « Reprendre mon aventure », accès à Rico et matières réelles. Profil accessible par avatar; préférence indépendante par identifiant de profil, dans `mr-voyage-universe-v1`. Ni `mgram` ni les scores ne sont modifiés par le choix du thème.
- Barre principale à cinq destinations : Accueil, Mon voyage, Matières, Histoires, Parent. ID distinct `mvbar` pour éviter la cascade !important de l'ancien menu FAB. Boutons de 52 px. Retours du moteur de navigation existant conservés, style homogénéisé. Protection contre la sortie accidentelle des exercices non durables. Les brouillons déjà persistés restent gérés par leur moteur.
- « Mon voyage » ouvre les vraies matières et la programmation existante des cinq périodes de français CE1. Les périodes, groupes, cours, leçons, évaluations, remédiations et statuts sont ceux des moteurs existants. Progression scolaire et avancé sont distincts. Les agrégats historiques potentiellement ambigus ne sont pas présentés comme acquisitions certifiées sur le nouvel accueil.
- Parent : verrou PIN local, établi lors de la première utilisation par l’adulte. Empreinte salée, pas de code en clair ; refus d’un code incorrect et limite de cinq tentatives dans la session. Ce verrou n’est **pas une authentification serveur**, n’offre pas de récupération du code et ne constitue pas une protection contre quelqu’un qui contrôle le stockage du navigateur. L’accès aux réglages parent existants n’est pas remplacé par des données fictives. Le contrôle doit être confirmé comme convenant à un usage familial local avant publication.

## Limites assumées

À cette base, la programmation réelle en cinq périodes n’existe que pour le français CE1. Ce candidat ne transforme pas les maths ni les autres niveaux en fausses périodes : leurs menus fonctionnels et leurs restrictions restent intacts. La cartographie mathématique MR-MATH-056E doit être livrée et intégrée à part. Le candidat est une adaptation de la maquette à l’application réelle, pas une copie interactive des 21 écrans contenant des chiffres fictifs. Les surfaces pédagogiques gardent leurs couleurs de sens et leurs contrôles ; le décor apparaît sur le cadre, la navigation, l’accueil et la carte. Aucun nouveau contenu scolaire.

## Intégration après MR-FR-057

Ne pas merger cette branche intégralement dans main sans revue. Reprendre `img/voyage/`, `mr-voyage.css`, `mr-voyage.js`, puis réconcilier les quelques hooks de `mr-niveaux.js` (`presView`, `refreshBar`, choix de profil, réglages, `voyageContext`, `voyageAction`) avec le code nettoyé. Réconcilier les références d’assets dans `index.html` et leur version/cache avec la version effectivement déployée ; conserver les suppressions de routes/content de 057 et les audits adaptés. Vérifier la disponibilité effective de GO.p et des nouveaux parcours avant de câbler le retour vers les cinq périodes ; ne pas réintroduire les sections archivées. Rejouer toutes les recettes de navigation, des parcours restants, de 057 et des profils, puis vérifier visuellement avant publication. Les résultats de cette base ne valent pas recette de l’intégration finale.

Retour arrière : sur une branche intégrée, revert des commits de design concernés, sans revert de 057 ni de données de progression. Le nouveau stockage de préférence peut rester inutilisé ; ne pas réinitialiser les profils ni leurs acquis. 
