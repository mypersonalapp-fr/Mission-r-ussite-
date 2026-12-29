# MR-ANG-058B — recette de la branche de travail

Base 058A : `2cee472b6d0e35b0635c95fe6d801827d7da3b84`, isolée de la production. 28 compétences × 2 parcours = 56 fiches. 38 évaluations de l'écoute et 18 tâches de production accompagnée (niveau scolaire et avancé). 3 banques de 10 questions par parcours évalué = 1 140 items. Le seuil 90 % est appliqué à l'écoute uniquement ; pas de note acoustique automatique. Les banques renouvelées sont distinctes par item dans chaque parcours, mais les mots familiers peuvent volontairement être réutilisés entre objectifs. Les tâches de parole sont validées par attestation d'un adulte, jamais sur la seule pression du bouton « J’ai parlé ».

| Référence | Activité intégrée |
|---|---|
| 058B-01 | Écoute de formulations et comparaison accompagnée des sonorités |
| 058B-02 | Modèles individuels, répétition et attestation orale |
| 058B-03 | Écouter deux mots et déterminer la différence |
| 058B-04 | Écouter deux mots et déterminer l’identité sonore |
| 058B-05 | Reconnaissance du nom de lettre, séquence de lettres en avancé |
| 058B-06 | Comparer nom de lettre et modèle de mot; ordre des énoncés en avancé |
| 058B-07 | Voyelles brèves, /æ/–/ʌ/ en évaluation et modèles élargis |
| 058B-08 | Voyelles longues, /iː/–/ɪ/ en évaluation et autres modèles longs |
| 058B-09 | Consonnes initiales /p/–/t/, autres consonnes en modèles |
| 058B-10 | /h/ initial vs début vocalique |
| 058B-11 | /θ/ vs /t/ évalué, /ð/ présenté en modèles |
| 058B-12 | /ʃ/ vs /tʃ/ en attaque ; fish en modèle final |
| 058B-13 | /tʃ/ vs /ʃ/ en attaque |
| 058B-14 | /ŋ/ vs /m/ en finale |
| 058B-15 | /w/ vs /v/ en attaque |
| 058B-16 | /r/ vs /l/ en attaque |
| 058B-17 | /ɪ/–/iː/ évalué, modèles cat/cut, pull/pool, bed/bad |
| 058B-18 | Compter les syllabes, comparer deux mots en avancé |
| 058B-19 | Choisir une rime, discriminer deux mots en avancé |
| 058B-20 | Repérer la syllabe accentuée, comparer l'accent lexical |
| 058B-21 | Répéter des phrases avec pulsation et accent de phrase, attestation |
| 058B-22 | Modèles question/affirmation, nouvelle question et réponse en avancé ; attestation |
| 058B-23 | Mots courants puis productions en contexte, attestation |
| 058B-24 | Phrase modèle puis phrase nouvelle, attestation |
| 058B-25 | Dialogue enregistré via voix navigateur par tours, répétition et réponse avec adulte |
| 058B-26 | Comptines originales parlées, rime et rythme ; aucun air reproduit |
| 058B-27 | Identifier le sens d'un mot entendu, sans affichage du mot anglais; énoncé plus long en avancé |
| 058B-28 | Répéter, s'enregistrer facultativement et réécouter localement puis effacer |
| 058B-29 | Seuil 90 % sur 10 écoutes, remédiation par erreur, 3 banques différentes puis révision annoncée, historique par profil |
| 058B-30 | Contrôles de structure, tests navigateur profil fictif, tests de conservation et de navigation historique. Validation pédagogique exhaustive et audio sur appareil physique encore nécessaires. |

## Tests

- `node anglais-ce1/tests/check-058b-data.cjs`: PASS 28 paires, 38 parcours objectifs et 18 oraux, 1 140 items, trois banques sans doublon exact intra-parcours, exemples imposés et prérequis.
- Recette navigateur `check-058b.py` : source de test fournie, aucun réseau de production. Les voix et le micro sont simulés pour contrôler le fonctionnement, pas leur qualité acoustique. Les premiers tests Chromium 320, 390 et 428 px vérifient la navigation publique des rubriques historiques, la nouvelle rubrique, le verrouillage et déverrouillage avancé, 8/10 (échec) puis 9/10 (succès), changement de banque, réglage `en-GB` 0,75, micro temporaire, effacement et attestations, conservation des acquis fictifs. Dernière exécution sur le code révisé : PASS 428 px, mêmes vérifications et ouverture de chacune des 28 fiches scolaires, sans débordement horizontal. Audio et micro simulés ; aucune voix réelle utilisée.
- Diff limité à `index.html` (insertion de 3 imports et d'une entrée Anglais/binding) et au dossier anglais-ce1. Les autres contenus ne sont pas modifiés. Aucun test sur compte réel ni publication.

## Limites

L'écoute naturelle dépend des voix anglaises installées ; une voix GB doit être disponible ou l'adulte lit les exemples. L'acoustique, les accents régionaux, la production de l'enfant et les transitions sonores ne sont pas certifiés. Aucun enregistrement réel d'enfant ni test sur iOS physique. Les voyelles et consonnes supplémentaires sont des modèles d'exploration, pas toutes des banques spécifiques. Le vocabulaire authentique, dialogues réellement adaptatifs, illustrations mot par mot et rythmes musicaux ne sont pas fournis ici. Le nouveau parcours utilise les fichiers existants, notamment Rico, sans créer d'illustrations 3D nouvelles. Ceci est un lot fonctionnel testé en environnement de développement, non une clôture pédagogique officielle ou une publication.
