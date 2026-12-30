# MR-ANG-058N — rapport final de la recette candidate

**Version de référence :** `cd6d7dbd207ca0ff2844ae7ea273a2a1817ac501` (058M publiée). Le présent rapport concerne la version candidate 058N. Les trois simulations annuelles sont terminées ; la publication officielle reste soumise à autorisation.

## Inventaire extrait du code

425 niveaux scolaires, 384 avancés, soit 809 entrées de mini-leçons. Les 425 scolaires sont associés à au moins un approfondissement ; 371 approfondissements correspondants (vocabulaire regroupé par thème) et 13 extensions grammaticales facultatives. Les deux cursus et les cinq périodes sont indépendants sur les clés existantes.

| Période | Scolaire | Avancé |
|---|---:|---:|
| P1 | 86 | 78 |
| P2 | 103 | 82 |
| P3 | 88 | 79 |
| P4 | 92 | 88 |
| P5 | 56 | 57 |

2 883 placements d'exercices guidés, 2 960 placements autonomes, 16 566 situations d'évaluation dans les banques, 2 026 remédiations stockées. Ces placements ne sont pas des nombres de supports uniques ; plusieurs exercices oraux exigent l'observation d'un adulte et les remédiations dynamiques B/C réutilisent des supports ciblés. 45 situations de diagnostic, 300 questions de bilans cumulatifs (150 scolaires et 150 avancées), 90 activités de remédiation cumulative. Immersion : 99 supports, dont 12 histoires, 12 aventures, 12 comptines et 12 chansons pédagogiques originales parlées avec accompagnements instrumentaux. Culture : 13 fiches pays et quatre nations constitutives du Royaume-Uni.

## Vérification du cadre scolaire

Le programme CE1 applicable en 2026–2027 reste celui en vigueur avant l'arrêté de février 2026. Selon son article 3, le nouveau programme entre en application au CE1 à la rentrée 2027–2028. Les repères Eduscol du cycle 2 privilégient les tâches orales, avec premières rencontres de l'écrit. L'écrit et la grammaire sont complémentaires ; les approfondissements sont facultatifs. Les volumes locaux ne sont pas des exigences nationales.

