# MR-LECTURE-060A — Mon monde de lecture
## 1. Finalité
Bibliothèque jeunesse indépendante du français CE1, de la note scolaire et de l'âge administratif. L'enfant choisit et lit pour le plaisir. Le mode accompagnement propose des questions de compréhension, de vocabulaire, d'émotions et de discernement sans passage obligatoire. Les romans sont de véritables histoires continues, et non des exercices découpés en pages.

## 2. Charte éditoriale
- Fiction réaliste et imagination sans magie, sorcellerie, pouvoirs surnaturels, occultisme, démons, esprits maléfiques, monstres horrifiques, violence graphique ni sexualisation. Les mystères, conflits, injustices, antagonistes et émotions difficiles restent possibles. Les animaux et dinosaures sont traités sans stéréotypes horrifiques.
- Relations sentimentales secondaires, sobres et adaptées à l'âge ; dans les histoires concernées, couples homme-femme conformément à la ligne éditoriale. Tous les personnages et lecteurs méritent le respect ; aucun discours dévalorisant.
- Les personnages peuvent se tromper : jalousie, colère, mensonge, orgueil, désobéissance et choix difficiles. Le récit présente des conséquences plausibles, la responsabilité, des réparations ou des limites ; il ne donne pas une leçon artificielle à chaque page. Le pardon n'oblige pas à renouer un lien dangereux. Un enfant maltraité ou harcelé n'est jamais responsable des actes d'autrui.
- Les thèmes profonds (rejet, séparation, parent absent, moqueries, deuil, peur d'échouer, solitude) exigent une relecture spécifique à l'âge, sans culpabilisation ni exposition inutile. Un personnage peut demander l'aide d'un adulte de confiance. Pas de diagnostic ni de conseil médical, juridique ou psychologique déguisé en fiction.
- Les documentaires, récits historiques et biographies distinguent ce qui est inventé de ce qui est documenté. Références fiables consignées ; faits, dates, cultures et contextes vérifiés avant publication.
- La création est originale : pas de copie, de personnages protégés repris ou d'intrigues seulement renommées. Droits des textes, images, éventuels sons et autres ressources renseignés. Les chansons ou sons protégés ne sont pas reproduits.
- La direction artistique 3D de Mission Réussite est conservée ; véritables couvertures originales et illustrations fixes, cohérence des personnages tenue dans une fiche de référence. L'icône d'un titre planifié est une signalétique de collection et non une couverture commerciale ou une illustration du manuscrit.

## 3. Programme éditorial
18 collections, 90 titres planifiés (5 par collection), objectif 1 000 à terme. Les volumes, niveaux de lecture, âge et chapitres sont des cibles internes, non des exigences scolaires. Le référentiel est consultable dans `catalogue/catalogue-060a.js`.
Les 10 niveaux de lecture sont indépendants des classes ; l'âge est indicatif, la difficulté tient à la longueur, à la syntaxe, au lexique, à la typographie, à la complexité narrative et à l'autonomie. Le chantier 060B affinera le diagnostic non bloquant. Aucun livre n'est verrouillé par l'échec d'une évaluation. L'adulte peut accompagner un choix.
24 valeurs et 18 émotions répertoriées : tags éditoriaux à attribuer lorsqu'un manuscrit les traite effectivement. Les questions morales/personnelles sont ouvertes, sans réponse imposée ni note automatique.

## 4. Architecture modulaire
```
bibliotheque/
  referentiel/     # charte, niveaux, critères, guides de rédaction
  catalogue/      # identifiants immuables, collections et livres versionnés
  editorial/      # contrôles de publication, sources, bibles de personnages
  collections/    # à créer par les chantiers C–Q : un dossier par collection
  ouvrages/       # à créer : MR-LIV-xxx/version/chapitres.json, métadonnées
  illustrations/  # couvertures et scènes 3D originales, provenance et droits
  audio/          # futurs contenus audio autorisés et déclarés (060R)
  lecteur/        # navigation, lecteur, marque-page, carnet et préférences
  comprehension/ # futur mode facultatif, indépendant de la lecture plaisir
  tests/          # inventaire, cohérence éditoriale, accessibilité et parcours
```
Un ouvrage publié possède un identifiant stable, une version, un titre, un synopsis, une collection, un niveau, un âge indicatif, un type, des personnages documentés le cas échéant, les chapitres entièrement rédigés avec identifiants, couverture et illustrations originales et métadonnées de droits, ainsi que vocabulaire, relectures et sources si nécessaires. La publication ne repose jamais seulement sur un contrôle technique ; la relecture humaine demeure obligatoire. Un manuscrit inconnu ne reçoit ni score de maîtrise ni visa éditorial automatique.

Cycle : planifié → brouillon → relecture → approuvé → publié → archivé, avec retour en rédaction en cas de problème. L'étape A ne prétend pas avoir écrit les livres. Aucun titre planifié n'est présenté comme un livre disponible. Le lecteur ne sera relié qu'aux ouvrages publiés conformes aux contrôles. Les identifiants, versions et chapitres permettent de préserver les marque-pages lors des futures mises à jour.

## 5. Règles des sauvegardes et du lecteur
Clé isolée `mr-library-060-v1` dans les données du profil sélectionné. Préférences (taille du texte, mode soir), marque-page par livre et version, chapitres terminés, favoris et carnet. Aucune écriture dans les clés français, mathématiques, anglais ou anciens scores. Un changement de profil doit changer l'état chargé. Une opération échouée ne doit pas être présentée comme enregistrée ; le lecteur final devra confirmer effectivement la persistance. Le contrat du lecteur 060A prépare la séparation technique ; les fonctions de lecture complète et audio seront développées en 060R. 
Lecture libre : jamais de chronomètre imposé, pas de test obligatoire, pas d'échec lié à l'accent, au bégaiement ou au refus du microphone. Enregistrement vocal éphémère par défaut et uniquement pour les ateliers choisis. Lecture hors connexion à tester après implémentation du cache des ouvrages ; aucune promesse de téléchargement à ce stade. Le mode pédagogique est optionnel; la lecture plaisir ne déverrouille ni ne bloque le programme scolaire.

## 6. Remplacement de l'ancien espace Histoires
- Archive GitHub : `archive-histoires-avant-060-20261230` référence `cd6d7dbd207ca0ff2844ae7ea273a2a1817ac501`.
- Nouveau point d'entrée de l'ancienne destination Histoires (s), intitulé Mon monde de lecture / Livres, sans menu parallèle. Suppression du moteur LC inactif de l'index candidat après recherche des dépendances ; ses textes et ancien code restent dans l'archive. Les anciennes données de lecture et statistiques ne sont pas effacées ou converties en maîtrises nouvelles.
- La Lecture scolaire (r), les 552 niveaux français, les 846 maths et tout le cursus anglais restent protégés. L'ancien fichier `hist.html` / `mr-hist.js` dépend d'une autre entrée scolaire, il n'est pas détruit au titre de ce chantier. Les restrictions scolaires des autres matières (HAS et autoUp) ne changent pas.
- L'accès bibliothèque est indépendant du niveau scolaire ; seuls les chemins s et les libellés correspondants sont modifiés. Le modèle de contenu permet d'évoluer sur 10 niveaux.
- Dans cette première version, 0 ouvrage achevé est disponible ; les 90 titres sont visibles comme projets. La production ne doit pas être présentée comme la bibliothèque remplie. Validation de la présentation et choix de déploiement nécessaires avant modification de main.

## 7. Critères pour les prochains chantiers
Pour chaque texte : validation titre/collection et identifiant ; fiche de personnages ; plan complet ; synopsis ; manuscrit et tous chapitres ; vocabulaire et niveau ; couverture originale ; illustrations cohérentes ; exactitude des faits ; relecture linguistique, éditoriale, droits et accessibilité ; contrôle des doublons exacts et ressemblances injustifiées ; essais de navigation sur écran étroit. Pas d'objectif chiffré obtenu en changeant uniquement des prénoms. Les ouvrages publiés sont réellement lisibles de bout en bout.

Étapes A à X : charte, niveaux, aventures, mystères, animaux/dinosaures, espace, sciences/inventions, sports, contes, quotidien, géographie/cultures, histoire, émotions, valeurs, humour, métiers/environnement, romans/séries, lecteur/audio, compréhension/vocabulaire, fluence, carnet, défis, parent, recette. Les 18 univers et 24 chantiers sont répertoriés dans le catalogue. Le prochain chantier est **MR-LECTURE-060B — niveaux de lecture et progression** après validation de 060A.
