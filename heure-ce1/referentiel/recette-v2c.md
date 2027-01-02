# HEURE-C — 2 janvier 2027

9 ateliers (8 notions et bilan scolaire), séries de 10 questions distinctes, choix / lecture du cadran / réglage réel / calcul de durée. Chaque série produit une combinaison de tâches et conserve sa liste initiale. Les minutes exactes et les multiples de 5 restent des exercices d'enrichissement non imposés dans le bilan. Les exemples et exercices emploient des moments de journée explicites au format 24 h. Le réglage 24 h indique la demi-journée seulement et permet de la changer ; pendant la lecture et le réglage, aucune réponse n'est affichée dans le libellé accessible.

Le brouillon est sauvegardé dans `mr_heure056i_v2_atelier` à l'intérieur du profil en cours, par écriture vérifiée du stockage mgram usuel. La saisie des minutes/heures et les déplacements du cadran se conservent, ainsi que l'indice, l'ordre et les résultats. Lecture seule à l'ouverture. Une nouvelle série en cours de brouillon nécessite confirmation. Les résultats d'atelier (justes sans indice, avec indice et difficultés) sont distincts des certifications, et une reprise guidée vers les leçons concernées est disponible. Les anciens acquis n'ont pas été réécrits.

## Tests réels
- `node heure-ce1/tests/check-v2c-data.cjs` : 900 séries, 9 000 questions générées et résolues, validation 12/24 h, écriture et échec de quota contrôlés.
- `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/tmp/chromium python heure-ce1/tests/check-v2c-browser.py` : 90 réponses dans le vrai module, 360 contrôles de largeur, brouillon repris après actualisation, erreur puis indice distingués, 9 bilans persistants, acquis et autres données fictives conservés, aucune erreur JS.
- Nouvelle exécution A/B : 31 pages, 186 contrôles de largeur, glissement et transitions OK ; aucune mutation lors de l'ouverture ou d'une leçon.
- Reste HEURE-D : tests systématiques multi-profils et thèmes, test ancien moteur mesures, protection des autres matières, CI et aperçu avant décision de publication.