- [Bulletin officiel n°12, 19 mars 2026, article 3](https://www.education.gouv.fr/bo/2026/Hebdo12/MENE2602911A)
- [Repères annuels cycle 2, langues vivantes](https://eduscol.education.gouv.fr/sites/default/files/document/2024lvreperes-annuels-progression-c2pdf-105057.pdf)

## Anomalies constatées et corrections candidates

1. B, C, D, E, F, I : sauvegarde de la dernière réponse/observation terminée et reprise de l'évaluation inachevée. Une question ou un dialogue non achevé recommence ; aucun fichier vocal n'est sauvegardé. Les autres ateliers possédaient déjà un brouillon.
2. Après trois échecs, les anciens moteurs pouvaient interdire définitivement une acquisition en refusant tout crédit aux banques déjà vues. Après les trois banques inédites et la remédiation, une reprise accompagnée explicitement autorisée par un adulte permet de valider à 90 % (ou attestation des compétences ouvertes). L'historique différencie une reprise d'une nouvelle banque. Aucun score n'est créé simplement par l'accord de l'adulte.
3. C : remédiation ciblée sur les mots ayant posé problème, cinq exercices guidés existants sélectionnés et nouvelle banque ensuite. Les mots sont conservés dans le coffre et aucun support répété n'est compté comme nouvel exercice.
4. Bilans cumulés : remédiation disponible après le troisième échec, reprise accompagnée possible, sans changement des acquis des modules ni des autres cursus.
5. Les références aux modules anglais sont renouvelées dans l'index pour éviter un cache ancien. Les contenus français et mathématiques et les autres scripts restent identiques.

## Premières preuves de recette

- Les 38 scripts de données/audit de référence et les 39 scripts de la candidate ont terminé avec code 0, dont les contrôles de français et mathématiques ; inventaire 552 français et 846 mathématiques.
- Scénario navigateur candidat : une compétence complète dans chacun des dix modules B–K, dix maîtrises sans erreur de page. Les choix sont effectués sur les vrais contrôles de l'application ; profil fictif et voix de test.
- Scénario spécifique B : interruption après trois réponses, rechargement et reprise à la quatrième, scores 5/10, 8/10, 8/10, remédiations, reprise accompagnée 9/10. C : échec, remédiation ciblée puis deuxième banque et validation.
- Écrans simulés : 32 vérifications sans débordement (accueil annuel, périodes, domaines et niveaux sur 320/375/390/428/768/1024/1280/1920 px). Ce ne sont pas des appareils physiques.

## Recette annuelle terminée le 30 décembre 2026 à 15 h 39 (heure de Paris)

| Profil fictif | Niveaux validés via interface | Bilans réussis | Révisions rejouées | Diagnostic | Erreurs de page finales |
|---|---:|---:|---:|---|---:|
| A, difficultés et aides | 425/425 scolaires | 5/5 | 40 réponses | 45 activités | 0 |
| B, parcours normal | 425/425 scolaires | 5/5 | 40 réponses | 45 activités | 0 |
| C, scolaire + avancé | 809/809 (425+384) | 10/10 | 40 réponses | 45 activités | 0 |
| Total | **1 659/1 659 passages** | **20/20** | **120 réponses sur 12 séances** | 135 activités | 0 |

Les compteurs des niveaux comprennent 62 076 actions et 12 216 réponses/questions comptabilisées par les pilotes de parcours. Tous les identifiants de maîtrise correspondent exactement aux niveaux effectivement parcourus. Les cinq séances quotidiennes, les cinq périodes, les retours après rechargement et les bilans attendus sont attestés dans les traces. Les profils A/B/C sont fictifs, les voix et observations adultes sont simulées, et aucune maîtrise n'a été injectée. La reprise des sessions du cloud s'effectue à partir des stockages réellement produits par les interactions.

Dix erreurs historiques du **pilote de test** (4 A, 4 B, 2 C : sélecteur incorrect `#l-reviews` au lieu de `#l-review`) ont été conservées dans les traces ; les quatre périodes de révision ont ensuite été rejouées avec dix réponses chacune pour les trois profils. Elles sont résolues, aucune anomalie de ce type n'est attribuée à l'application. Les traces exactes, l'inventaire, la recette ciblée et le journal des 39 audits candidats sont disponibles sous `anglais-ce1/tests/evidence-058n/` ; `summary.json` contient les empreintes des trois rapports et les vérifications consolidées. Le pilote corrigé est reproductible.

Les évaluations orales et ouvertes nécessitent une observation humaine. L'audit automatique de données ne certifie pas l'absence de toute erreur linguistique, la qualité de prononciation, la pertinence de tous les exemples ou la différenciation pédagogique exhaustive. Les banques B–I ont été comparées en 058M (14 472 situations, aucun doublon exact dans ce périmètre) ; J/K réutilisent volontairement des supports et leur unicité globale ne doit pas être confondue avec celle des banques de chaque parcours. Certains ateliers proposent des supports riches plutôt que dix questions et les volumes de remédiation varient. Le nombre de chansons réellement chantées n'est pas celui des paroles parlées ; aucun enregistrement vocal d'enfant n'est conservé par défaut. Recette sur iOS/Android physiques et écoute humaine restant à faire.

## Protection et retour arrière

L'ancien anglais a déjà été sauvegardé dans `archive-anglais-ancien-20261229` (99ced2fb147363f27ac3cf127bcc173f41a4666c) avant le retrait de ses accès actifs. Les clés des anciens acquis ne sont pas effacées et ne sont pas artificiellement converties en maîtrises nouvelles. Vérification du retrait des entrées obsolètes et des dépendances communes requise. L'index candidat ne change que les références de versions des modules anglais. Les fichiers métier français, mathématiques, comptes et personnages ne sont pas modifiés.

Si une régression est constatée, revenir au contenu de la version 058M via un commit de rétablissement qui conserve l'historique Git, sans réinitialiser les profils. Aucun déploiement définitif 058N avant autorisation explicite. Après publication, contrôler les ressources servies, l'accès aux profils et aux acquis sans écrire dans le profil réel de Miguel.

## État de clôture

Inventaire et correspondances vérifiés ; cadre officiel identifié ; contrôles automatiques et trois simulations annuelles exhaustives réussis dans le périmètre simulé. Aucun défaut bloquant non résolu n’est observé dans cette recette. Les contrôles humains d’oral et les appareils physiques ne sont pas certifiés. Production 058N : non publiée ; autorisation, sauvegarde et vérification de la version servie restent nécessaires. Aucun « zéro anomalie » global ne peut être garanti hors du périmètre testé.
