/* MR-MATH-056E – proposition de programmation CE1 fondée sur le BO cycle 2. */
(function(root){
'use strict';
root.MRMATH056E_PLAN={
  "version": "056e-1",
  "periods": [
    {
      "number": 1,
      "months": "Septembre – octobre",
      "title": "Fondations et premières centaines",
      "goal": "Consolider les nombres, constituer des centaines dès la rentrée, introduire l’addition posée et le sens des problèmes."
    },
    {
      "number": 2,
      "months": "Novembre – décembre",
      "title": "Vers mille et les premiers partages",
      "goal": "Étendre les nombres jusqu’à mille, rencontrer les fractions unitaires, les centimes et les premières données."
    },
    {
      "number": 3,
      "months": "Janvier – février",
      "title": "Calculer, résoudre et représenter",
      "goal": "Introduire la soustraction posée au plus tard, travailler les fractions non unitaires et l’écriture à virgule en monnaie."
    },
    {
      "number": 4,
      "months": "Mars – avril",
      "title": "Comparer, déduire, enchaîner",
      "goal": "Comparer des fractions dans des cas simples, approfondir les tables, les durées, les problèmes et les tracés."
    },
    {
      "number": 5,
      "months": "Mai – juillet",
      "title": "Réinvestir et faire le bilan",
      "goal": "Revoir les acquisitions, calculer avec les fractions d’un même tout, mobiliser plusieurs notions et préparer la suite."
    }
  ],
  "domains": {
    "nb": "Nombres et numération",
    "calc": "Calcul et opérations",
    "prob": "Résolution de problèmes",
    "fra": "Fractions d’un tout",
    "mes": "Longueurs et masses",
    "money": "Monnaie",
    "temps": "Heures et durées",
    "geo": "Espace et géométrie",
    "data": "Tableaux et données"
  },
  "courses": [
    {
      "id": "n-uni",
      "period": 1,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "n-diz",
      "period": 1,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "bl-dz",
      "period": 1,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "n-cen",
      "period": 1,
      "domain": "nb",
      "track": "s",
      "pre": [
        "n-diz"
      ],
      "required": []
    },
    {
      "id": "bl-cen",
      "period": 1,
      "domain": "nb",
      "track": "s",
      "pre": [
        "n-diz"
      ],
      "required": []
    },
    {
      "id": "n-c100",
      "period": 1,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "n-let",
      "period": 1,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "ce-l2",
      "period": 1,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "n-av",
      "period": 1,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "n-s1",
      "period": 1,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "n-s2",
      "period": 1,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "tn-1",
      "period": 1,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "tn-2",
      "period": 1,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "bl-cmb",
      "period": 1,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "bl-fab",
      "period": 1,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "n-dec",
      "period": 1,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "ce-l4",
      "period": 1,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "n-dr",
      "period": 1,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "sui-1",
      "period": 1,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "c-10",
      "period": 1,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "ta-1",
      "period": 1,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "ta-2",
      "period": 1,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "c-at",
      "period": 1,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "c-st",
      "period": 1,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "cm-add",
      "period": 1,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "cm-sou",
      "period": 1,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "cm-diz",
      "period": 1,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "as-m5",
      "period": 1,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "c-9",
      "period": 1,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "m056e-add-sens",
      "period": 1,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "m056e-add-posed",
      "period": 1,
      "domain": "calc",
      "track": "s",
      "pre": [
        "m056e-add-sens"
      ],
      "required": [
        "m056e-add-sens"
      ]
    },
    {
      "id": "pb-s1",
      "period": 1,
      "domain": "prob",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "pb-s2",
      "period": 1,
      "domain": "prob",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "pb-s3",
      "period": 1,
      "domain": "prob",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "pb-s4",
      "period": 1,
      "domain": "prob",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "g-fig",
      "period": 1,
      "domain": "geo",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "g-cot",
      "period": 1,
      "domain": "geo",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "g-cpt",
      "period": 1,
      "domain": "geo",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "g-qua",
      "period": 1,
      "domain": "geo",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "g-sol",
      "period": 1,
      "domain": "geo",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "lab-1",
      "period": 1,
      "domain": "geo",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "es-ori",
      "period": 1,
      "domain": "geo",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "me-1",
      "period": 1,
      "domain": "mes",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "g-reg",
      "period": 1,
      "domain": "mes",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "ge-2",
      "period": 1,
      "domain": "mes",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "m056e-clock-intro",
      "period": 1,
      "domain": "temps",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "fh-h2",
      "period": 1,
      "domain": "temps",
      "track": "s",
      "pre": [
        "m056e-clock-intro"
      ],
      "required": []
    },
    {
      "id": "he-5",
      "period": 1,
      "domain": "temps",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "tab-1",
      "period": 1,
      "domain": "data",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "m056e-money-centimes",
      "period": 1,
      "domain": "money",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "n-c999",
      "period": 2,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "m056e-mille",
      "period": 2,
      "domain": "nb",
      "track": "s",
      "pre": [
        "n-cen"
      ],
      "required": [
        "n-cen"
      ]
    },
    {
      "id": "m056e-ray1000",
      "period": 2,
      "domain": "nb",
      "track": "s",
      "pre": [
        "n-cen",
        "n-dr"
      ],
      "required": []
    },
    {
      "id": "n-ord",
      "period": 2,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "n-ent",
      "period": 2,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "n-s5",
      "period": 2,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "n-s10",
      "period": 2,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "tn-3",
      "period": 2,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "sui-2",
      "period": 2,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "ord-1",
      "period": 2,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "ord-2",
      "period": 2,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "m056e-rank100",
      "period": 2,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "n-s20",
      "period": 2,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "sui-bil",
      "period": 2,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "n-pi",
      "period": 2,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "c-100",
      "period": 2,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "c100-1",
      "period": 2,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "c100-2",
      "period": 2,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "c100-bil",
      "period": 2,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "cm-cen",
      "period": 2,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "m056e-add-line",
      "period": 2,
      "domain": "calc",
      "track": "s",
      "pre": [
        "m056e-add-sens"
      ],
      "required": []
    },
    {
      "id": "n-dou",
      "period": 2,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "n-moi",
      "period": 2,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "m-mul",
      "period": 2,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "as-5",
      "period": 2,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "pb-s6",
      "period": 2,
      "domain": "prob",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "pb-s9",
      "period": 2,
      "domain": "prob",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "p-cmp",
      "period": 2,
      "domain": "prob",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "m056e-barres",
      "period": 2,
      "domain": "prob",
      "track": "s",
      "pre": [
        "pb-s1",
        "pb-s3"
      ],
      "required": []
    },
    {
      "id": "p-fac",
      "period": 2,
      "domain": "prob",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "g-seg",
      "period": 2,
      "domain": "geo",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "g-mil",
      "period": 2,
      "domain": "geo",
      "track": "s",
      "pre": [
        "g-seg"
      ],
      "required": []
    },
    {
      "id": "ge-1",
      "period": 2,
      "domain": "geo",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "lab-2",
      "period": 2,
      "domain": "geo",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "g-dep",
      "period": 2,
      "domain": "geo",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "me-2",
      "period": 2,
      "domain": "mes",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "me-5",
      "period": 2,
      "domain": "mes",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "m056e-me-choose",
      "period": 2,
      "domain": "mes",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "he-2",
      "period": 2,
      "domain": "temps",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "fh-h3",
      "period": 2,
      "domain": "temps",
      "track": "s",
      "pre": [
        "fh-h2"
      ],
      "required": []
    },
    {
      "id": "m056e-unit-fr",
      "period": 2,
      "domain": "fra",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "fh-eg",
      "period": 2,
      "domain": "fra",
      "track": "s",
      "pre": [
        "m056e-unit-fr"
      ],
      "required": []
    },
    {
      "id": "fp-1",
      "period": 2,
      "domain": "fra",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "m056d-data-table",
      "period": 2,
      "domain": "data",
      "track": "s",
      "pre": [
        "tab-1"
      ],
      "required": []
    },
    {
      "id": "pt-1",
      "period": 2,
      "domain": "data",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "pt-4",
      "period": 2,
      "domain": "data",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "n-s3",
      "period": 3,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "n-s4",
      "period": 3,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "nb-bil",
      "period": 3,
      "domain": "nb",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "m-sou",
      "period": 3,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "m056e-sub-line",
      "period": 3,
      "domain": "calc",
      "track": "s",
      "pre": [
        "m-sou"
      ],
      "required": []
    },
    {
      "id": "m056e-sub-posed",
      "period": 3,
      "domain": "calc",
      "track": "s",
      "pre": [
        "m-sou"
      ],
      "required": [
        "m-sou"
      ]
    },
    {
      "id": "cm-ast",
      "period": 3,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "m056e-multiplication",
      "period": 3,
      "domain": "calc",
      "track": "s",
      "pre": [
        "m-mul"
      ],
      "required": [
        "m-mul"
      ]
    },
    {
      "id": "cm-tab",
      "period": 3,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "pb-s5",
      "period": 3,
      "domain": "prob",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "pb-s7",
      "period": 3,
      "domain": "prob",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "p-gre",
      "period": 3,
      "domain": "prob",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "p-par",
      "period": 3,
      "domain": "prob",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "dv-1",
      "period": 3,
      "domain": "prob",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "dv-2",
      "period": 3,
      "domain": "prob",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "dv-3",
      "period": 3,
      "domain": "prob",
      "track": "s",
      "pre": [
        "dv-1",
        "dv-2"
      ],
      "required": []
    },
    {
      "id": "dv-4",
      "period": 3,
      "domain": "prob",
      "track": "s",
      "pre": [
        "dv-3"
      ],
      "required": []
    },
    {
      "id": "p-dbm",
      "period": 3,
      "domain": "prob",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "p-moy",
      "period": 3,
      "domain": "prob",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "m-sg2",
      "period": 3,
      "domain": "prob",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "g-ang",
      "period": 3,
      "domain": "geo",
      "track": "s",
      "pre": [
        "g-cot"
      ],
      "required": []
    },
    {
      "id": "ge-3",
      "period": 3,
      "domain": "geo",
      "track": "s",
      "pre": [
        "g-cot"
      ],
      "required": []
    },
    {
      "id": "m056e-triangle",
      "period": 3,
      "domain": "geo",
      "track": "s",
      "pre": [
        "g-fig",
        "ge-3"
      ],
      "required": []
    },
    {
      "id": "lab-3",
      "period": 3,
      "domain": "geo",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "prg-1",
      "period": 3,
      "domain": "geo",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "m056e-me-calc",
      "period": 3,
      "domain": "mes",
      "track": "s",
      "pre": [
        "me-1",
        "me-2"
      ],
      "required": []
    },
    {
      "id": "p-mes",
      "period": 3,
      "domain": "mes",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "m056e-clock-digital",
      "period": 3,
      "domain": "temps",
      "track": "s",
      "pre": [
        "fh-h2",
        "fh-h3"
      ],
      "required": []
    },
    {
      "id": "fh-h4",
      "period": 3,
      "domain": "temps",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "he-3",
      "period": 3,
      "domain": "temps",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "fh-lire",
      "period": 3,
      "domain": "fra",
      "track": "s",
      "pre": [
        "m056e-unit-fr"
      ],
      "required": []
    },
    {
      "id": "fh-nd",
      "period": 3,
      "domain": "fra",
      "track": "s",
      "pre": [
        "fh-lire"
      ],
      "required": []
    },
    {
      "id": "fh-col",
      "period": 3,
      "domain": "fra",
      "track": "s",
      "pre": [
        "fh-nd"
      ],
      "required": []
    },
    {
      "id": "fh-cpt",
      "period": 3,
      "domain": "fra",
      "track": "s",
      "pre": [
        "fh-nd"
      ],
      "required": []
    },
    {
      "id": "fr-4",
      "period": 3,
      "domain": "fra",
      "track": "s",
      "pre": [
        "fh-eg"
      ],
      "required": []
    },
    {
      "id": "m056e-fr-fiche",
      "period": 3,
      "domain": "fra",
      "track": "s",
      "pre": [
        "fh-cpt"
      ],
      "required": []
    },
    {
      "id": "fp-2",
      "period": 3,
      "domain": "fra",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "fp-3",
      "period": 3,
      "domain": "fra",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "m056d-data-bar",
      "period": 3,
      "domain": "data",
      "track": "s",
      "pre": [
        "m056d-data-table"
      ],
      "required": [
        "m056d-data-table"
      ]
    },
    {
      "id": "pt-2",
      "period": 3,
      "domain": "data",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "tab-bil",
      "period": 3,
      "domain": "data",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "mo-pb",
      "period": 3,
      "domain": "money",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "mo-cpt",
      "period": 3,
      "domain": "money",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "mo-vir",
      "period": 3,
      "domain": "money",
      "track": "s",
      "pre": [
        "m056e-money-centimes"
      ],
      "required": []
    },
    {
      "id": "mo-add",
      "period": 3,
      "domain": "money",
      "track": "s",
      "pre": [
        "mo-vir"
      ],
      "required": []
    },
    {
      "id": "mo-rend",
      "period": 3,
      "domain": "money",
      "track": "s",
      "pre": [
        "mo-vir"
      ],
      "required": []
    },
    {
      "id": "mo-pr1",
      "period": 3,
      "domain": "money",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "p-arg",
      "period": 3,
      "domain": "money",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "c-div",
      "period": 4,
      "domain": "calc",
      "track": "s",
      "pre": [
        "m-mul"
      ],
      "required": []
    },
    {
      "id": "c-t",
      "period": 4,
      "domain": "calc",
      "track": "s",
      "pre": [
        "m056e-multiplication"
      ],
      "required": []
    },
    {
      "id": "as-7",
      "period": 4,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "as-9",
      "period": 4,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "as-56",
      "period": 4,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "tb-rap",
      "period": 4,
      "domain": "calc",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "pb-et",
      "period": 4,
      "domain": "prob",
      "track": "s",
      "pre": [
        "pb-s1",
        "pb-s4"
      ],
      "required": []
    },
    {
      "id": "m-sg3",
      "period": 4,
      "domain": "prob",
      "track": "s",
      "pre": [
        "m-mul"
      ],
      "required": []
    },
    {
      "id": "p-2et",
      "period": 4,
      "domain": "prob",
      "track": "s",
      "pre": [
        "pb-et"
      ],
      "required": []
    },
    {
      "id": "dv-5",
      "period": 4,
      "domain": "prob",
      "track": "s",
      "pre": [
        "dv-4"
      ],
      "required": []
    },
    {
      "id": "m056e-circle",
      "period": 4,
      "domain": "geo",
      "track": "s",
      "pre": [
        "ge-2"
      ],
      "required": []
    },
    {
      "id": "prg-2",
      "period": 4,
      "domain": "geo",
      "track": "s",
      "pre": [
        "prg-1"
      ],
      "required": []
    },
    {
      "id": "m056e-me-bilan",
      "period": 4,
      "domain": "mes",
      "track": "s",
      "pre": [
        "m056e-me-choose",
        "m056e-me-calc"
      ],
      "required": []
    },
    {
      "id": "he-8",
      "period": 4,
      "domain": "temps",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "m056e-time-units",
      "period": 4,
      "domain": "temps",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "m056e-clock-bilan",
      "period": 4,
      "domain": "temps",
      "track": "s",
      "pre": [
        "m056e-clock-digital",
        "he-8"
      ],
      "required": []
    },
    {
      "id": "fh-cmp",
      "period": 4,
      "domain": "fra",
      "track": "s",
      "pre": [
        "m056e-fr-fiche"
      ],
      "required": []
    },
    {
      "id": "fr-3",
      "period": 4,
      "domain": "fra",
      "track": "s",
      "pre": [
        "fh-cpt"
      ],
      "required": []
    },
    {
      "id": "fr-6",
      "period": 4,
      "domain": "fra",
      "track": "s",
      "pre": [
        "m056e-unit-fr"
      ],
      "required": []
    },
    {
      "id": "fp-4",
      "period": 4,
      "domain": "fra",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "fp-5",
      "period": 4,
      "domain": "fra",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "m056d-fr-add",
      "period": 4,
      "domain": "fra",
      "track": "s",
      "pre": [
        "fh-cpt",
        "fr-4"
      ],
      "required": [
        "fh-cpt",
        "fr-4"
      ]
    },
    {
      "id": "pt-3",
      "period": 4,
      "domain": "data",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "m056e-mult-facts",
      "period": 5,
      "domain": "calc",
      "track": "s",
      "pre": [
        "n-dou",
        "n-moi",
        "m056e-multiplication"
      ],
      "required": []
    },
    {
      "id": "cm-bil",
      "period": 5,
      "domain": "calc",
      "track": "s",
      "pre": [
        "cm-add",
        "cm-sou"
      ],
      "required": []
    },
    {
      "id": "dv-6",
      "period": 5,
      "domain": "prob",
      "track": "s",
      "pre": [
        "dv-5"
      ],
      "required": []
    },
    {
      "id": "p-dif",
      "period": 5,
      "domain": "prob",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "pb-bil",
      "period": 5,
      "domain": "prob",
      "track": "s",
      "pre": [
        "pb-et"
      ],
      "required": []
    },
    {
      "id": "g-fsa",
      "period": 5,
      "domain": "geo",
      "track": "s",
      "pre": [
        "g-sol"
      ],
      "required": []
    },
    {
      "id": "g-dev",
      "period": 5,
      "domain": "geo",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "lab-bil",
      "period": 5,
      "domain": "geo",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "ge-fin",
      "period": 5,
      "domain": "geo",
      "track": "s",
      "pre": [
        "ge-2",
        "ge-3"
      ],
      "required": []
    },
    {
      "id": "m056e-me-picnic",
      "period": 5,
      "domain": "mes",
      "track": "s",
      "pre": [
        "m056e-me-calc"
      ],
      "required": []
    },
    {
      "id": "m056e-hour-final",
      "period": 5,
      "domain": "temps",
      "track": "s",
      "pre": [
        "he-8",
        "m056e-time-units"
      ],
      "required": []
    },
    {
      "id": "m056d-fr-sub",
      "period": 5,
      "domain": "fra",
      "track": "s",
      "pre": [
        "m056d-fr-add"
      ],
      "required": [
        "m056d-fr-add"
      ]
    },
    {
      "id": "m056d-fr-complement",
      "period": 5,
      "domain": "fra",
      "track": "s",
      "pre": [
        "m056d-fr-add"
      ],
      "required": [
        "m056d-fr-add"
      ]
    },
    {
      "id": "fh-fiche2",
      "period": 5,
      "domain": "fra",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "m056e-fr-bilan",
      "period": 5,
      "domain": "fra",
      "track": "s",
      "pre": [
        "m056d-fr-complement",
        "m056d-fr-sub"
      ],
      "required": [
        "m056d-fr-complement",
        "m056d-fr-sub"
      ]
    },
    {
      "id": "m056e-fr-final",
      "period": 5,
      "domain": "fra",
      "track": "s",
      "pre": [
        "m056e-fr-bilan"
      ],
      "required": [
        "m056e-fr-bilan"
      ]
    },
    {
      "id": "fp-6",
      "period": 5,
      "domain": "fra",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "pt-bil",
      "period": 5,
      "domain": "data",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "m056e-data-review",
      "period": 5,
      "domain": "data",
      "track": "s",
      "pre": [
        "m056d-data-bar"
      ],
      "required": []
    },
    {
      "id": "mo-pr2",
      "period": 5,
      "domain": "money",
      "track": "s",
      "pre": [],
      "required": []
    },
    {
      "id": "cm-ech",
      "period": 1,
      "domain": "calc",
      "track": "a",
      "pre": [
        "cm-diz"
      ],
      "reason": "Atelier de calcul spécialisé facultatif ; le calcul requis est présent en scolaire.",
      "required": [
        "cm-diz"
      ]
    },
    {
      "id": "pav-1",
      "period": 1,
      "domain": "geo",
      "track": "a",
      "pre": [
        "g-qua"
      ],
      "reason": "Pavages et comptage de surfaces complémentaires.",
      "required": [
        "g-qua"
      ]
    },
    {
      "id": "n-mil",
      "period": 2,
      "domain": "nb",
      "track": "a",
      "pre": [
        "m056e-mille"
      ],
      "reason": "Nombres supérieurs à 1 000, au-delà du champ CE1.",
      "required": [
        "m056e-mille"
      ]
    },
    {
      "id": "m-add",
      "period": 2,
      "domain": "calc",
      "track": "a",
      "pre": [
        "m056e-add-sens"
      ],
      "reason": "Mélange le sens de l’addition et les milliers.",
      "required": [
        "m056e-add-sens"
      ]
    },
    {
      "id": "m-addl",
      "period": 2,
      "domain": "calc",
      "track": "a",
      "pre": [
        "m056e-add-line"
      ],
      "reason": "Opérations en ligne dépassant 1 000.",
      "required": [
        "m056e-add-line"
      ]
    },
    {
      "id": "m-addp",
      "period": 2,
      "domain": "calc",
      "track": "a",
      "pre": [
        "m056e-add-posed"
      ],
      "reason": "Additions posées à quatre chiffres.",
      "required": [
        "m056e-add-posed"
      ]
    },
    {
      "id": "m-sg1",
      "period": 2,
      "domain": "prob",
      "track": "a",
      "pre": [
        "m056e-barres"
      ],
      "reason": "Schémas en barres incluant des nombres au-delà de 1 000.",
      "required": [
        "m056e-barres"
      ]
    },
    {
      "id": "me-3",
      "period": 2,
      "domain": "mes",
      "track": "a",
      "pre": [
        "me-1"
      ],
      "reason": "Contenances et litres (contenances formelles CE2).",
      "required": [
        "me-1"
      ]
    },
    {
      "id": "me-4",
      "period": 2,
      "domain": "mes",
      "track": "a",
      "pre": [
        "m056e-me-choose"
      ],
      "reason": "Mesures mêlant longueur, masse et contenance.",
      "required": [
        "m056e-me-choose"
      ]
    },
    {
      "id": "me-8",
      "period": 2,
      "domain": "mes",
      "track": "a",
      "pre": [
        "me-1"
      ],
      "reason": "Décimètre : approfondissement non exigé au CE1.",
      "required": [
        "me-1"
      ]
    },
    {
      "id": "lg-rap",
      "period": 2,
      "domain": "mes",
      "track": "a",
      "pre": [
        "me-1"
      ],
      "reason": "Tableau étendu des unités, dont mm et dm.",
      "required": [
        "me-1"
      ]
    },
    {
      "id": "he-1",
      "period": 2,
      "domain": "temps",
      "track": "a",
      "pre": [
        "m056e-clock-intro"
      ],
      "reason": "Comprend des minutes intermédiaires hors heures entières/demies/quarts.",
      "required": [
        "m056e-clock-intro"
      ]
    },
    {
      "id": "fh-h0",
      "period": 2,
      "domain": "temps",
      "track": "a",
      "pre": [
        "m056e-clock-intro"
      ],
      "reason": "Minutes intermédiaires (cinq en cinq) au-delà des repères demandés.",
      "required": [
        "m056e-clock-intro"
      ]
    },
    {
      "id": "fh-h1",
      "period": 2,
      "domain": "temps",
      "track": "a",
      "pre": [
        "m056e-clock-intro"
      ],
      "reason": "Tour d’horloge et repères intermédiaires non exigés.",
      "required": [
        "m056e-clock-intro"
      ]
    },
    {
      "id": "he-4",
      "period": 2,
      "domain": "temps",
      "track": "a",
      "pre": [
        "he-5"
      ],
      "reason": "Calendrier : complément transversal de Questionner le monde.",
      "required": [
        "he-5"
      ]
    },
    {
      "id": "pav-2",
      "period": 2,
      "domain": "geo",
      "track": "a",
      "pre": [
        "g-qua"
      ],
      "reason": "Motifs et pavages complémentaires.",
      "required": [
        "g-qua"
      ]
    },
    {
      "id": "m-soul",
      "period": 3,
      "domain": "calc",
      "track": "a",
      "pre": [
        "m056e-sub-line"
      ],
      "reason": "Soustractions en ligne avec nombres au-delà de 1 000.",
      "required": [
        "m056e-sub-line"
      ]
    },
    {
      "id": "m-soup",
      "period": 3,
      "domain": "calc",
      "track": "a",
      "pre": [
        "m056e-sub-posed"
      ],
      "reason": "Soustractions posées sur milliers.",
      "required": [
        "m056e-sub-posed"
      ]
    },
    {
      "id": "m-mult",
      "period": 3,
      "domain": "calc",
      "track": "a",
      "pre": [
        "m056e-multiplication"
      ],
      "reason": "Tables et produits supérieurs à 1 000.",
      "required": [
        "m056e-multiplication"
      ]
    },
    {
      "id": "me-6",
      "period": 3,
      "domain": "mes",
      "track": "a",
      "pre": [
        "m056e-me-calc"
      ],
      "reason": "Calculs d’unités incluant des litres.",
      "required": [
        "m056e-me-calc"
      ]
    },
    {
      "id": "he-6",
      "period": 3,
      "domain": "temps",
      "track": "a",
      "pre": [
        "m056e-clock-digital"
      ],
      "reason": "Heure numérique, avec minutes intermédiaires.",
      "required": [
        "m056e-clock-digital"
      ]
    },
    {
      "id": "he-7",
      "period": 3,
      "domain": "temps",
      "track": "a",
      "pre": [
        "he-2"
      ],
      "reason": "Secondes, jours et semaines : complément transversal.",
      "required": [
        "he-2"
      ]
    },
    {
      "id": "fh-sert",
      "period": 3,
      "domain": "fra",
      "track": "a",
      "pre": [
        "m056e-unit-fr"
      ],
      "reason": "Réinvestissement combinant fractions non unitaires et temps.",
      "required": [
        "m056e-unit-fr"
      ]
    },
    {
      "id": "fh-fiche",
      "period": 3,
      "domain": "fra",
      "track": "a",
      "pre": [
        "m056e-fr-fiche"
      ],
      "reason": "Dénominateurs 7 et 11 hors liste CE1.",
      "required": [
        "m056e-fr-fiche"
      ]
    },
    {
      "id": "gr-1",
      "period": 3,
      "domain": "data",
      "track": "a",
      "pre": [
        "m056d-data-table"
      ],
      "reason": "Pictogrammes : échelles multiples (complément).",
      "required": [
        "m056d-data-table"
      ]
    },
    {
      "id": "gr-2",
      "period": 3,
      "domain": "data",
      "track": "a",
      "pre": [
        "m056d-data-bar"
      ],
      "reason": "Diagrammes existants gradués de deux en deux ; l’échelle unitaire est travaillée en scolaire.",
      "required": [
        "m056d-data-bar"
      ]
    },
    {
      "id": "g-sym",
      "period": 3,
      "domain": "geo",
      "track": "a",
      "pre": [
        "g-fig"
      ],
      "reason": "Symétrie axiale comme approfondissement.",
      "required": [
        "g-fig"
      ]
    },
    {
      "id": "g-spt",
      "period": 3,
      "domain": "geo",
      "track": "a",
      "pre": [
        "ge-1"
      ],
      "reason": "Symétrique d’un point comme approfondissement.",
      "required": [
        "ge-1"
      ]
    },
    {
      "id": "g-cer",
      "period": 4,
      "domain": "geo",
      "track": "a",
      "pre": [
        "m056e-circle"
      ],
      "reason": "Centre et compas, avec calcul de rayon/diamètre non exigé.",
      "required": [
        "m056e-circle"
      ]
    },
    {
      "id": "g-per",
      "period": 4,
      "domain": "geo",
      "track": "a",
      "pre": [
        "ge-2"
      ],
      "reason": "Mesure du périmètre sur quadrillage : bonus.",
      "required": [
        "ge-2"
      ]
    },
    {
      "id": "g-air",
      "period": 4,
      "domain": "geo",
      "track": "a",
      "pre": [
        "ge-1"
      ],
      "reason": "Aire et comptage des carreaux : bonus.",
      "required": [
        "ge-1"
      ]
    },
    {
      "id": "pav-3",
      "period": 4,
      "domain": "geo",
      "track": "a",
      "pre": [
        "m-mul"
      ],
      "reason": "Problèmes de dalles et pavages complémentaires.",
      "required": [
        "m-mul"
      ]
    },
    {
      "id": "pav-bil",
      "period": 4,
      "domain": "geo",
      "track": "a",
      "pre": [
        "m-mul",
        "ge-1"
      ],
      "reason": "Bilan facultatif de pavages.",
      "required": [
        "m-mul",
        "ge-1"
      ]
    },
    {
      "id": "he-9",
      "period": 4,
      "domain": "temps",
      "track": "a",
      "pre": [
        "m056e-clock-digital",
        "fh-h3"
      ],
      "reason": "Lecture à cinq minutes près, au-delà des repères CE1.",
      "required": [
        "m056e-clock-digital",
        "fh-h3"
      ]
    },
    {
      "id": "he-bil",
      "period": 4,
      "domain": "temps",
      "track": "a",
      "pre": [
        "m056e-clock-bilan"
      ],
      "reason": "Bilan incluant des minutes intermédiaires.",
      "required": [
        "m056e-clock-bilan"
      ]
    },
    {
      "id": "me-bil",
      "period": 4,
      "domain": "mes",
      "track": "a",
      "pre": [
        "m056e-me-bilan"
      ],
      "reason": "Bilan incluant la contenance.",
      "required": [
        "m056e-me-bilan"
      ]
    },
    {
      "id": "me-ce2",
      "period": 4,
      "domain": "mes",
      "track": "a",
      "pre": [
        "me-1",
        "me-2"
      ],
      "reason": "Introduction au millilitre (CE2).",
      "required": [
        "me-1",
        "me-2"
      ]
    },
    {
      "id": "p-tmp",
      "period": 4,
      "domain": "prob",
      "track": "a",
      "pre": [
        "m056e-time-units"
      ],
      "reason": "Problèmes associant heures, jours et semaines.",
      "required": [
        "m056e-time-units"
      ]
    },
    {
      "id": "fr-5",
      "period": 4,
      "domain": "fra",
      "track": "a",
      "pre": [
        "fr-4",
        "fh-cpt"
      ],
      "reason": "Fraction sur une demi-droite, notion d’unité travaillée au CE2.",
      "required": [
        "fr-4",
        "fh-cpt"
      ]
    },
    {
      "id": "p-cor",
      "period": 5,
      "domain": "prob",
      "track": "a",
      "pre": [
        "p-2et"
      ],
      "reason": "Modélisations et enchaînements plus complexes que les exercices courants.",
      "required": [
        "p-2et"
      ]
    },
    {
      "id": "me-7",
      "period": 5,
      "domain": "mes",
      "track": "a",
      "pre": [
        "m056e-me-picnic"
      ],
      "reason": "Problèmes mêlant litres, centilitres et millilitres.",
      "required": [
        "m056e-me-picnic"
      ]
    },
    {
      "id": "fh-h5",
      "period": 5,
      "domain": "temps",
      "track": "a",
      "pre": [
        "m056e-hour-final"
      ],
      "reason": "Bilan fraction/heure avec lecture à cinq minutes près.",
      "required": [
        "m056e-hour-final"
      ]
    },
    {
      "id": "he-fin",
      "period": 5,
      "domain": "temps",
      "track": "a",
      "pre": [
        "m056e-hour-final"
      ],
      "reason": "Calendrier et activités mixtes : complément.",
      "required": [
        "m056e-hour-final"
      ]
    },
    {
      "id": "fr-bil",
      "period": 5,
      "domain": "fra",
      "track": "a",
      "pre": [
        "m056e-fr-bilan"
      ],
      "reason": "Bilan incluant la demi-droite fractionnaire.",
      "required": [
        "m056e-fr-bilan"
      ]
    },
    {
      "id": "fr-fin",
      "period": 5,
      "domain": "fra",
      "track": "a",
      "pre": [
        "m056e-fr-final"
      ],
      "reason": "Mission avec placement sur une droite fractionnaire.",
      "required": [
        "m056e-fr-final"
      ]
    }
  ]
};
})(typeof window!=='undefined'?window:globalThis);
