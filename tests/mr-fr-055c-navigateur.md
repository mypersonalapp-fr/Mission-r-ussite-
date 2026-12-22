# MR-FR-055C — recette navigateur
Exécuter sur une copie de test, jamais sur les données scolaires réelles. Ouvrir les outils développeur, activer Preserve log, vérifier la console et le réseau. Tester Chrome et Safari iOS, écran étroit et large.
1. Depuis Français > Dictées, ouvrir un niveau accessible de chaque catégorie et de chaque parcours. Vérifier titre, consigne, audio, zone de saisie, retour, absence de débordement.
2. En entraînement, saisir une réponse vide : aucun avancement. Saisir une réponse erronée puis correcte : feedback ciblé, premier essai conservé. Vérifier accents, majuscules, ponctuation, apostrophes et espaces.
3. Provoquer au moins deux erreurs distinctes, terminer avec moins de 90 %. Ouvrir l'atelier. Vérifier nouveaux exemples ciblés, nombre réel de questions et progression jusqu'à 100 %. Échouer à une question de reprise : seule la difficulté restante doit revenir.
4. Réussir la reprise : évaluation complète de dix questions. Vérifier qu'une erreur en évaluation ne révèle pas la solution et est enregistrée pour la remédiation. À 80 %, niveau non validé ; à 90 %, niveau validé.
5. Refaire le même niveau après un échec : série B distincte de A. Recharger la page entre tentatives : compteur conservé. Troisième tentative : retour à A (alternance documentée).
6. Comparer les séries de deux niveaux et des deux parcours. Vérifier que les acquis du parcours scolaire ne dépendent pas du parcours avancé.
7. Tester le bilan de dictée (30 questions), le retour au menu et la persistance des acquis.
8. Pour les syllabes, écouter chaque graphie guidée : contrôler que la voix prononce la syllabe attendue ; le guidage indique la voyelle, pas les consonnes. Signaler toute ambiguïté restante.
9. Vérifier la console après chaque scénario, aucune exception non interceptée ni erreur réseau liée au module.
## Sonde console (à coller avant les scénarios)
```js
window.mr055cErrors=[];
window.addEventListener('error',e=>mr055cErrors.push(String(e.message)));
window.addEventListener('unhandledrejection',e=>mr055cErrors.push(String(e.reason)));
window.mr055cCheck=()=>({errors:mr055cErrors.slice(),input:!!document.querySelector('#mrfr-write'),audio:!!document.querySelector('#mrfr-audio'),next:!!document.querySelector('#mrfr-next'),overflow:document.documentElement.scrollWidth>innerWidth});
```
Appeler mr055cCheck() pendant une dictée et à la fin. Attendu pendant la dictée : input/audio/next vrais, overflow faux, errors vide. Hors dictée les trois contrôles peuvent être faux.
## Critères et preuve
Exécuter aussi `node tests/mr-fr-055c-audit.cjs`. Consigner navigateur/version, commit déployé, scénario, résultat, capture et erreur éventuelle. La recette est un protocole, pas une preuve d'exécution. La validation linguistique exhaustive et la qualité de la synthèse vocale exigent une revue humaine.