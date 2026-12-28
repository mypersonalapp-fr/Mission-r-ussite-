# MR-MATH-056H — Fractions CE1

## Périmètre et conformité

Base : main 3cda1a3168d360ae3f90c0c46e7f39e912742cbd, intégrant les dernières illustrations du menu français. Aucun contenu français modifié. 34 compétences pédagogiques, l'évaluation/remédiation (35) et le contrôle qualité (36). 68 niveaux nouveaux (33 scolaires et 35 avancés). Référence : [BO n°41 du 31 octobre 2024](https://www.education.gouv.fr/bo/2024/Hebdo41/MENE2415135A), programme applicable à partir de la rentrée 2025. [Document officiel](https://www.education.gouv.fr/sites/default/files/document/Bulletin%20officiel%20n%C2%B0%2041%20du%2031%20octobre%202024-403824.pdf). Les fractions jusqu'à 1, les comparaisons adaptées et les additions/soustractions de même dénominateur, les compléments et le partage sont au niveau scolaire. Fractions supérieures à 1, repérage formel sur la droite et équivalences généralisées sont en approfondissement. Les 373 niveaux B–G, les contenus français et les identifiants/progressions historiques sont conservés. 28 anciens cours fractionnaires redirigés vers les nouvelles compétences mais conservés en archive; pas de destruction automatique des acquis. 546 cours mathématiques actifs.

## Contenu

3060 supports distincts : 136 exemples illustrés, 204 découvertes guidées, 340 entraînements, 2040 questions d'évaluation (3 banques distinctes de 10 par niveau), 340 remédiations. Pizza et gâteau fractionnés, tablette 8 carreaux, bandes de même longueur, comparaison des parts égales/inégales, écriture verticale numérateur bleu/dénominateur ocre, groupes de fruits et objets, droite graduée. Dénominateur modifiable, sélection directe et alternative à boutons, curseur et compteur, champs avec pavé numérique natif et clavier embarqué. Exemple guidé exact 3/4 de pizza, 3/8 de tablette et 1/4 de 12 pommes. Remédiation spécifique au type d'erreur, seuil 9/10 au premier essai, renouvellement par rotation de trois banques, sans effacer une certification antérieure.

## Preuves

- Audit indépendant Node : 68 niveaux, 3060 supports, 546 actifs, 1470 vérifications rationnelles, contrôle des visuels (proportions, nombres d'objets et données), unicité des prompts et cohérence des banques.
- Première recette navigateur locale Playwright Chromium par l'entrée réelle : les 68 niveaux menés jusqu'à leur résultat, 680/680 réponses d'évaluation, 204 guidées, 340 entraînements, 136 exemples, 192 écrans (320/375/390/428/768/1024 × quatre univers × huit exercices). Sans erreur JavaScript. La deuxième recette vérifie en outre les manipulations fixes de référence (sélection de trois parts de pizza, quatre groupes de trois pommes, tick de droite et clavier) avant la boucle de tailles.
- Sauvegarde fictive : acquis antérieurs des domaines historiques, français et B–G vérifiés, rechargement régulier, prérequis, échec 8/10, remédiation non notée, réévaluation différente, conservation d'une certification précédemment acquise.
- Audits de non-régression mathématiques B–G et français 055J, test dédié du nouveau menu français, test navigateur 056G.
- Captures réelles à 428 px : [parts égales et inégales](screenshots-math-fractions-056h/01-parts-egales.png), [pizza 3/4 interactive](screenshots-math-fractions-056h/02-pizza-interactive-3-4.png), [numérateur/dénominateur](screenshots-math-fractions-056h/03-numerateur-denominateur.png), [bandes de même taille](screenshots-math-fractions-056h/04-bandes-comparables.png), [tablette 3/8](screenshots-math-fractions-056h/05-tablette-3-8.png), [12 pommes](screenshots-math-fractions-056h/06-pommes-12-4.png), [droite graduée](screenshots-math-fractions-056h/07-droite-graduee.png), [addition](screenshots-math-fractions-056h/08-addition-fractions.png).

Limites : émulation navigateur, pas de validation physique iPhone, ni d'écoute humaine des voix de synthèse, ni d'accès aux acquis réels de Miguel. Les données fictives restent en instance locale. Le test CI GitHub est déclenché par le commit de branche. Aucune publication de main ni modification de production pendant ce chantier. Retour arrière : conserver main inchangé ou annuler le commit de branche avant intégration.

## Intégration du dernier correctif Oral

Candidat fusionné avec main 3c725fb628ee70b94bec2e38e72b95c4e5479651 : les quatre fichiers de MR-UI-FR-003 restent strictement identiques à main. Aucun conflit ni modification des contenus français. Le candidat contient toujours les 31 fichiers du périmètre 056H, et aucune autre différence par rapport à ce nouveau main. Les recettes H et menu français sont relancées sur cette combinaison exacte.
