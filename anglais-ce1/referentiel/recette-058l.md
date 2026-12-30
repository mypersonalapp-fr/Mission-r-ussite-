# MR-ANG-058L — progression annuelle (version candidate)
 
## Constats et périmètre
Inventaire des données réellement chargées dans l'application : 789 niveaux (415 scolaires, 374 avancés), neuf ateliers B à F, H à K. Lecture 058G autonome absente : ne pas inventer de niveau ou de validation. 058A est un référentiel. Les objectifs scolaires de CE1 relèvent principalement de l'oral; H et I restent des compléments.
 
- P1 : 160 niveaux; P2 : 181; P3 : 163; P4 : 176; P5 : 109.
- 45 situations de diagnostic (dont 5 observations adultes), sans validation automatique d'un cours.
- 5 bilans scolaires cumulatifs, 3 banques de 10 situations chacun, 9/10 requis; la remédiation est distincte de l'évaluation. Les évaluations avancées restent rattachées à leurs cours; pas de bilan annuel avancé séparé à ce stade. Ne pas présenter ces bilans scolaires comme une certification de tous les domaines.
- Les saisies d'acquis restent celles des ateliers. La progression annuelle lit les scores réels et stocke seulement le calendrier, le diagnostic, les bilans et les rappels. La reprise de séance mémorise l'étape; les activités sous-jacentes conservent leurs propres mécanismes de sauvegarde.
- Les nouveaux itinéraires relient les vrais cours, la révision du coffre, les périodes et le suivi parental. Il n'existe pas de nouvelle obligation d'achever l'avancé. Les prérequis réels sont respectés.
- Les dates de zones A/B/C 2026–2027 sont intégrées; les dates d'années ultérieures sont indiquées comme indicatives. La période actuelle n'empêche pas de rattraper une période antérieure.
 
## Sources officielles
- Programme applicable au CE1 2026–2027 : repères cycle 2 de l'Éducation nationale, priorité à la compréhension et expression orales : https://eduscol.education.gouv.fr/sites/default/files/document/2024lvreperes-annuels-progression-c2pdf-105057.pdf
- Arrêté du 19 mars 2026 : le nouveau programme de langue vivante s'applique au CE1 à la rentrée 2027–2028 (article 3) : https://www.education.gouv.fr/bo/2026/Hebdo12/MENE2602911A
- Calendrier officiel : https://www.education.gouv.fr/calendrier-scolaire-toutes-les-dates-des-cours-et-des-vacances-100148?annee=58&zone=0
 
## Recette
L'inventaire, les prérequis, le calendrier, les durées, les banques et les intervalles sont vérifiés par check-058l-data.cjs. Trois profils fictifs sont modélisés dans ces tests de logique, et ne constituent pas une simulation pédagogique exhaustive de toutes les interactions annuelles. La recette navigateur check-058l.py couvre la navigation, la reprise, l'indisponibilité audio, la remédiation, les évaluations indépendantes des acquis et le tableau de bord; aucun profil réel n'est utilisé.
 
## Limites avant clôture 058N
Lecture 058G, contrôle exhaustif des contenus, bilan avancé distinct, simulation annuelle intégrale par interactions, voix anglaises effectivement disponibles sur les appareils réels, calendrier officiel des années suivantes, adaptation complète des séances à chaque domaine, révisions qualitatives (attestation adulte) et non-régression finale à établir. Les données existantes de quatrième matière, français et mathématiques ne sont pas modifiées.
