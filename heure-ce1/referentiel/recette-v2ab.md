# HEURE-A et HEURE-B — 2 janvier 2027

Branche isolée, production inchangée. Centre accessible via Maths → Maths par domaine → Heures et durées → Apprendre à lire l’heure, y compris au niveau d’une période. Les 10 entrées scolaires historiques restent accessibles. Aucune certification modifiée, aucune sauvegarde d’acquis déclenchée par l’ouverture du centre ou des leçons.

## Livraison
- 8 mini-cours, 31 pages rédigées, toutes avec un cadran vectoriel réel, interactif, deux aiguilles distinguées par taille/forme/couleur/libellé, 60 graduations. Heures pleines, minutes par 5, demi-heure, quarts, minutes unitaires (bonus), 24 h et durées. 
- Les deux aiguilles sont manipulables ; l’aiguille courte suit les minutes. Alternatives boutons ±1 h, ±1 min, ±5 min lorsque pertinent. Les exemples contextualisent midi et minuit.
- Aucun déclenchement de certification ; les mini-cours sont libres. Les véritables exercices avec reprise et bilan sont le chantier C, la recette générale D.

## Tests réels réussis
- `node heure-ce1/tests/check-v2ab-data.cjs` : 31 pages, 1 440 configurations horaires, 2 880 franchissements de minutes ; cadrans vérifiés.
- `PLAYWRIGHT_CHROMIUM_EXECUTABLE=/tmp/chromium python heure-ce1/tests/check-v2ab-browser.py` : 31 pages ouvertes depuis l’entrée réelle de l’application, 186 vérifications de largeur, glissement réel à 3 h 15, passage 11 h 59→12 h 00 et 23 h 59→0 h 00 ; exemple initial réinitialisable, ancien acquis conservé et profil inchangé, 0 erreur JavaScript/404 local. Capture contrôlée et confettis masqués uniquement dans ce centre.
- Les modules 056I historiques, autres domaines et matières n’ont pas été modifiés.
