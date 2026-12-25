(window.NIVEAUX ??= []).push({
 "id": "5e",
 "n": "5ème",
 "mat": [
  {
   "n": "Maths",
   "ch": [
    {
     "id": "5e-m1",
     "t": "1. Priorités de calcul",
     "cours": "<p>Une expression se calcule dans un ordre précis.</p><ol><li>Les calculs entre parenthèses, en commençant par les plus intérieures.</li><li>Les multiplications et les divisions, de gauche à droite.</li><li>Les additions et les soustractions, de gauche à droite.</li></ol><ul><li><strong>Vocabulaire :</strong> le dernier calcul effectué donne le nom de l'expression. 3 + 4 × 5 est une somme. (3 + 4) × 5 est un produit.</li><li><strong>Carré et cube :</strong> 7² = 7 × 7 = 49 et 2³ = 2 × 2 × 2 = 8. Le carré et le cube se calculent avant la multiplication.</li><li><strong>Trait de fraction :</strong> il joue le rôle de parenthèses. <span class=\"fr\"><span class=\"n\">12 + 8</span><span class=\"d\">5</span></span> = (12 + 8) ÷ 5 = 4.</li></ul><div class=\"defile\"><table><thead><tr><th>Nombre</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th></tr></thead><tbody><tr><td>Carré</td><td>1</td><td>4</td><td>9</td><td>16</td><td>25</td><td>36</td><td>49</td><td>64</td><td>81</td><td>100</td><td>121</td><td>144</td></tr></tbody></table></div><p class=\"exemple\"><strong>Exemple.</strong> 20 − 2 × (3 + 4) = 20 − 2 × 7 = 20 − 14 = 6.</p><p class=\"piege\"><strong>Piège :</strong> 10 − 4 + 3 = 9. Le calcul va de gauche à droite, l'addition n'est pas prioritaire sur la soustraction.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Calculer 8 + 5 × 4.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 28
        }
       ],
       "c": "8 + 20 = 28."
      },
      {
       "q": "<p>Calculer (8 + 5) × 4.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 52
        }
       ],
       "c": "13 × 4 = 52."
      },
      {
       "q": "<p>Calculer 30 − 12 ÷ 3 + 2.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 28
        }
       ],
       "c": "30 − 4 + 2 = 28."
      },
      {
       "q": "<p>Calculer 3 × [15 − (4 + 6)].</p>",
       "r": [
        {
         "t": "nombre",
         "v": 15
        }
       ],
       "c": "3 × [15 − 10] = 3 × 5 = 15."
      },
      {
       "q": "<p>Calculer <span class=\"fr\"><span class=\"n\">18 + 6</span><span class=\"d\">4 × 2</span></span>.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 3
        }
       ],
       "c": "24 ÷ 8 = 3."
      },
      {
       "q": "<p>Calculer 5² − 2³ puis 3 × 4².</p>",
       "r": [
        {
         "l": "5² − 2³",
         "t": "nombre",
         "v": 17
        },
        {
         "l": "3 × 4²",
         "t": "nombre",
         "v": 48
        }
       ],
       "c": "25 − 8 = 17. Puis 3 × 16 = 48."
      },
      {
       "q": "<p>L'expression 7 × 9 − 4 est-elle une somme, une différence ou un produit ? La calculer.</p>",
       "r": [
        {
         "l": "Nature",
         "t": "choix",
         "c": [
          "une somme",
          "une différence",
          "un produit"
         ],
         "v": 1
        },
        {
         "l": "Résultat",
         "t": "nombre",
         "v": 59
        }
       ],
       "c": "Le dernier calcul est la soustraction, donc c'est une différence. 63 − 4 = 59."
      },
      {
       "q": "<p>Une place coûte 9 € et une boisson 3 €. Écrire en une seule expression le prix pour 4 personnes prenant chacune une place et une boisson, puis calculer.</p>",
       "r": [
        {
         "l": "Expression",
         "t": "libre"
        },
        {
         "l": "Prix",
         "t": "nombre",
         "v": 48,
         "u": "€"
        }
       ],
       "c": "4 × (9 + 3) = 4 × 12 = 48 €. L'expression 4 × 9 + 4 × 3 convient aussi."
      }
     ]
    },
    {
     "id": "5e-m2",
     "t": "2. Multiples, diviseurs et nombres premiers",
     "cours": "<ul><li><strong>Multiple et diviseur :</strong> 42 = 6 × 7. Donc 42 est un multiple de 6 et de 7, et 6 et 7 sont des diviseurs de 42.</li><li><strong>Trouver tous les diviseurs :</strong> on cherche les produits égaux au nombre, dans l'ordre. Pour 18 : 1 × 18, 2 × 9, 3 × 6. Les diviseurs sont 1, 2, 3, 6, 9 et 18.</li><li><strong>Critères :</strong> par 2 (dernier chiffre pair), par 5 (dernier chiffre 0 ou 5), par 10 (dernier chiffre 0), par 3 (somme des chiffres multiple de 3), par 9 (somme des chiffres multiple de 9).</li><li><strong>Nombre premier :</strong> nombre qui a exactement deux diviseurs, 1 et lui-même.</li><li><strong>Premiers jusqu'à 30 :</strong> 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.</li><li><strong>Décomposer :</strong> on écrit un nombre comme produit de nombres premiers. Exemple : 60 = 2 × 2 × 3 × 5.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> 84 = 2 × 42 = 2 × 2 × 21 = 2 × 2 × 3 × 7.</p><p class=\"piege\"><strong>Piège :</strong> 1 n'est pas premier, car il n'a qu'un seul diviseur. 2 est le seul nombre premier pair.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Donner tous les diviseurs de 24.</p>",
       "r": [
        {
         "t": "liste",
         "v": [
          1,
          2,
          3,
          4,
          6,
          8,
          12,
          24
         ]
        }
       ],
       "c": "1, 2, 3, 4, 6, 8, 12 et 24."
      },
      {
       "q": "<p>Donner les cinq premiers multiples de 13 différents de 0.</p>",
       "r": [
        {
         "t": "liste",
         "v": [
          13,
          26,
          39,
          52,
          65
         ]
        }
       ],
       "c": "13, 26, 39, 52 et 65."
      },
      {
       "q": "<p>Parmi 135, 207, 412 et 540, lesquels sont divisibles par 9 ?</p>",
       "r": [
        {
         "t": "liste",
         "v": [
          135,
          207,
          540
         ]
        }
       ],
       "c": "Sommes des chiffres : 9, 9, 7 et 9. Donc 135, 207 et 540."
      },
      {
       "q": "<p>27 est-il premier ? Justifier.</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 1
        },
        {
         "l": "Justification",
         "t": "libre"
        }
       ],
       "c": "Non. 27 = 3 × 9, donc 3 et 9 sont aussi des diviseurs."
      },
      {
       "q": "<p>Décomposer 90 en produit de nombres premiers.</p>",
       "r": [
        {
         "l": "Les facteurs premiers de 90",
         "t": "liste",
         "v": [
          2,
          3,
          3,
          5
         ]
        }
       ],
       "c": "90 = 2 × 3 × 3 × 5."
      },
      {
       "q": "<p>Trouver le chiffre manquant pour que 47□ soit divisible par 3. Donner toutes les possibilités.</p>",
       "r": [
        {
         "t": "liste",
         "v": [
          1,
          4,
          7
         ]
        }
       ],
       "c": "4 + 7 = 11. Il faut atteindre 12, 15 ou 18. Le chiffre est 1, 4 ou 7."
      },
      {
       "q": "<p>Simplifier <span class=\"fr\"><span class=\"n\">84</span><span class=\"d\">60</span></span> en utilisant les décompositions.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 1.4,
         "irr": 1
        }
       ],
       "c": "84 = 2 × 2 × 3 × 7 et 60 = 2 × 2 × 3 × 5. Il reste <span class=\"fr\"><span class=\"n\">7</span><span class=\"d\">5</span></span>."
      },
      {
       "q": "<p>Répartir 36 vis et 48 chevilles en lots identiques, sans reste. Quel est le plus grand nombre de lots possible ? Donner le contenu d'un lot.</p>",
       "r": [
        {
         "l": "Nombre de lots",
         "t": "nombre",
         "v": 12
        },
        {
         "l": "Vis par lot",
         "t": "nombre",
         "v": 3
        },
        {
         "l": "Chevilles par lot",
         "t": "nombre",
         "v": 4
        }
       ],
       "c": "12 est le plus grand diviseur commun. 12 lots de 3 vis et 4 chevilles."
      }
     ]
    },
    {
     "id": "5e-m3",
     "t": "3. Nombres relatifs : repérer et comparer",
     "cours": "<p>Un nombre relatif a un signe et une distance à zéro. Les nombres positifs portent le signe + (souvent omis), les négatifs le signe −.</p><div class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 500 70\" width=\"500\" height=\"70\" role=\"img\" aria-label=\"Droite graduée avec deux nombres opposés\"><g font-family=\"Inter\" font-size=\"12\" fill=\"#1d2733\"><line x1=\"20\" y1=\"40\" x2=\"471.0\" y2=\"40.0\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><polygon points=\"480,40 471.0,44.5 471.0,35.5\" fill=\"#1d2733\" stroke=\"#1d2733\" stroke-width=\"0.5\"/><line x1=\"45\" y1=\"35\" x2=\"45\" y2=\"45\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"45\" y=\"62\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">−5</text><line x1=\"85\" y1=\"35\" x2=\"85\" y2=\"45\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"85\" y=\"62\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">−4</text><line x1=\"125\" y1=\"35\" x2=\"125\" y2=\"45\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"125\" y=\"62\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"12\" font-weight=\"600\">−3</text><line x1=\"165\" y1=\"35\" x2=\"165\" y2=\"45\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"165\" y=\"62\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">−2</text><line x1=\"205\" y1=\"35\" x2=\"205\" y2=\"45\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"205\" y=\"62\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">−1</text><line x1=\"245\" y1=\"35\" x2=\"245\" y2=\"45\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"245\" y=\"62\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">0</text><line x1=\"285\" y1=\"35\" x2=\"285\" y2=\"45\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"285\" y=\"62\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">1</text><line x1=\"325\" y1=\"35\" x2=\"325\" y2=\"45\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"325\" y=\"62\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">2</text><line x1=\"365\" y1=\"35\" x2=\"365\" y2=\"45\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"365\" y=\"62\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"12\" font-weight=\"600\">3</text><line x1=\"405\" y1=\"35\" x2=\"405\" y2=\"45\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"405\" y=\"62\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">4</text><line x1=\"445\" y1=\"35\" x2=\"445\" y2=\"45\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"445\" y=\"62\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">5</text><circle cx=\"125\" cy=\"40\" r=\"4\" fill=\"#1f5fbf\"/><circle cx=\"365\" cy=\"40\" r=\"4\" fill=\"#1f5fbf\"/><path d=\"M125 28V20H243V28\" fill=\"none\" stroke=\"#66717f\" stroke-width=\"1.4\"/><path d=\"M247 28V20H365V28\" fill=\"none\" stroke=\"#66717f\" stroke-width=\"1.4\"/><text x=\"185\" y=\"14\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"10.5\">distance 3</text><text x=\"305\" y=\"14\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"10.5\">distance 3</text></g></svg><p class=\"leg\">Droite graduée</p></div><ul><li><strong>Opposés :</strong> −3 et 3 ont la même distance à zéro et des signes contraires.</li><li><strong>Comparer :</strong> le plus petit est le plus à gauche sur la droite. Entre deux négatifs, le plus petit est le plus éloigné de zéro. Donc −5 &lt; −3.</li><li><strong>Repère du plan :</strong> un point est repéré par deux nombres, l'abscisse (lue horizontalement) puis l'ordonnée (lue verticalement).</li></ul><div class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 180\" width=\"260\" height=\"180\" role=\"img\" aria-label=\"Repère avec quatre points A, B, C et D\"><g font-family=\"Inter\" font-size=\"12\" fill=\"#1d2733\"><line x1=\"34\" y1=\"18\" x2=\"34\" y2=\"162\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"58\" y1=\"18\" x2=\"58\" y2=\"162\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"82\" y1=\"18\" x2=\"82\" y2=\"162\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"106\" y1=\"18\" x2=\"106\" y2=\"162\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"130\" y1=\"18\" x2=\"130\" y2=\"162\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"154\" y1=\"18\" x2=\"154\" y2=\"162\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"178\" y1=\"18\" x2=\"178\" y2=\"162\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"202\" y1=\"18\" x2=\"202\" y2=\"162\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"226\" y1=\"18\" x2=\"226\" y2=\"162\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"34\" y1=\"162\" x2=\"226\" y2=\"162\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"34\" y1=\"138\" x2=\"226\" y2=\"138\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"34\" y1=\"114\" x2=\"226\" y2=\"114\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"34\" y1=\"90\" x2=\"226\" y2=\"90\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"34\" y1=\"66\" x2=\"226\" y2=\"66\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"34\" y1=\"42\" x2=\"226\" y2=\"42\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"34\" y1=\"18\" x2=\"226\" y2=\"18\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"34\" y1=\"90\" x2=\"229.0\" y2=\"90.0\" stroke=\"#1d2733\" stroke-width=\"1.2\"/><polygon points=\"238,90 229.0,94.5 229.0,85.5\" fill=\"#1d2733\" stroke=\"#1d2733\" stroke-width=\"0.5\"/><line x1=\"130\" y1=\"162\" x2=\"130.0\" y2=\"15.0\" stroke=\"#1d2733\" stroke-width=\"1.2\"/><polygon points=\"130,6 134.5,15.0 125.5,15.0\" fill=\"#1d2733\" stroke=\"#1d2733\" stroke-width=\"0.5\"/><text x=\"34\" y=\"103\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"9.5\">−4</text><text x=\"58\" y=\"103\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"9.5\">−3</text><text x=\"82\" y=\"103\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"9.5\">−2</text><text x=\"106\" y=\"103\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"9.5\">−1</text><text x=\"154\" y=\"103\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"9.5\">1</text><text x=\"178\" y=\"103\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"9.5\">2</text><text x=\"202\" y=\"103\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"9.5\">3</text><text x=\"226\" y=\"103\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"9.5\">4</text><text x=\"124\" y=\"165.5\" text-anchor=\"end\" fill=\"#66717f\" font-size=\"9.5\">−3</text><text x=\"124\" y=\"141.5\" text-anchor=\"end\" fill=\"#66717f\" font-size=\"9.5\">−2</text><text x=\"124\" y=\"117.5\" text-anchor=\"end\" fill=\"#66717f\" font-size=\"9.5\">−1</text><text x=\"124\" y=\"69.5\" text-anchor=\"end\" fill=\"#66717f\" font-size=\"9.5\">1</text><text x=\"124\" y=\"45.5\" text-anchor=\"end\" fill=\"#66717f\" font-size=\"9.5\">2</text><text x=\"124\" y=\"21.5\" text-anchor=\"end\" fill=\"#66717f\" font-size=\"9.5\">3</text><circle cx=\"202\" cy=\"42\" r=\"3.4\" fill=\"#1f5fbf\"/><text x=\"212\" y=\"37\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"12\" font-weight=\"600\">A</text><circle cx=\"82\" cy=\"66\" r=\"3.4\" fill=\"#1f5fbf\"/><text x=\"72\" y=\"61\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"12\" font-weight=\"600\">B</text><circle cx=\"58\" cy=\"138\" r=\"3.4\" fill=\"#1f5fbf\"/><text x=\"48\" y=\"151\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"12\" font-weight=\"600\">C</text><circle cx=\"178\" cy=\"114\" r=\"3.4\" fill=\"#1f5fbf\"/><text x=\"188\" y=\"127\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"12\" font-weight=\"600\">D</text></g></svg><p class=\"leg\">Repère</p></div><p class=\"exemple\"><strong>Exemple.</strong> Sur la figure, A a pour coordonnées (3, 2) : 3 vers la droite, puis 2 vers le haut.</p><p class=\"piege\"><strong>Piège :</strong> l'abscisse se donne toujours avant l'ordonnée. Le point (2, −1) n'est pas le point (−1, 2).</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Donner l'opposé de 7, de −4,5 et de 0.</p>",
       "r": [
        {
         "l": "Opposé de 7",
         "t": "nombre",
         "v": -7
        },
        {
         "l": "Opposé de −4,5",
         "t": "nombre",
         "v": 4.5
        },
        {
         "l": "Opposé de 0",
         "t": "nombre",
         "v": 0
        }
       ],
       "c": "−7, puis 4,5, puis 0."
      },
      {
       "q": "<p>Compléter avec &lt; ou &gt; : −8 et −2, puis −1 et 0, puis 3 et −10.</p>",
       "r": [
        {
         "l": "−8 … −2",
         "t": "choix",
         "c": [
          "&lt;",
          "&gt;"
         ],
         "v": 0
        },
        {
         "l": "−1 … 0",
         "t": "choix",
         "c": [
          "&lt;",
          "&gt;"
         ],
         "v": 0
        },
        {
         "l": "3 … −10",
         "t": "choix",
         "c": [
          "&lt;",
          "&gt;"
         ],
         "v": 1
        }
       ],
       "c": "−8 &lt; −2, puis −1 &lt; 0, puis 3 &gt; −10."
      },
      {
       "q": "<p>Ranger dans l'ordre croissant : 2, −3, −3,5, 0 et −1.</p>",
       "r": [
        {
         "t": "liste",
         "v": [
          -3.5,
          -3,
          -1,
          0,
          2
         ],
         "ordre": 1
        }
       ],
       "c": "−3,5 &lt; −3 &lt; −1 &lt; 0 &lt; 2."
      },
      {
       "q": "<p>Lire sur la figure du cours les coordonnées de B, C et D.</p>",
       "r": [
        {
         "l": "Abscisse de B",
         "t": "nombre",
         "v": -2
        },
        {
         "l": "Ordonnée de B",
         "t": "nombre",
         "v": 1
        },
        {
         "l": "Abscisse de C",
         "t": "nombre",
         "v": -3
        },
        {
         "l": "Ordonnée de C",
         "t": "nombre",
         "v": -2
        },
        {
         "l": "Abscisse de D",
         "t": "nombre",
         "v": 2
        },
        {
         "l": "Ordonnée de D",
         "t": "nombre",
         "v": -1
        }
       ],
       "c": "B (−2, 1), C (−3, −2) et D (2, −1)."
      },
      {
       "q": "<p>Tracer un repère. Placer E (−1, 3), F (4, 0) et G (0, −2).</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "E : 1 à gauche, 3 en haut. F est sur l'axe horizontal, à 4 à droite. G est sur l'axe vertical, à 2 en bas.",
       "d": 1
      },
      {
       "q": "<p>La température est de −6 °C à Lyon et de −11 °C à Grenoble. Où fait-il le plus froid ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "à Lyon",
          "à Grenoble"
         ],
         "v": 1
        }
       ],
       "c": "À Grenoble, car −11 &lt; −6."
      },
      {
       "q": "<p>Citer tous les entiers relatifs compris strictement entre −4 et 2.</p>",
       "r": [
        {
         "t": "liste",
         "v": [
          -3,
          -2,
          -1,
          0,
          1
         ]
        }
       ],
       "c": "−3, −2, −1, 0 et 1."
      },
      {
       "q": "<p>Quelle distance sépare −3 et 5 sur une droite graduée ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 8
        }
       ],
       "c": "3 unités jusqu'à 0, puis 5 unités. La distance est 8."
      }
     ]
    },
    {
     "id": "5e-m4",
     "t": "4. Additionner et soustraire des relatifs",
     "cours": "<ul><li><strong>Même signe :</strong> on additionne les distances à zéro et on garde le signe. (−3) + (−5) = −8.</li><li><strong>Signes contraires :</strong> on soustrait les distances à zéro et on prend le signe de la plus grande. (−7) + 4 = −3.</li><li><strong>Soustraire :</strong> soustraire un nombre revient à ajouter son opposé. 5 − (−2) = 5 + 2 = 7.</li><li><strong>Écriture simplifiée :</strong> (−4) + (+6) + (−3) s'écrit −4 + 6 − 3.</li><li><strong>Longue somme :</strong> on regroupe les positifs d'un côté, les négatifs de l'autre.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> −4 + 9 − 6 + 2 = (9 + 2) − (4 + 6) = 11 − 10 = 1.</p><p class=\"piege\"><strong>Piège :</strong> deux signes − qui se suivent donnent une addition. −3 − (−8) = −3 + 8 = 5.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Calculer (−6) + (−9).</p>",
       "r": [
        {
         "t": "nombre",
         "v": -15
        }
       ],
       "c": "−15."
      },
      {
       "q": "<p>Calculer (−12) + 5 puis 14 + (−8).</p>",
       "r": [
        {
         "l": "(−12) + 5",
         "t": "nombre",
         "v": -7
        },
        {
         "l": "14 + (−8)",
         "t": "nombre",
         "v": 6
        }
       ],
       "c": "−7, puis 6."
      },
      {
       "q": "<p>Calculer 3 − 10 puis −4 − 7.</p>",
       "r": [
        {
         "l": "3 − 10",
         "t": "nombre",
         "v": -7
        },
        {
         "l": "−4 − 7",
         "t": "nombre",
         "v": -11
        }
       ],
       "c": "−7, puis −11."
      },
      {
       "q": "<p>Calculer −5 − (−9).</p>",
       "r": [
        {
         "t": "nombre",
         "v": 4
        }
       ],
       "c": "−5 + 9 = 4."
      },
      {
       "q": "<p>Calculer −2,5 + 1,8.</p>",
       "r": [
        {
         "t": "nombre",
         "v": -0.7
        }
       ],
       "c": "−0,7."
      },
      {
       "q": "<p>Calculer −7 + 12 − 5 + 3 − 9.</p>",
       "r": [
        {
         "t": "nombre",
         "v": -6
        }
       ],
       "c": "(12 + 3) − (7 + 5 + 9) = 15 − 21 = −6."
      },
      {
       "q": "<p>Calculer 8 − (3 − 11) + (−6).</p>",
       "r": [
        {
         "t": "nombre",
         "v": 10
        }
       ],
       "c": "8 − (−8) − 6 = 8 + 8 − 6 = 10."
      },
      {
       "q": "<p>Un compte affiche −45 €. Un versement de 120 € arrive, puis un achat de 90 €. Quel est le nouveau solde ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": -15,
         "u": "€"
        }
       ],
       "c": "−45 + 120 − 90 = −15. Le solde est −15 €."
      }
     ]
    },
    {
     "id": "5e-m5",
     "t": "5. Fractions : comparer, additionner et soustraire",
     "cours": "<ul><li><strong>Fractions égales :</strong> on multiplie ou on divise le numérateur et le dénominateur par un même nombre non nul. <span class=\"fr\"><span class=\"n\">6</span><span class=\"d\">8</span></span> = <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span>.</li><li><strong>Même dénominateur :</strong> on écrit les fractions avec un multiple commun aux deux dénominateurs.</li><li><strong>Comparer :</strong> on met au même dénominateur, puis on compare les numérateurs.</li><li><strong>Additionner ou soustraire :</strong> on met au même dénominateur, puis on calcule avec les numérateurs. Le dénominateur ne change pas.</li><li><strong>Simplifier</strong> le résultat quand c'est possible.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span> + <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">6</span></span> : le nombre 12 est un multiple de 4 et de 6. <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span> = <span class=\"fr\"><span class=\"n\">9</span><span class=\"d\">12</span></span> et <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">6</span></span> = <span class=\"fr\"><span class=\"n\">10</span><span class=\"d\">12</span></span>. La somme est <span class=\"fr\"><span class=\"n\">19</span><span class=\"d\">12</span></span>.</p><p class=\"piege\"><strong>Piège :</strong> <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">2</span></span> + <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">3</span></span> = <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">6</span></span>, et non <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">5</span></span>.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Simplifier <span class=\"fr\"><span class=\"n\">45</span><span class=\"d\">60</span></span> et <span class=\"fr\"><span class=\"n\">28</span><span class=\"d\">42</span></span>.</p>",
       "r": [
        {
         "l": "<span class=\"fr\"><span class=\"n\">45</span><span class=\"d\">60</span></span>",
         "t": "nombre",
         "v": 0.75,
         "irr": 1
        },
        {
         "l": "<span class=\"fr\"><span class=\"n\">28</span><span class=\"d\">42</span></span>",
         "t": "nombre",
         "v": 0.6666666666666666,
         "irr": 1
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span> et <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">3</span></span>."
      },
      {
       "q": "<p>Comparer <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">6</span></span> et <span class=\"fr\"><span class=\"n\">7</span><span class=\"d\">9</span></span>.</p>",
       "r": [
        {
         "l": "<span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">6</span></span> … <span class=\"fr\"><span class=\"n\">7</span><span class=\"d\">9</span></span>",
         "t": "choix",
         "c": [
          "&lt;",
          "&gt;",
          "="
         ],
         "v": 1
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">15</span><span class=\"d\">18</span></span> et <span class=\"fr\"><span class=\"n\">14</span><span class=\"d\">18</span></span>, donc <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">6</span></span> &gt; <span class=\"fr\"><span class=\"n\">7</span><span class=\"d\">9</span></span>."
      },
      {
       "q": "<p>Calculer <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">3</span></span> + <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">4</span></span>.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.9166666666666666
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">8</span><span class=\"d\">12</span></span> + <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">12</span></span> = <span class=\"fr\"><span class=\"n\">11</span><span class=\"d\">12</span></span>."
      },
      {
       "q": "<p>Calculer <span class=\"fr\"><span class=\"n\">7</span><span class=\"d\">8</span></span> − <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">12</span></span>.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.4583333333333333
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">21</span><span class=\"d\">24</span></span> − <span class=\"fr\"><span class=\"n\">10</span><span class=\"d\">24</span></span> = <span class=\"fr\"><span class=\"n\">11</span><span class=\"d\">24</span></span>."
      },
      {
       "q": "<p>Calculer 2 − <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">5</span></span>.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 1.4
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">10</span><span class=\"d\">5</span></span> − <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">5</span></span> = <span class=\"fr\"><span class=\"n\">7</span><span class=\"d\">5</span></span>."
      },
      {
       "q": "<p>Calculer <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">2</span></span> + <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">3</span></span> + <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">6</span></span>.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 1
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">6</span></span> + <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">6</span></span> + <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">6</span></span> = 1."
      },
      {
       "q": "<p>Ranger dans l'ordre croissant : <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span>, <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">3</span></span> et <span class=\"fr\"><span class=\"n\">7</span><span class=\"d\">10</span></span>.</p>",
       "r": [
        {
         "t": "liste",
         "v": [
          0.6666666666666666,
          0.7,
          0.75
         ],
         "ordre": 1
        }
       ],
       "c": "Sur 60 : <span class=\"fr\"><span class=\"n\">45</span><span class=\"d\">60</span></span>, <span class=\"fr\"><span class=\"n\">40</span><span class=\"d\">60</span></span> et <span class=\"fr\"><span class=\"n\">42</span><span class=\"d\">60</span></span>. Donc <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">3</span></span> &lt; <span class=\"fr\"><span class=\"n\">7</span><span class=\"d\">10</span></span> &lt; <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span>."
      },
      {
       "q": "<p>Un réservoir est plein aux <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">6</span></span>. Un trajet consomme <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">8</span></span> du réservoir. Quelle fraction du réservoir reste-t-il ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.4583333333333333
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">20</span><span class=\"d\">24</span></span> − <span class=\"fr\"><span class=\"n\">9</span><span class=\"d\">24</span></span> = <span class=\"fr\"><span class=\"n\">11</span><span class=\"d\">24</span></span> du réservoir."
      }
     ]
    },
    {
     "id": "5e-m6",
     "t": "6. Calcul littéral",
     "cours": "<p>Une expression littérale contient des lettres qui représentent des nombres.</p><ul><li><strong>Notations :</strong> 3 × a s'écrit 3a. a × b s'écrit ab. a × a s'écrit a².</li><li><strong>Substituer :</strong> on remplace la lettre par une valeur. Pour x = 4, 3x + 2 = 3 × 4 + 2 = 14.</li><li><strong>Distributivité :</strong> k × (a + b) = k × a + k × b et k × (a − b) = k × a − k × b.</li><li><strong>Développer :</strong> on passe du produit à la somme. 5(x + 3) = 5x + 15.</li><li><strong>Factoriser :</strong> on passe de la somme au produit. 4x + 12 = 4(x + 3).</li><li><strong>Réduire :</strong> on regroupe les termes semblables. 7x + 2x = 9x.</li><li><strong>Prouver qu'une égalité est fausse en général :</strong> un seul contre-exemple suffit.</li></ul><h4>Équations simples</h4><ul><li>x + 5 = 12 : on retranche 5 des deux côtés. x = 7.</li><li>4x = 20 : on divise par 4 des deux côtés. x = 5.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> 12 × 99 = 12 × (100 − 1) = 1200 − 12 = 1188.</p><p class=\"piege\"><strong>Piège :</strong> 3x + 2 ne se réduit pas en 5x. Les termes ne sont pas semblables.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Calculer 5x − 3 pour x = 2, puis pour x = 10.</p>",
       "r": [
        {
         "l": "Pour x = 2",
         "t": "nombre",
         "v": 7
        },
        {
         "l": "Pour x = 10",
         "t": "nombre",
         "v": 47
        }
       ],
       "c": "7, puis 47."
      },
      {
       "q": "<p>Développer 6(x + 4) puis 3(2x − 5).</p>",
       "r": [
        {
         "l": "6(x + 4)",
         "t": "litteral",
         "v": "6x+24"
        },
        {
         "l": "3(2x − 5)",
         "t": "litteral",
         "v": "6x-15"
        }
       ],
       "c": "6x + 24, puis 6x − 15."
      },
      {
       "q": "<p>Factoriser 7x + 21 puis 5a − 5b.</p>",
       "r": [
        {
         "l": "7x + 21",
         "t": "litteral",
         "v": "7(x+3)"
        },
        {
         "l": "5a − 5b",
         "t": "litteral",
         "v": "5(a-b)"
        }
       ],
       "c": "7(x + 3), puis 5(a − b)."
      },
      {
       "q": "<p>Réduire 8x + 3 − 2x + 6.</p>",
       "r": [
        {
         "t": "litteral",
         "v": "6x+9"
        }
       ],
       "c": "6x + 9."
      },
      {
       "q": "<p>Tester l'égalité 2x + 1 = x + 5 pour x = 3, puis pour x = 4.</p>",
       "r": [
        {
         "l": "Pour x = 3",
         "t": "choix",
         "c": [
          "vraie",
          "fausse"
         ],
         "v": 1
        },
        {
         "l": "Pour x = 4",
         "t": "choix",
         "c": [
          "vraie",
          "fausse"
         ],
         "v": 0
        }
       ],
       "c": "Pour 3 : 7 et 8, l'égalité est fausse. Pour 4 : 9 et 9, l'égalité est vraie."
      },
      {
       "q": "<p>Résoudre x + 9 = 4.</p>",
       "r": [
        {
         "l": "x",
         "t": "nombre",
         "v": -5
        }
       ],
       "c": "x = 4 − 9 = −5."
      },
      {
       "q": "<p>Résoudre 6x = 45.</p>",
       "r": [
        {
         "l": "x",
         "t": "nombre",
         "v": 7.5
        }
       ],
       "c": "x = 45 ÷ 6 = 7,5."
      },
      {
       "q": "<p>Trouver un contre-exemple à l'affirmation « x² est toujours égal à 2x ».</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Pour x = 3 : x² = 9 et 2x = 6. Tout nombre différent de 0 et de 2 convient."
      }
     ]
    },
    {
     "id": "5e-m7",
     "t": "7. Proportionnalité, ratios et pourcentages",
     "cours": "<p>Deux grandeurs sont proportionnelles quand on passe de l'une à l'autre en multipliant toujours par le même nombre, le <strong>coefficient de proportionnalité</strong>.</p><ul><li><strong>Calculer une valeur manquante :</strong> on passe par l'unité, on utilise le coefficient ou on combine les colonnes.</li><li><strong>Formule :</strong> à 3 € le kilo, le prix p en fonction de la masse m s'écrit p = 3m.</li><li><strong>Pourcentage :</strong> 15 % de 80, c'est <span class=\"fr\"><span class=\"n\">15</span><span class=\"d\">100</span></span> × 80 = 12.</li><li><strong>Échelle :</strong> à l'échelle 1/1000, 1 cm sur le plan représente 1000 cm, soit 10 m.</li><li><strong>Ratio :</strong> deux nombres sont dans le ratio 2 : 3 quand le premier vaut 2 parts et le second 3 parts égales.</li></ul><div class=\"defile\"><table><thead><tr><th>Masse (kg)</th><th>2</th><th>5</th><th>8</th></tr></thead><tbody><tr><td>Prix (€)</td><td>6</td><td>15</td><td>24</td></tr></tbody></table></div><p>Ce tableau est de proportionnalité : 6 ÷ 2 = 15 ÷ 5 = 24 ÷ 8 = 3.</p><p class=\"exemple\"><strong>Exemple.</strong> Partager 40 € dans le ratio 2 : 3. Il y a 5 parts de 8 €. Les montants sont 16 € et 24 €.</p><p class=\"piege\"><strong>Piège :</strong> la taille d'une personne n'est pas proportionnelle à son âge. On vérifie la situation avant de calculer.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Les couples (3, 12), (5, 20) et (9, 35) forment-ils un tableau de proportionnalité ? Justifier.</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 1
        },
        {
         "l": "Justification",
         "t": "libre"
        }
       ],
       "c": "12 ÷ 3 = 4, 20 ÷ 5 = 4, mais 35 ÷ 9 ≈ 3,9. Non."
      },
      {
       "q": "<p>4 piles coûtent 5 €. Combien coûtent 14 piles au même tarif ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 17.5,
         "u": "€"
        }
       ],
       "c": "Une pile coûte 1,25 €. 14 × 1,25 = 17,50 €."
      },
      {
       "q": "<p>Calculer 35 % de 260.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 91
        }
       ],
       "c": "0,35 × 260 = 91."
      },
      {
       "q": "<p>Un article à 60 € est réduit de 15 %. Quel est le nouveau prix ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 51,
         "u": "€"
        }
       ],
       "c": "Réduction : 0,15 × 60 = 9 €. Nouveau prix : 51 €."
      },
      {
       "q": "<p>Dans une entreprise de 25 salariés, 9 télétravaillent. Quel pourcentage cela représente-t-il ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 36,
         "u": "%"
        }
       ],
       "c": "9 ÷ 25 = 0,36, soit 36 %."
      },
      {
       "q": "<p>Partager 84 € dans le ratio 3 : 4.</p>",
       "r": [
        {
         "l": "Petite part",
         "t": "nombre",
         "v": 36,
         "u": "€"
        },
        {
         "l": "Grande part",
         "t": "nombre",
         "v": 48,
         "u": "€"
        }
       ],
       "c": "7 parts de 12 €. Les montants sont 36 € et 48 €."
      },
      {
       "q": "<p>Sur une carte à l'échelle 1/25000, deux villages sont distants de 6 cm. Calculer la distance réelle en kilomètres.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 1.5,
         "u": "km"
        }
       ],
       "c": "6 × 25 000 = 150 000 cm = 1,5 km."
      },
      {
       "q": "<p>Un abonnement coûte 8 € par mois. Exprimer le prix P en fonction du nombre n de mois, puis calculer P pour n = 7.</p>",
       "r": [
        {
         "l": "P",
         "t": "litteral",
         "v": "8n"
        },
        {
         "l": "P pour n = 7",
         "t": "nombre",
         "v": 56,
         "u": "€"
        }
       ],
       "c": "P = 8n. Pour n = 7, P = 56 €."
      }
     ]
    },
    {
     "id": "5e-m8",
     "t": "8. Symétrie centrale et angles",
     "cours": "<ul><li><strong>Symétrie centrale de centre O :</strong> elle correspond à un demi-tour autour de O. Le symétrique M' de M est tel que O est le milieu de [MM'].</li><li><strong>Conservation :</strong> la symétrie centrale conserve les longueurs, les angles, les aires et l'alignement. L'image d'une droite est une droite parallèle.</li><li><strong>Angles opposés par le sommet :</strong> deux droites sécantes forment des angles opposés égaux.</li></ul><div class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 310 170\" width=\"310\" height=\"170\" role=\"img\" aria-label=\"Deux droites parallèles coupées par une sécante\"><g font-family=\"Inter\" font-size=\"12\" fill=\"#1d2733\"><line x1=\"20\" y1=\"50\" x2=\"280\" y2=\"50\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"120\" x2=\"280\" y2=\"120\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><line x1=\"95\" y1=\"10\" x2=\"215\" y2=\"160\" stroke=\"#66717f\" stroke-width=\"1.4\"/><text x=\"292\" y=\"54\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">d</text><text x=\"294\" y=\"124\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">d'</text><path d=\"M145 50A18 18 0 0 1 138.2 64.1\" fill=\"none\" stroke=\"#1f5fbf\" stroke-width=\"2.4\"/><path d=\"M165 120A18 18 0 0 1 171.8 105.9\" fill=\"none\" stroke=\"#1f5fbf\" stroke-width=\"2.4\"/><text x=\"155\" y=\"66\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"12\" font-weight=\"600\">1</text><text x=\"155\" y=\"111\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"12\" font-weight=\"600\">2</text><path d=\"M201 120A18 18 0 0 1 194.2 134.1\" fill=\"none\" stroke=\"#1f5fbf\" stroke-width=\"2.4\"/><text x=\"211\" y=\"137\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"12\" font-weight=\"600\">3</text></g></svg><p class=\"leg\">Droites parallèles coupées par une sécante</p></div><ul><li>Les angles 1 et 2 sont <strong>alternes-internes</strong>. Les angles 1 et 3 sont <strong>correspondants</strong>.</li><li><strong>Si les droites sont parallèles,</strong> ces angles sont égaux deux à deux.</li><li><strong>Réciproquement,</strong> si deux angles alternes-internes (ou correspondants) sont égaux, alors les droites sont parallèles.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> Sur la figure, d et d' sont parallèles et l'angle 1 mesure 50°. Alors les angles 2 et 3 mesurent aussi 50°.</p><p class=\"piege\"><strong>Piège :</strong> des angles alternes-internes existent même si les droites ne sont pas parallèles. Dans ce cas, ils ne sont pas égaux.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>O est le milieu de [AB]. Quel est le symétrique de A par rapport à O ?</p>",
       "r": [
        {
         "t": "texte",
         "v": [
          "B"
         ]
        }
       ],
       "c": "C'est B."
      },
      {
       "q": "<p>Un segment mesure 7 cm. Combien mesure son symétrique par rapport à un point ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 7,
         "u": "cm"
        }
       ],
       "c": "7 cm, car les longueurs sont conservées."
      },
      {
       "q": "<p>Parmi les lettres A, H, N, S et T, lesquelles ont un centre de symétrie ?</p>",
       "r": [
        {
         "l": "A",
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 1
        },
        {
         "l": "H",
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 0
        },
        {
         "l": "N",
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 0
        },
        {
         "l": "S",
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 0
        },
        {
         "l": "T",
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 1
        }
       ],
       "c": "H, N et S."
      },
      {
       "q": "<p>Tracer un triangle ABC et un point O extérieur. Construire son symétrique par rapport à O.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "On trace la demi-droite [AO), puis on reporte la distance OA de l'autre côté de O. On fait de même pour B et C. Les deux triangles sont superposables par demi-tour.",
       "d": 1
      },
      {
       "q": "<p>Deux droites sécantes forment un angle de 65°. Donner les trois autres angles.</p>",
       "r": [
        {
         "t": "liste",
         "v": [
          65,
          115,
          115
         ]
        }
       ],
       "c": "65°, 115° et 115°."
      },
      {
       "q": "<p>Sur la figure du cours, d et d' sont parallèles et l'angle 2 mesure 48°. Combien mesurent les angles 1 et 3 ?</p>",
       "r": [
        {
         "l": "Angle 1",
         "t": "nombre",
         "v": 48,
         "u": "°"
        },
        {
         "l": "Angle 3",
         "t": "nombre",
         "v": 48,
         "u": "°"
        }
       ],
       "c": "48° chacun."
      },
      {
       "q": "<p>Deux droites coupées par une sécante forment des angles alternes-internes de 71° et 73°. Sont-elles parallèles ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 1
        },
        {
         "l": "Justification",
         "t": "libre"
        }
       ],
       "c": "Non, car les angles ne sont pas égaux."
      },
      {
       "q": "<p>Dans un repère de centre O (0, 0), donner les coordonnées du symétrique de M (3, −2) par rapport à O.</p>",
       "r": [
        {
         "l": "Abscisse de M'",
         "t": "nombre",
         "v": -3
        },
        {
         "l": "Ordonnée de M'",
         "t": "nombre",
         "v": 2
        }
       ],
       "c": "M' (−3, 2)."
      }
     ]
    },
    {
     "id": "5e-m9",
     "t": "9. Triangles",
     "cours": "<ul><li><strong>Somme des angles :</strong> dans un triangle, elle vaut toujours 180°.</li><li><strong>Inégalité triangulaire :</strong> la longueur d'un côté est inférieure à la somme des deux autres. Pour vérifier qu'un triangle existe, on compare le plus grand côté à la somme des deux autres.</li><li><strong>Cas particuliers :</strong> un triangle équilatéral a trois angles de 60°. Un triangle isocèle a deux angles égaux à la base.</li></ul><h4>Droites remarquables</h4><ul><li><strong>Médiatrice d'un côté :</strong> perpendiculaire à ce côté en son milieu. Les trois médiatrices se coupent au centre du cercle circonscrit, qui passe par les trois sommets.</li><li><strong>Hauteur :</strong> droite passant par un sommet et perpendiculaire au côté opposé.</li><li><strong>Médiane :</strong> droite passant par un sommet et par le milieu du côté opposé.</li></ul><div class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 280 152\" width=\"280\" height=\"152\" role=\"img\" aria-label=\"Triangle ABC avec la hauteur issue de A\"><g font-family=\"Inter\" font-size=\"12\" fill=\"#1d2733\"><polygon points=\"30,130 250,130 110,25\" fill=\"none\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><line x1=\"110\" y1=\"25\" x2=\"110\" y2=\"130\" stroke=\"#1f5fbf\" stroke-width=\"1.6\"/><path d=\"M110 120H120V130\" fill=\"none\" stroke=\"#1f5fbf\" stroke-width=\"1.4\"/><text x=\"20\" y=\"142\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">B</text><text x=\"260\" y=\"142\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">C</text><text x=\"110\" y=\"17\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">A</text><text x=\"100\" y=\"85\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"12\" font-weight=\"600\">h</text><text x=\"110\" y=\"145\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"12\">H</text><text x=\"185\" y=\"146\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"12\">base BC</text></g></svg><p class=\"leg\">Hauteur issue de A</p></div><p class=\"exemple\"><strong>Exemple.</strong> Un triangle a des angles de 48° et 67°. Le troisième mesure 180 − 48 − 67 = 65°.</p><p class=\"piege\"><strong>Piège :</strong> si le plus grand côté est égal à la somme des deux autres, les trois points sont alignés. Le triangle est aplati.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Deux angles d'un triangle mesurent 35° et 90°. Calculer le troisième.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 55,
         "u": "°"
        }
       ],
       "c": "180 − 35 − 90 = 55°."
      },
      {
       "q": "<p>Un triangle isocèle a un angle au sommet principal de 40°. Calculer les angles à la base.</p>",
       "r": [
        {
         "l": "Chacun des angles à la base",
         "t": "nombre",
         "v": 70,
         "u": "°"
        }
       ],
       "c": "(180 − 40) ÷ 2 = 70° chacun."
      },
      {
       "q": "<p>Peut-on construire un triangle de côtés 5 cm, 8 cm et 14 cm ? Justifier.</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 1
        },
        {
         "l": "Justification",
         "t": "libre"
        }
       ],
       "c": "Non, car 5 + 8 = 13, et 13 &lt; 14."
      },
      {
       "q": "<p>Peut-on construire un triangle de côtés 6 cm, 7 cm et 12 cm ? Justifier.</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 0
        },
        {
         "l": "Justification",
         "t": "libre"
        }
       ],
       "c": "Oui, car 6 + 7 = 13, et 13 &gt; 12."
      },
      {
       "q": "<p>Un triangle a deux angles de 60°. Quelle est sa nature ?</p>",
       "r": [
        {
         "t": "texte",
         "v": [
          "équilatéral"
         ]
        }
       ],
       "c": "Le troisième mesure aussi 60°. Le triangle est équilatéral."
      },
      {
       "q": "<p>Quelle droite passe par un sommet et par le milieu du côté opposé ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "une hauteur",
          "une médiatrice",
          "une médiane",
          "une bissectrice"
         ],
         "v": 2
        }
       ],
       "c": "Une médiane."
      },
      {
       "q": "<p>Trois villages forment un triangle. Où placer une antenne à égale distance des trois ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Au point de concours des médiatrices, centre du cercle circonscrit."
      },
      {
       "q": "<p>Construire un triangle de côtés 6 cm, 5 cm et 4 cm, puis tracer la hauteur relative au côté de 6 cm.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "On trace le segment de 6 cm, puis deux arcs de rayons 5 cm et 4 cm. La hauteur est perpendiculaire au côté de 6 cm et passe par le sommet opposé. Elle mesure environ 3,3 cm.",
       "d": 1
      }
     ]
    },
    {
     "id": "5e-m10",
     "t": "10. Parallélogrammes",
     "cours": "<p>Un parallélogramme est un quadrilatère dont les côtés opposés sont parallèles deux à deux.</p><div class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 290 152\" width=\"290\" height=\"152\" role=\"img\" aria-label=\"Parallélogramme ABCD de centre O et de hauteur h\"><g font-family=\"Inter\" font-size=\"12\" fill=\"#1d2733\"><polygon points=\"60,30 260,30 220,130 20,130\" fill=\"none\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><line x1=\"60\" y1=\"30\" x2=\"220\" y2=\"130\" stroke=\"#66717f\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"260\" y1=\"30\" x2=\"20\" y2=\"130\" stroke=\"#66717f\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><circle cx=\"140\" cy=\"80\" r=\"3\" fill=\"#1f5fbf\"/><text x=\"52\" y=\"24\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">A</text><text x=\"268\" y=\"24\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">B</text><text x=\"232\" y=\"144\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">C</text><text x=\"12\" y=\"144\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">D</text><text x=\"140\" y=\"71\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"12\" font-weight=\"600\">O</text><line x1=\"60\" y1=\"30\" x2=\"60\" y2=\"130\" stroke=\"#1f5fbf\" stroke-width=\"1.4\"/><path d=\"M60 120H70V130\" fill=\"none\" stroke=\"#1f5fbf\" stroke-width=\"1.4\"/><text x=\"70\" y=\"88\" text-anchor=\"start\" fill=\"#1f5fbf\" font-size=\"12\">h</text></g></svg><p class=\"leg\">Parallélogramme ABCD de centre O</p></div><ul><li>Les côtés opposés ont la même longueur.</li><li>Les angles opposés sont égaux.</li><li>Les diagonales se coupent en leur milieu O, centre de symétrie.</li><li>Deux angles consécutifs ont pour somme 180°.</li></ul><h4>Reconnaître un parallélogramme</h4><p>Une seule de ces conditions suffit pour un quadrilatère non croisé.</p><ul><li>Les diagonales ont le même milieu.</li><li>Les côtés opposés sont égaux deux à deux.</li><li>Deux côtés opposés sont parallèles et égaux.</li></ul><h4>Parallélogrammes particuliers</h4><div class=\"defile\"><table><thead><tr><th>Nature</th><th>Propriété des côtés ou des angles</th><th>Propriété des diagonales</th></tr></thead><tbody><tr><td>Rectangle</td><td>Un angle droit</td><td>Même longueur</td></tr><tr><td>Losange</td><td>Deux côtés consécutifs égaux</td><td>Perpendiculaires</td></tr><tr><td>Carré</td><td>Les deux à la fois</td><td>Même longueur et perpendiculaires</td></tr></tbody></table></div><p class=\"exemple\"><strong>Exemple.</strong> ABCD est un parallélogramme avec AB = 6 cm et un angle A de 110°. Alors DC = 6 cm, l'angle C mesure 110°, les angles B et D mesurent 70°.</p><p class=\"piege\"><strong>Piège :</strong> un quadrilatère aux diagonales de même longueur n'est pas forcément un rectangle. Il faut aussi qu'elles se coupent en leur milieu.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>ABCD est un parallélogramme, AB = 8 cm et BC = 5 cm. Calculer son périmètre.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 26,
         "u": "cm"
        }
       ],
       "c": "2 × (8 + 5) = 26 cm."
      },
      {
       "q": "<p>Un angle d'un parallélogramme mesure 72°. Donner les trois autres.</p>",
       "r": [
        {
         "t": "liste",
         "v": [
          72,
          108,
          108
         ]
        }
       ],
       "c": "72°, 108° et 108°."
      },
      {
       "q": "<p>Les diagonales d'un parallélogramme de centre O mesurent AC = 9 cm et BD = 6 cm. Calculer OA et OB.</p>",
       "r": [
        {
         "l": "OA",
         "t": "nombre",
         "v": 4.5,
         "u": "cm"
        },
        {
         "l": "OB",
         "t": "nombre",
         "v": 3,
         "u": "cm"
        }
       ],
       "c": "OA = 4,5 cm et OB = 3 cm."
      },
      {
       "q": "<p>Un parallélogramme a un angle droit. Quelle est sa nature ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "un losange",
          "un rectangle",
          "un carré"
         ],
         "v": 1
        }
       ],
       "c": "Un rectangle."
      },
      {
       "q": "<p>Un parallélogramme a des diagonales perpendiculaires de même longueur. Quelle est sa nature ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "un losange",
          "un rectangle",
          "un carré"
         ],
         "v": 2
        }
       ],
       "c": "Un carré."
      },
      {
       "q": "<p>Un quadrilatère non croisé EFGH vérifie EF = HG et EF parallèle à HG. Que peut-on conclure ?</p>",
       "r": [
        {
         "t": "texte",
         "v": [
          "parallélogramme"
         ]
        }
       ],
       "c": "EFGH est un parallélogramme."
      },
      {
       "q": "<p>Tracer un losange dont les diagonales mesurent 6 cm et 4 cm.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "On trace deux segments perpendiculaires de 6 cm et 4 cm ayant le même milieu, puis on relie les extrémités.",
       "d": 1
      },
      {
       "q": "<p>Vrai ou faux : tout carré est un losange. Tout losange est un carré.</p>",
       "r": [
        {
         "l": "Tout carré est un losange",
         "t": "choix",
         "c": [
          "vrai",
          "faux"
         ],
         "v": 0
        },
        {
         "l": "Tout losange est un carré",
         "t": "choix",
         "c": [
          "vrai",
          "faux"
         ],
         "v": 1
        }
       ],
       "c": "Vrai, puis faux."
      }
     ]
    },
    {
     "id": "5e-m11",
     "t": "11. Aires et volumes",
     "cours": "<div class=\"defile\"><table><thead><tr><th>Figure</th><th>Aire</th></tr></thead><tbody><tr><td>Rectangle</td><td>longueur × largeur</td></tr><tr><td>Parallélogramme</td><td>base × hauteur</td></tr><tr><td>Triangle</td><td>base × hauteur ÷ 2</td></tr><tr><td>Disque de rayon r</td><td>π × r²</td></tr></tbody></table></div><div class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 330 150\" width=\"330\" height=\"150\" role=\"img\" aria-label=\"Prisme droit et cylindre\"><g font-family=\"Inter\" font-size=\"12\" fill=\"#1d2733\"><path d=\"M30 50L70 20L110 50V120H30ZM30 50H110\" fill=\"none\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><path d=\"M70 20L120 5L160 35L110 50M160 35V105L110 120\" fill=\"none\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"90\" y=\"142\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"12\">Prisme droit</text><ellipse cx=\"240\" cy=\"25\" rx=\"40\" ry=\"11\" fill=\"none\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"25\" x2=\"200\" y2=\"110\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><line x1=\"280\" y1=\"25\" x2=\"280\" y2=\"110\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><path d=\"M200 110A40 11 0 0 0 280 110\" fill=\"none\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><path d=\"M200 110A40 11 0 0 1 280 110\" fill=\"none\" stroke=\"#66717f\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"240\" y1=\"25\" x2=\"280\" y2=\"25\" stroke=\"#1f5fbf\" stroke-width=\"1.4\"/><text x=\"258\" y=\"20\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"12\">r</text><text x=\"290\" y=\"72\" text-anchor=\"start\" fill=\"#1f5fbf\" font-size=\"12\">h</text><text x=\"240\" y=\"142\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"12\">Cylindre</text></g></svg><p class=\"leg\">Prisme droit et cylindre</p></div><ul><li><strong>Pavé droit :</strong> longueur × largeur × hauteur. <strong>Cube d'arête c :</strong> c³.</li><li><strong>Prisme droit et cylindre :</strong> aire de la base × hauteur.</li><li><strong>Unités :</strong> 1 L = 1 dm³. 1 mL = 1 cm³. 1 m³ = 1000 L.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> Un cylindre a un rayon de 3 cm et une hauteur de 10 cm. Aire de la base : π × 3² = 9π cm². Volume : 90π ≈ 282,7 cm³.</p><p class=\"piege\"><strong>Piège :</strong> la hauteur est perpendiculaire à la base. Le côté oblique d'un parallélogramme n'est pas sa hauteur. Ne pas confondre rayon et diamètre.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Calculer l'aire d'un triangle de base 9 cm et de hauteur 4 cm.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 18,
         "u": "cm²"
        }
       ],
       "c": "9 × 4 ÷ 2 = 18 cm²."
      },
      {
       "q": "<p>Calculer l'aire d'un parallélogramme de base 7,5 cm et de hauteur 6 cm.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 45,
         "u": "cm²"
        }
       ],
       "c": "7,5 × 6 = 45 cm²."
      },
      {
       "q": "<p>Calculer l'aire d'un disque de diamètre 10 cm, arrondie au dixième.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 78.5,
         "tol": 0.051,
         "u": "cm²"
        }
       ],
       "c": "Rayon 5 cm. 25π ≈ 78,5 cm²."
      },
      {
       "q": "<p>Calculer le volume d'un cube d'arête 5 cm.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 125,
         "u": "cm³"
        }
       ],
       "c": "5³ = 125 cm³."
      },
      {
       "q": "<p>Un prisme droit a pour base un triangle rectangle de côtés de l'angle droit 3 cm et 4 cm. Sa hauteur est 10 cm. Calculer son volume.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 60,
         "u": "cm³"
        }
       ],
       "c": "Base : 3 × 4 ÷ 2 = 6 cm². Volume : 60 cm³."
      },
      {
       "q": "<p>Une boîte cylindrique a un rayon de 4 cm et une hauteur de 12 cm. Calculer son volume au cm³ près, puis en litre au centième.</p>",
       "r": [
        {
         "l": "En cm³",
         "t": "nombre",
         "v": 603,
         "tol": 0.51,
         "u": "cm³"
        },
        {
         "l": "En litre",
         "t": "nombre",
         "v": 0.6,
         "tol": 0.0051,
         "u": "L"
        }
       ],
       "c": "16π × 12 = 192π ≈ 603 cm³, soit environ 0,60 L."
      },
      {
       "q": "<p>Un aquarium mesure 80 cm sur 30 cm sur 40 cm. Quelle est sa contenance en litres ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 96,
         "u": "L"
        }
       ],
       "c": "96 000 cm³ = 96 dm³ = 96 L."
      },
      {
       "q": "<p>Un carré de 10 cm de côté contient un disque de rayon 5 cm. Calculer l'aire de la partie du carré hors du disque, au dixième.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 21.5,
         "tol": 0.051,
         "u": "cm²"
        }
       ],
       "c": "100 − 25π ≈ 21,5 cm²."
      }
     ]
    },
    {
     "id": "5e-m12",
     "t": "12. Données et probabilités",
     "cours": "<ul><li><strong>Effectif :</strong> nombre de fois où une valeur apparaît.</li><li><strong>Fréquence :</strong> effectif ÷ effectif total. Elle s'écrit en fraction, en décimal ou en pourcentage. La somme des fréquences vaut 1.</li><li><strong>Moyenne :</strong> somme des valeurs ÷ nombre de valeurs.</li></ul><h4>Probabilités</h4><ul><li><strong>Expérience aléatoire :</strong> expérience dont le résultat n'est pas prévisible. Chaque résultat possible est une <strong>issue</strong>.</li><li><strong>Événement :</strong> ensemble d'issues. « Obtenir un nombre pair » avec un dé contient 2, 4 et 6.</li><li><strong>Équiprobabilité :</strong> si toutes les issues ont la même chance, probabilité = nombre d'issues favorables ÷ nombre d'issues possibles.</li><li>Une probabilité est comprise entre 0 (impossible) et 1 (certain).</li></ul><p class=\"exemple\"><strong>Exemple.</strong> Un sac contient 3 boules rouges et 5 vertes. La probabilité de tirer une rouge est <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">8</span></span> = 0,375.</p><p class=\"piege\"><strong>Piège :</strong> après trois « pile » de suite, la probabilité d'obtenir « face » reste <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">2</span></span>. La pièce n'a pas de mémoire.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Calculer la moyenne de 12, 15, 9 et 14.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 12.5
        }
       ],
       "c": "50 ÷ 4 = 12,5."
      },
      {
       "q": "<p>Sur 40 personnes, 14 viennent à vélo. Calculer la fréquence en décimal, puis en pourcentage.</p>",
       "r": [
        {
         "l": "En décimal",
         "t": "nombre",
         "v": 0.35,
         "dec": 1
        },
        {
         "l": "En pourcentage",
         "t": "nombre",
         "v": 35,
         "u": "%"
        }
       ],
       "c": "14 ÷ 40 = 0,35, soit 35 %."
      },
      {
       "q": "<p>Une série de 5 mesures a pour moyenne 13. Quelle est la somme des mesures ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 65
        }
       ],
       "c": "5 × 13 = 65."
      },
      {
       "q": "<p>Un dé équilibré est lancé. Quelle est la probabilité d'obtenir un multiple de 3 ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.3333333333333333
        }
       ],
       "c": "Issues favorables : 3 et 6. Probabilité <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">6</span></span> = <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">3</span></span>."
      },
      {
       "q": "<p>Un sac contient 4 jetons bleus, 6 blancs et 10 noirs. Quelle est la probabilité de tirer un blanc ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.3
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">6</span><span class=\"d\">20</span></span> = <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">10</span></span>."
      },
      {
       "q": "<p>Une lettre du mot MATHEMATIQUES est choisie au hasard. Quelle est la probabilité d'obtenir un M ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.15384615384615385
        }
       ],
       "c": "13 lettres dont 2 M. Probabilité <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">13</span></span>."
      },
      {
       "q": "<p>Un événement a une probabilité de 1,2. Est-ce possible ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 1
        },
        {
         "l": "Justification",
         "t": "libre"
        }
       ],
       "c": "Non, une probabilité ne dépasse jamais 1."
      },
      {
       "q": "<p>Une pièce est lancée 1000 fois et donne 508 « pile ». Calculer la fréquence de « pile ». La pièce semble-t-elle équilibrée ?</p>",
       "r": [
        {
         "l": "Fréquence",
         "t": "nombre",
         "v": 0.508
        },
        {
         "l": "La pièce semble équilibrée",
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 0
        }
       ],
       "c": "0,508. La fréquence est proche de 0,5, donc rien n'indique un déséquilibre."
      }
     ]
    },
    {
     "id": "5e-m13",
     "t": "13. Algorithmique : instructions et boucles",
     "cours": "<p>Un <strong>algorithme</strong> est une suite d'instructions exécutées dans l'ordre. Ici, les instructions déplacent un curseur qui trace une ligne. Le module <code>turtle</code> de Python permet de les tester : <code>forward(100)</code> avance de 100 et <code>right(90)</code> tourne à droite de 90 degrés.</p><ul><li><strong>Instruction :</strong> un ordre simple, comme « avancer de 100 pas » ou « tourner à droite de 90 degrés ».</li><li><strong>Boucle :</strong> « répéter 4 fois » exécute plusieurs fois les instructions placées à l'intérieur.</li><li><strong>Bloc personnalisé :</strong> groupe d'instructions portant un nom, réutilisable. Exemple : un bloc « carré ».</li></ul><p>Ce programme trace un carré de côté 100 :</p><pre>répéter 4 fois\n    avancer de 100\n    tourner à droite de 90 degrés</pre><p class=\"exemple\"><strong>Exemple.</strong> Pour un polygone régulier à n côtés, on tourne de 360 ÷ n degrés à chaque sommet. Pour un hexagone : 360 ÷ 6 = 60 degrés.</p><p class=\"piege\"><strong>Piège :</strong> l'angle à programmer est l'angle dont le curseur tourne, pas l'angle intérieur de la figure. Pour un triangle équilatéral, c'est 120 degrés et non 60.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Quelle distance totale parcourt le curseur dans le programme du carré ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 400,
         "u": "pas"
        }
       ],
       "c": "4 × 100 = 400 pas."
      },
      {
       "q": "<p>Écrire le programme d'un triangle équilatéral de côté 80.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Répéter 3 fois : avancer de 80, tourner à droite de 120 degrés."
      },
      {
       "q": "<p>Quel angle programmer pour un pentagone régulier ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 72,
         "u": "°"
        }
       ],
       "c": "360 ÷ 5 = 72 degrés."
      },
      {
       "q": "<p>Écrire le programme d'un rectangle de 120 sur 50 avec une boucle.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Répéter 2 fois : avancer de 120, tourner à droite de 90 degrés, avancer de 50, tourner à droite de 90 degrés."
      },
      {
       "q": "<p>Que trace « répéter 360 fois : avancer de 1, tourner à droite de 1 degré » ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Un polygone à 360 côtés, qui ressemble à un cercle."
      },
      {
       "q": "<p>Un programme répète 5 fois « ajouter 3 au nombre ». Le nombre de départ est 2. Quel est le résultat ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 17
        }
       ],
       "c": "2 + 5 × 3 = 17."
      },
      {
       "q": "<p>Une boucle « répéter 3 fois » contient une boucle « répéter 4 fois : avancer de 10 ». Quelle distance est parcourue ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 120,
         "u": "pas"
        }
       ],
       "c": "3 × 4 × 10 = 120 pas."
      },
      {
       "q": "<p>Écrire un programme qui trace 3 carrés de côté 50 côte à côte, avec un bloc « carré ».</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Répéter 3 fois : carré (de côté 50), avancer de 50. Après le bloc « carré », le curseur est revenu à son point de départ et à son orientation de départ."
      }
     ]
    },
    {
     "id": "5e-m14",
     "t": "Évaluation finale de maths, sur 20",
     "cours": "",
     "pre": "<p>2 points par question. Objectif : 15 sur 20 avant de passer au niveau 4ème.</p>",
     "ex": [
      {
       "q": "<p>Calculer 50 − 3 × (2 + 4)².</p>",
       "r": [
        {
         "t": "nombre",
         "v": -58
        }
       ],
       "c": "50 − 3 × 36 = 50 − 108 = −58."
      },
      {
       "q": "<p>Décomposer 126 en produit de nombres premiers.</p>",
       "r": [
        {
         "l": "Les facteurs premiers de 126",
         "t": "liste",
         "v": [
          2,
          3,
          3,
          7
         ]
        }
       ],
       "c": "126 = 2 × 3 × 3 × 7."
      },
      {
       "q": "<p>Calculer −8 + 3 − (−10) − 7.</p>",
       "r": [
        {
         "t": "nombre",
         "v": -2
        }
       ],
       "c": "−8 + 3 + 10 − 7 = −2."
      },
      {
       "q": "<p>Calculer <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">6</span></span> − <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span> + <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">3</span></span>.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.4166666666666667
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">10</span><span class=\"d\">12</span></span> − <span class=\"fr\"><span class=\"n\">9</span><span class=\"d\">12</span></span> + <span class=\"fr\"><span class=\"n\">4</span><span class=\"d\">12</span></span> = <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">12</span></span>."
      },
      {
       "q": "<p>Développer 4(3x − 2), puis réduire 4(3x − 2) + 5x.</p>",
       "r": [
        {
         "l": "4(3x − 2)",
         "t": "litteral",
         "v": "12x-8"
        },
        {
         "l": "4(3x − 2) + 5x",
         "t": "litteral",
         "v": "17x-8"
        }
       ],
       "c": "12x − 8, puis 17x − 8."
      },
      {
       "q": "<p>Un manteau à 80 € est réduit de 35 %. Calculer le nouveau prix.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 52,
         "u": "€"
        }
       ],
       "c": "Réduction 28 €. Nouveau prix 52 €."
      },
      {
       "q": "<p>Un triangle isocèle a un angle à la base de 52°. Calculer les deux autres angles.</p>",
       "r": [
        {
         "l": "Autre angle à la base",
         "t": "nombre",
         "v": 52,
         "u": "°"
        },
        {
         "l": "Troisième angle",
         "t": "nombre",
         "v": 76,
         "u": "°"
        }
       ],
       "c": "L'autre angle à la base mesure 52°. Le troisième : 180 − 104 = 76°."
      },
      {
       "q": "<p>Un cylindre a un diamètre de 8 cm et une hauteur de 15 cm. Calculer son volume au cm³ près.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 754,
         "tol": 0.51,
         "u": "cm³"
        }
       ],
       "c": "Rayon 4 cm. 16π × 15 = 240π ≈ 754 cm³."
      },
      {
       "q": "<p>Dans un parallélogramme EFGH de centre O, EG = 11 cm et l'angle E mesure 64°. Donner OE et l'angle F.</p>",
       "r": [
        {
         "l": "OE",
         "t": "nombre",
         "v": 5.5,
         "u": "cm"
        },
        {
         "l": "Angle F",
         "t": "nombre",
         "v": 116,
         "u": "°"
        }
       ],
       "c": "OE = 5,5 cm. Angle F : 180 − 64 = 116°."
      },
      {
       "q": "<p>Une urne contient 7 boules rouges, 5 jaunes et 3 vertes. Quelle est la probabilité de ne pas tirer une rouge ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.5333333333333333
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">8</span><span class=\"d\">15</span></span>."
      }
     ],
     "ctl": 1
    }
   ]
  },
  {
   "n": "Physique-chimie",
   "ch": [
    {
     "id": "5e-p1",
     "t": "1. Corps purs, mélanges et solutions",
     "cours": "<ul><li><strong>Corps pur :</strong> une seule substance. <strong>Mélange :</strong> plusieurs substances.</li><li><strong>Mélange homogène :</strong> ses constituants ne se distinguent pas à l'œil nu. <strong>Hétérogène :</strong> au moins deux se distinguent.</li><li><strong>Miscibles :</strong> deux liquides qui forment un mélange homogène, comme l'eau et l'alcool. L'eau et l'huile ne sont pas miscibles.</li><li><strong>Dissolution :</strong> le soluté (sel) se dissout dans le solvant (eau). La masse totale est conservée.</li><li><strong>Solubilité :</strong> masse maximale de soluté qui peut se dissoudre dans un litre de solvant, à une température donnée. Au-delà, la solution est <strong>saturée</strong>.</li></ul><h4>Séparer</h4><div class=\"defile\"><table><thead><tr><th>Technique</th><th>Usage</th></tr></thead><tbody><tr><td>Décantation</td><td>Elle laisse reposer pour séparer un solide ou un liquide non miscible</td></tr><tr><td>Filtration</td><td>Elle retient les particules solides</td></tr><tr><td>Évaporation</td><td>Elle permet de récupérer un solide dissous</td></tr><tr><td>Distillation</td><td>Elle permet de récupérer le solvant</td></tr></tbody></table></div><p class=\"exemple\"><strong>Exemple.</strong> La dissolution de 15 g de sel dans 200 g d'eau donne 215 g d'eau salée.</p><p class=\"piege\"><strong>Piège :</strong> un liquide limpide n'est pas forcément un corps pur. L'eau minérale contient des sels dissous.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Classer en corps purs ou mélanges : eau distillée, air, jus d'orange, or pur.</p>",
       "r": [
        {
         "l": "Eau distillée",
         "t": "choix",
         "c": [
          "corps pur",
          "mélange"
         ],
         "v": 0
        },
        {
         "l": "Air",
         "t": "choix",
         "c": [
          "corps pur",
          "mélange"
         ],
         "v": 1
        },
        {
         "l": "Jus d'orange",
         "t": "choix",
         "c": [
          "corps pur",
          "mélange"
         ],
         "v": 1
        },
        {
         "l": "Or pur",
         "t": "choix",
         "c": [
          "corps pur",
          "mélange"
         ],
         "v": 0
        }
       ],
       "c": "Corps purs : eau distillée et or pur. Mélanges : air et jus d'orange."
      },
      {
       "q": "<p>L'eau et l'huile forment-elles un mélange homogène ? Quel mot les décrit ?</p>",
       "r": [
        {
         "l": "Mélange homogène",
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 1
        },
        {
         "l": "Les deux liquides sont",
         "t": "texte",
         "v": [
          "non miscibles",
          "immiscibles",
          "non miscible"
         ]
        }
       ],
       "c": "Non, il est hétérogène. Les deux liquides sont non miscibles."
      },
      {
       "q": "<p>12 g de sucre sont dissous dans 150 g d'eau. Quelle est la masse de la solution ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 162,
         "u": "g"
        }
       ],
       "c": "162 g."
      },
      {
       "q": "<p>La solubilité du sel est d'environ 360 g par litre d'eau à 20 °C. Peut-on dissoudre 100 g de sel dans 250 mL d'eau ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 1
        },
        {
         "l": "Masse qui reste au fond",
         "t": "nombre",
         "v": 10,
         "u": "g"
        }
       ],
       "c": "250 mL en dissolvent au plus 360 ÷ 4 = 90 g. Non, 10 g restent au fond et la solution est saturée."
      },
      {
       "q": "<p>Quelle technique permet de récupérer le sel de l'eau de mer ?</p>",
       "r": [
        {
         "t": "texte",
         "v": [
          "évaporation"
         ]
        }
       ],
       "c": "L'évaporation de l'eau."
      },
      {
       "q": "<p>Proposer deux étapes pour rendre limpide une eau boueuse.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Une décantation, puis une filtration."
      },
      {
       "q": "<p>Après filtration, une eau salée est-elle encore salée ? Expliquer.</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 0
        },
        {
         "l": "Explication",
         "t": "libre"
        }
       ],
       "c": "Oui. Le sel est dissous et traverse le filtre."
      }
     ]
    },
    {
     "id": "5e-p2",
     "t": "2. États, changements d'état et masse volumique",
     "cours": "<p>La matière est formée de <strong>particules</strong> trop petites pour être vues.</p><div class=\"defile\"><table><thead><tr><th>État</th><th>Particules</th><th>Forme et volume</th></tr></thead><tbody><tr><td>Solide</td><td>Serrées et liées, presque immobiles</td><td>Forme propre, volume propre</td></tr><tr><td>Liquide</td><td>Proches, mobiles</td><td>Pas de forme propre, volume propre</td></tr><tr><td>Gaz</td><td>Éloignées, très agitées</td><td>Occupe tout l'espace disponible</td></tr></tbody></table></div><ul><li><strong>Changements d'état :</strong> fusion (solide vers liquide), solidification, vaporisation (liquide vers gaz), liquéfaction, sublimation (solide vers gaz).</li><li><strong>Corps pur :</strong> la température reste constante pendant le changement d'état. L'eau fond à 0 °C et bout à 100 °C, à pression normale.</li><li><strong>Masse conservée, volume variable :</strong> l'eau occupe plus de place en gelant.</li><li><strong>Masse volumique :</strong> masse d'un certain volume de matière. Celle de l'eau liquide vaut environ 1 g/mL, soit 1 kg/L. Une substance non miscible moins dense que l'eau flotte.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> 1 L d'huile a une masse d'environ 0,92 kg. L'huile flotte sur l'eau.</p><p class=\"piege\"><strong>Piège :</strong> le brouillard et la buée sont formés de gouttelettes liquides. La vapeur d'eau est un gaz invisible.</p><h4>Expérience à la maison</h4><p>On remplit une bouteille en plastique aux trois quarts, on marque le niveau, puis on la place ouverte au congélateur. On compare le niveau de la glace à la marque.</p><p class=\"piege\"><strong>Sécurité :</strong> ne jamais congeler une bouteille en verre ou totalement pleine. Elle peut éclater.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Nommer le changement d'état : neige qui fond, buée sur une vitre, linge qui sèche.</p>",
       "r": [
        {
         "l": "Neige qui fond",
         "t": "choix",
         "c": [
          "fusion",
          "liquéfaction",
          "vaporisation",
          "solidification"
         ],
         "v": 0
        },
        {
         "l": "Buée sur une vitre",
         "t": "choix",
         "c": [
          "fusion",
          "liquéfaction",
          "vaporisation",
          "solidification"
         ],
         "v": 1
        },
        {
         "l": "Linge qui sèche",
         "t": "choix",
         "c": [
          "fusion",
          "liquéfaction",
          "vaporisation",
          "solidification"
         ],
         "v": 2
        }
       ],
       "c": "Fusion, liquéfaction, vaporisation (évaporation)."
      },
      {
       "q": "<p>Dans quel état les particules sont-elles les plus éloignées ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "solide",
          "liquide",
          "gazeux"
         ],
         "v": 2
        }
       ],
       "c": "L'état gazeux."
      },
      {
       "q": "<p>500 g d'eau gèlent entièrement. Quelle est la masse de glace ? Le volume est-il le même ?</p>",
       "r": [
        {
         "l": "Masse de glace",
         "t": "nombre",
         "v": 500,
         "u": "g"
        },
        {
         "l": "Le volume",
         "t": "choix",
         "c": [
          "diminue",
          "ne change pas",
          "augmente"
         ],
         "v": 2
        }
       ],
       "c": "500 g. Le volume augmente."
      },
      {
       "q": "<p>Pendant l'ébullition de l'eau pure, comment évolue la température ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "elle augmente",
          "elle reste constante",
          "elle diminue"
         ],
         "v": 1
        }
       ],
       "c": "Elle reste constante, à 100 °C à pression normale."
      },
      {
       "q": "<p>Un liquide de 50 mL a une masse de 40 g. Quelle est la masse de 1 mL ? Ce liquide non miscible flotte-t-il sur l'eau ?</p>",
       "r": [
        {
         "l": "Masse de 1 mL",
         "t": "nombre",
         "v": 0.8,
         "u": "g"
        },
        {
         "l": "Il flotte sur l'eau",
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 0
        }
       ],
       "c": "40 ÷ 50 = 0,8 g. Oui, car 0,8 g/mL est inférieur à 1 g/mL."
      },
      {
       "q": "<p>Pourquoi un gaz peut-il être comprimé facilement ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Ses particules sont éloignées. Il est possible de les rapprocher."
      },
      {
       "q": "<p>Un corps pur solide est chauffé. Sa température reste bloquée à 80 °C pendant plusieurs minutes. Que se passe-t-il ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Il fond. 80 °C est sa température de fusion."
      }
     ]
    },
    {
     "id": "5e-p3",
     "t": "3. Transformations chimiques et pH",
     "cours": "<ul><li><strong>Transformation chimique :</strong> des substances disparaissent (les <strong>réactifs</strong>) et de nouvelles apparaissent (les <strong>produits</strong>).</li><li><strong>Mélange ou changement d'état :</strong> la substance reste la même. Ce n'est pas une transformation chimique.</li><li><strong>Indices possibles :</strong> gaz qui se dégage, changement de couleur, solide qui apparaît, chaleur.</li><li><strong>Combustion :</strong> un combustible réagit avec le dioxygène de l'air. Trois éléments sont nécessaires : combustible, dioxygène, source de chaleur.</li></ul><h4>Acidité et pH</h4><div class=\"defile\"><table><thead><tr><th>pH</th><th>Milieu</th><th>Exemple</th></tr></thead><tbody><tr><td>Inférieur à 7</td><td>Acide</td><td>Jus de citron, vinaigre</td></tr><tr><td>Égal à 7</td><td>Neutre</td><td>Eau pure</td></tr><tr><td>Supérieur à 7</td><td>Basique</td><td>Eau savonneuse, eau de Javel</td></tr></tbody></table></div><p>Le pH se mesure avec du papier pH ou un pH-mètre.</p><p class=\"exemple\"><strong>Exemple.</strong> Vinaigre et bicarbonate : des bulles de dioxyde de carbone se forment. C'est une transformation chimique.</p><p class=\"piege\"><strong>Sécurité :</strong> ne jamais mélanger des produits ménagers. Eau de Javel et produit acide dégagent un gaz toxique. Une combustion en local fermé peut produire du monoxyde de carbone, gaz mortel et sans odeur.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Transformation chimique ou non : bois qui brûle, glace qui fond, fer qui rouille, sucre dissous dans l'eau.</p>",
       "r": [
        {
         "l": "Bois qui brûle",
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 0
        },
        {
         "l": "Glace qui fond",
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 1
        },
        {
         "l": "Fer qui rouille",
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 0
        },
        {
         "l": "Sucre dissous",
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 1
        }
       ],
       "c": "Oui, non, oui, non."
      },
      {
       "q": "<p>Quels sont les trois éléments nécessaires à une combustion ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Un combustible, du dioxygène et une source de chaleur."
      },
      {
       "q": "<p>Une bougie allumée est couverte d'un verre retourné. Pourquoi s'éteint-elle ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Le dioxygène restant sous le verre devient insuffisant."
      },
      {
       "q": "<p>Classer du plus acide au plus basique : pH 9, pH 2, pH 7, pH 5.</p>",
       "r": [
        {
         "l": "Les pH dans l'ordre",
         "t": "liste",
         "v": [
          2,
          5,
          7,
          9
         ],
         "ordre": 1
        }
       ],
       "c": "pH 2, pH 5, pH 7, pH 9."
      },
      {
       "q": "<p>Un sol a un pH de 5,5. Est-il acide, neutre ou basique ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "acide",
          "neutre",
          "basique"
         ],
         "v": 0
        }
       ],
       "c": "Acide."
      },
      {
       "q": "<p>Le vinaigre a un pH de 3. De l'eau pure y est ajoutée. Comment évolue le pH ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "il diminue",
          "il ne change pas",
          "il augmente sans dépasser 7",
          "il augmente et dépasse 7"
         ],
         "v": 2
        }
       ],
       "c": "Il augmente et se rapproche de 7, sans le dépasser."
      },
      {
       "q": "<p>Dans la réaction du vinaigre et du bicarbonate, citer les deux réactifs et le gaz produit.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Vinaigre et bicarbonate. Le gaz est le dioxyde de carbone."
      }
     ]
    },
    {
     "id": "5e-p4",
     "t": "4. Système solaire, mouvement et vitesse",
     "cours": "<ul><li><strong>Système solaire :</strong> le Soleil, une étoile, et huit planètes. Dans l'ordre : Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune.</li><li><strong>Unité astronomique (ua) :</strong> distance moyenne Terre-Soleil, environ 150 millions de km.</li><li><strong>Année-lumière :</strong> distance parcourue par la lumière en un an, environ 9 500 milliards de km. C'est une distance, pas une durée.</li><li><strong>Mouvement :</strong> il se décrit par sa trajectoire (rectiligne, circulaire, quelconque) et sa vitesse (constante, croissante, décroissante). Il dépend de l'observateur, donc du <strong>référentiel</strong>.</li></ul><h4>Vitesse</h4><p>v = d ÷ t, d = v × t et t = d ÷ v.</p><ul><li>Distance en km et durée en h : vitesse en km/h.</li><li>Distance en m et durée en s : vitesse en m/s.</li><li>De m/s en km/h : on multiplie par 3,6. De km/h en m/s : on divise par 3,6.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> Un train parcourt 150 km en 1 h 30, soit 1,5 h. v = 150 ÷ 1,5 = 100 km/h.</p><p class=\"piege\"><strong>Piège :</strong> 1 h 30 vaut 1,5 h et non 1,3 h. On divise les minutes par 60.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Citer les huit planètes, de la plus proche à la plus éloignée du Soleil.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune."
      },
      {
       "q": "<p>Jupiter est à environ 5,2 ua du Soleil. Calculer cette distance en millions de km.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 780,
         "u": "millions de km"
        }
       ],
       "c": "5,2 × 150 = 780 millions de km."
      },
      {
       "q": "<p>Une voiture parcourt 210 km en 3 h. Calculer sa vitesse.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 70,
         "u": "km/h"
        }
       ],
       "c": "70 km/h."
      },
      {
       "q": "<p>Convertir 20 m/s en km/h, puis 90 km/h en m/s.</p>",
       "r": [
        {
         "l": "20 m/s",
         "t": "nombre",
         "v": 72,
         "u": "km/h"
        },
        {
         "l": "90 km/h",
         "t": "nombre",
         "v": 25,
         "u": "m/s"
        }
       ],
       "c": "72 km/h, puis 25 m/s."
      },
      {
       "q": "<p>Un vélo roule à 18 km/h pendant 40 min. Quelle distance parcourt-il ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 12,
         "u": "km"
        }
       ],
       "c": "40 min = <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">3</span></span> h. 18 × <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">3</span></span> = 12 km."
      },
      {
       "q": "<p>Une personne est assise dans un train en marche. Est-elle immobile par rapport au siège ? Par rapport au quai ?</p>",
       "r": [
        {
         "l": "Par rapport au siège",
         "t": "choix",
         "c": [
          "immobile",
          "en mouvement"
         ],
         "v": 0
        },
        {
         "l": "Par rapport au quai",
         "t": "choix",
         "c": [
          "immobile",
          "en mouvement"
         ],
         "v": 1
        }
       ],
       "c": "Immobile par rapport au siège, en mouvement par rapport au quai."
      },
      {
       "q": "<p>Une marche de 7 km se fait à 4 km/h. Calculer la durée en heures et minutes.</p>",
       "r": [
        {
         "l": "Heures",
         "t": "nombre",
         "v": 1,
         "u": "h"
        },
        {
         "l": "Minutes",
         "t": "nombre",
         "v": 45,
         "u": "min"
        }
       ],
       "c": "7 ÷ 4 = 1,75 h, soit 1 h 45 min."
      }
     ]
    },
    {
     "id": "5e-p5",
     "t": "5. Actions mécaniques et énergie",
     "cours": "<ul><li><strong>Action mécanique :</strong> elle est exercée par un objet sur un autre. Elle peut mettre en mouvement, modifier un mouvement ou déformer.</li><li><strong>Action de contact :</strong> main qui pousse, vent sur une voile, sol sous un livre.</li><li><strong>Action à distance :</strong> attraction de la Terre, aimant sur le fer.</li><li><strong>Diagramme objet-interactions :</strong> on place l'objet étudié au centre et on relie tous les objets qui agissent sur lui.</li></ul><h4>Énergie</h4><ul><li><strong>Formes :</strong> cinétique (mouvement), potentielle (position, hauteur), thermique, électrique, chimique, lumineuse, nucléaire.</li><li><strong>Conversion :</strong> un appareil transforme une forme d'énergie en une autre. Une lampe convertit l'énergie électrique en énergie lumineuse et thermique.</li><li><strong>Bilan :</strong> énergie reçue = énergie utile + énergie dissipée, si rien n'est stocké.</li><li><strong>Puissance :</strong> E = P × t. Avec P en watts et t en heures, E est en wattheures (Wh). Avec t en secondes, E est en joules (J).</li></ul><p class=\"exemple\"><strong>Exemple.</strong> Un four de 2000 W fonctionne 1,5 h. E = 2000 × 1,5 = 3000 Wh = 3 kWh.</p><p class=\"piege\"><strong>Piège :</strong> le watt mesure une puissance, le wattheure une énergie. Un appareil puissant utilisé brièvement peut consommer moins qu'un petit appareil toujours allumé.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Contact ou à distance : raquette sur une balle, Terre sur une pomme, aimant sur un clou éloigné.</p>",
       "r": [
        {
         "l": "Raquette sur une balle",
         "t": "choix",
         "c": [
          "contact",
          "à distance"
         ],
         "v": 0
        },
        {
         "l": "Terre sur une pomme",
         "t": "choix",
         "c": [
          "contact",
          "à distance"
         ],
         "v": 1
        },
        {
         "l": "Aimant sur un clou éloigné",
         "t": "choix",
         "c": [
          "contact",
          "à distance"
         ],
         "v": 1
        }
       ],
       "c": "Contact, à distance, à distance."
      },
      {
       "q": "<p>Un livre est posé sur une table. Citer les deux objets qui agissent sur lui.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "La Terre (à distance) et la table (contact)."
      },
      {
       "q": "<p>Quelle conversion d'énergie réalise un moteur électrique ? Une pile ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Moteur : électrique vers cinétique, avec une part thermique. Pile : chimique vers électrique."
      },
      {
       "q": "<p>Une lampe reçoit 10 J et fournit 4 J de lumière. Quelle énergie est dissipée ? Sous quelle forme ?</p>",
       "r": [
        {
         "l": "Énergie dissipée",
         "t": "nombre",
         "v": 6,
         "u": "J"
        },
        {
         "l": "Forme",
         "t": "texte",
         "v": [
          "thermique",
          "chaleur"
         ]
        }
       ],
       "c": "6 J, sous forme thermique."
      },
      {
       "q": "<p>Une télévision de 120 W fonctionne 5 h. Calculer l'énergie en Wh, puis en kWh.</p>",
       "r": [
        {
         "l": "En Wh",
         "t": "nombre",
         "v": 600,
         "u": "Wh"
        },
        {
         "l": "En kWh",
         "t": "nombre",
         "v": 0.6,
         "u": "kWh"
        }
       ],
       "c": "120 × 5 = 600 Wh = 0,6 kWh."
      },
      {
       "q": "<p>Une lampe de 8 W reste allumée 24 h. Une bouilloire de 2200 W fonctionne 0,05 h. Laquelle consomme le plus ?</p>",
       "r": [
        {
         "l": "Lampe",
         "t": "nombre",
         "v": 192,
         "u": "Wh"
        },
        {
         "l": "Bouilloire",
         "t": "nombre",
         "v": 110,
         "u": "Wh"
        },
        {
         "l": "Consomme le plus",
         "t": "choix",
         "c": [
          "la lampe",
          "la bouilloire"
         ],
         "v": 0
        }
       ],
       "c": "Lampe : 192 Wh. Bouilloire : 110 Wh. La lampe consomme le plus."
      },
      {
       "q": "<p>Un appareil de 60 W fonctionne 2 min. Calculer l'énergie en joules.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 7200,
         "u": "J"
        }
       ],
       "c": "2 min = 120 s. 60 × 120 = 7200 J."
      }
     ]
    },
    {
     "id": "5e-p6",
     "t": "6. Circuits en série et en dérivation",
     "cours": "<ul><li><strong>Circuit en série :</strong> les composants se suivent dans une seule boucle. Si une lampe est dévissée, tout s'arrête.</li><li><strong>Circuit en dérivation :</strong> les composants sont sur des branches différentes, entre deux nœuds. Si une lampe est dévissée, les autres continuent de briller.</li></ul><div class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 185\" width=\"420\" height=\"185\" role=\"img\" aria-label=\"Circuit en dérivation avec deux lampes\"><g font-family=\"Inter\" font-size=\"12\" fill=\"#1d2733\"><path d=\"M60 25H360V165H60ZM60 95H360\" fill=\"none\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><rect x=\"205\" y=\"22\" width=\"10\" height=\"6\" fill=\"#fff\"/><line x1=\"205\" y1=\"11\" x2=\"205\" y2=\"39\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><line x1=\"215\" y1=\"17\" x2=\"215\" y2=\"33\" stroke=\"#1d2733\" stroke-width=\"3.5\"/><text x=\"195\" y=\"19\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">+</text><text x=\"226\" y=\"19\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">−</text><circle cx=\"210\" cy=\"95\" r=\"14\" fill=\"#fff\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><path d=\"M200 85L220 105M220 85L200 105\" fill=\"none\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><circle cx=\"210\" cy=\"165\" r=\"14\" fill=\"#fff\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><path d=\"M200 155L220 175M220 155L200 175\" fill=\"none\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"210\" y=\"76\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"12\">L1</text><text x=\"210\" y=\"146\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"12\">L2</text><circle cx=\"60\" cy=\"95\" r=\"2.6\" fill=\"#1d2733\"/><circle cx=\"360\" cy=\"95\" r=\"2.6\" fill=\"#1d2733\"/></g></svg><p class=\"leg\">Deux lampes en dérivation</p></div><ul><li><strong>Sens du courant :</strong> du pôle + vers le pôle − à l'extérieur de la pile.</li><li><strong>Installation domestique :</strong> les appareils sont branchés en dérivation.</li><li><strong>Conducteurs et isolants :</strong> les métaux conduisent, le plastique et le verre isolent. Le corps humain et l'eau du robinet conduisent.</li><li><strong>Court-circuit :</strong> les deux bornes du générateur sont reliées directement par un fil. L'échauffement peut provoquer un incendie.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> Dans une guirlande en série, une lampe grillée éteint tout. En dérivation, seule cette lampe s'éteint.</p><p class=\"piege\"><strong>Sécurité :</strong> on réalise des expériences uniquement avec des piles rondes ou plates de faible tension, jamais sur une prise du secteur.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Deux lampes sont en série. L'une est dévissée. Que devient l'autre ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "elle brille encore",
          "elle s'éteint"
         ],
         "v": 1
        }
       ],
       "c": "Elle s'éteint, car la boucle est ouverte."
      },
      {
       "q": "<p>Même question pour deux lampes en dérivation.</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "elle brille encore",
          "elle s'éteint"
         ],
         "v": 0
        }
       ],
       "c": "Elle continue de briller."
      },
      {
       "q": "<p>Schématiser un circuit série avec une pile, un interrupteur fermé et deux lampes.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Une seule boucle avec quatre symboles : la pile, l'interrupteur fermé et les deux lampes.",
       "d": 1
      },
      {
       "q": "<p>Pourquoi les appareils d'une maison sont-ils branchés en dérivation ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Pour fonctionner indépendamment les uns des autres."
      },
      {
       "q": "<p>Classer en conducteurs ou isolants : cuivre, verre, aluminium, plastique.</p>",
       "r": [
        {
         "l": "Cuivre",
         "t": "choix",
         "c": [
          "conducteur",
          "isolant"
         ],
         "v": 0
        },
        {
         "l": "Verre",
         "t": "choix",
         "c": [
          "conducteur",
          "isolant"
         ],
         "v": 1
        },
        {
         "l": "Aluminium",
         "t": "choix",
         "c": [
          "conducteur",
          "isolant"
         ],
         "v": 0
        },
        {
         "l": "Plastique",
         "t": "choix",
         "c": [
          "conducteur",
          "isolant"
         ],
         "v": 1
        }
       ],
       "c": "Conducteurs : cuivre et aluminium. Isolants : verre et plastique."
      },
      {
       "q": "<p>Sur la figure du cours, un interrupteur est ajouté dans la branche de L2 et il est ouvert. Quelles lampes brillent ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "L1 seule",
          "L2 seule",
          "L1 et L2",
          "aucune"
         ],
         "v": 0
        }
       ],
       "c": "L1 seule."
      },
      {
       "q": "<p>Qu'est-ce qu'un court-circuit ? Quel est son danger ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Les bornes du générateur sont reliées directement par un conducteur. L'échauffement peut provoquer un incendie."
      }
     ]
    },
    {
     "id": "5e-p7",
     "t": "7. Lumière et son",
     "cours": "<ul><li><strong>Source primaire :</strong> produit sa lumière, comme le Soleil ou une lampe. <strong>Objet diffusant :</strong> renvoie la lumière reçue, comme la Lune ou un mur.</li><li><strong>Propagation :</strong> dans un milieu transparent et homogène, la lumière va en ligne droite. Le modèle est le <strong>rayon lumineux</strong>, une droite fléchée.</li><li><strong>Voir un objet :</strong> la lumière issue de l'objet doit entrer dans l'œil.</li></ul><div class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 162\" width=\"390\" height=\"162\" role=\"img\" aria-label=\"Ombre d un objet éclairé par une source\"><g font-family=\"Inter\" font-size=\"12\" fill=\"#1d2733\"><circle cx=\"40\" cy=\"80\" r=\"8\" fill=\"#e0a100\"/><text x=\"40\" y=\"108\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"12\">source</text><circle cx=\"170\" cy=\"80\" r=\"26\" fill=\"#c9d3df\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"170\" y=\"125\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"12\">objet opaque</text><polygon points=\"175.4,54.6 330,22.9 330,137.1 175.4,105.4\" fill=\"#66717f\" fill-opacity=\"0.25\"/><circle cx=\"170\" cy=\"80\" r=\"26\" fill=\"#c9d3df\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"80\" x2=\"330\" y2=\"22.9\" stroke=\"#1f5fbf\" stroke-width=\"1.2\"/><line x1=\"40\" y1=\"80\" x2=\"330\" y2=\"137.1\" stroke=\"#1f5fbf\" stroke-width=\"1.2\"/><line x1=\"330\" y1=\"5\" x2=\"330\" y2=\"155\" stroke=\"#1d2733\" stroke-width=\"2\"/><text x=\"255\" y=\"84\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">ombre derrière</text><text x=\"342\" y=\"84\" text-anchor=\"start\" fill=\"#66717f\" font-size=\"12\">écran</text></g></svg><p class=\"leg\">Ombre d'un objet opaque</p></div><ul><li><strong>Ombre propre :</strong> partie non éclairée de l'objet. <strong>Ombre portée :</strong> zone sombre sur l'écran.</li><li><strong>Éclipse de Soleil :</strong> la Lune passe entre le Soleil et la Terre. <strong>Éclipse de Lune :</strong> la Terre passe entre le Soleil et la Lune.</li></ul><h4>Son</h4><ul><li>Un son naît d'une <strong>vibration</strong>. Il a besoin d'un milieu matériel pour se propager. Il n'y a pas de son dans le vide.</li><li>Vitesse du son dans l'air : environ 340 m/s.</li><li>L'oreille humaine perçoit en général les sons de 20 Hz à 20 000 Hz. Un son trop fort (en décibels) abîme l'audition.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> Un écho revient 2 s après un cri. Le son a parcouru 340 × 2 = 680 m aller-retour. La paroi est à 340 m.</p><p class=\"piege\"><strong>Sécurité :</strong> ne jamais regarder le Soleil ni un laser directement, même un instant.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Source primaire ou objet diffusant : flamme, Lune, écran allumé, feuille blanche éclairée.</p>",
       "r": [
        {
         "l": "Flamme",
         "t": "choix",
         "c": [
          "source primaire",
          "objet diffusant"
         ],
         "v": 0
        },
        {
         "l": "Lune",
         "t": "choix",
         "c": [
          "source primaire",
          "objet diffusant"
         ],
         "v": 1
        },
        {
         "l": "Écran allumé",
         "t": "choix",
         "c": [
          "source primaire",
          "objet diffusant"
         ],
         "v": 0
        },
        {
         "l": "Feuille blanche éclairée",
         "t": "choix",
         "c": [
          "source primaire",
          "objet diffusant"
         ],
         "v": 1
        }
       ],
       "c": "Primaire, diffusant, primaire, diffusant."
      },
      {
       "q": "<p>Pourquoi une personne cachée derrière un mur ne peut-elle pas être vue ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "La lumière va en ligne droite et le mur est opaque."
      },
      {
       "q": "<p>L'objet se rapproche de la source, l'écran ne bouge pas. Comment évolue l'ombre portée ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "elle rétrécit",
          "elle s'agrandit",
          "elle ne change pas"
         ],
         "v": 1
        }
       ],
       "c": "Elle s'agrandit."
      },
      {
       "q": "<p>Lors d'une éclipse de Lune, quel astre est au milieu ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "le Soleil",
          "la Terre",
          "la Lune"
         ],
         "v": 1
        }
       ],
       "c": "La Terre."
      },
      {
       "q": "<p>Le tonnerre est entendu 6 s après l'éclair. À quelle distance est l'orage ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 2040,
         "tol": 45,
         "u": "m"
        }
       ],
       "c": "340 × 6 = 2040 m, soit environ 2 km."
      },
      {
       "q": "<p>Pourquoi n'entend-on rien dans l'espace ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Il n'y a pas de milieu matériel pour transmettre la vibration."
      },
      {
       "q": "<p>Un son de 30 000 Hz est-il audible par une personne ? Comment l'appelle-t-on ?</p>",
       "r": [
        {
         "l": "Audible",
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 1
        },
        {
         "l": "Nom",
         "t": "texte",
         "v": [
          "ultrason",
          "ultrasons"
         ]
        }
       ],
       "c": "Non. C'est un ultrason."
      }
     ]
    },
    {
     "id": "5e-p8",
     "t": "Évaluation finale de physique-chimie, sur 20",
     "cours": "",
     "pre": "<p>2 points par question. Objectif : 15 sur 20 avant de passer au niveau 4ème.</p>",
     "ex": [
      {
       "q": "<p>Définir un mélange homogène et donner un exemple.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Mélange dont les constituants ne se distinguent pas à l'œil nu. Exemple : eau salée."
      },
      {
       "q": "<p>25 g de sel sont dissous dans 300 g d'eau. Quelle est la masse de la solution ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 325,
         "u": "g"
        }
       ],
       "c": "325 g."
      },
      {
       "q": "<p>Décrire les particules dans un liquide.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Proches les unes des autres et mobiles."
      },
      {
       "q": "<p>Transformation chimique ou changement d'état : essence qui brûle, eau qui bout.</p>",
       "r": [
        {
         "l": "Essence qui brûle",
         "t": "choix",
         "c": [
          "transformation chimique",
          "changement d'état"
         ],
         "v": 0
        },
        {
         "l": "Eau qui bout",
         "t": "choix",
         "c": [
          "transformation chimique",
          "changement d'état"
         ],
         "v": 1
        }
       ],
       "c": "Transformation chimique, puis changement d'état."
      },
      {
       "q": "<p>Une solution a un pH de 11. Est-elle acide ou basique ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "acide",
          "basique"
         ],
         "v": 1
        }
       ],
       "c": "Basique."
      },
      {
       "q": "<p>Une personne court 5 km en 30 min. Calculer sa vitesse en km/h.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 10,
         "u": "km/h"
        }
       ],
       "c": "5 ÷ 0,5 = 10 km/h."
      },
      {
       "q": "<p>Convertir 54 km/h en m/s.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 15,
         "u": "m/s"
        }
       ],
       "c": "54 ÷ 3,6 = 15 m/s."
      },
      {
       "q": "<p>Un radiateur de 1500 W fonctionne 4 h. Calculer l'énergie en kWh.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 6,
         "u": "kWh"
        }
       ],
       "c": "1,5 × 4 = 6 kWh."
      },
      {
       "q": "<p>Une lampe d'un lustre grille et les autres brillent encore. Quel est le type de circuit ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "en série",
          "en dérivation"
         ],
         "v": 1
        }
       ],
       "c": "En dérivation."
      },
      {
       "q": "<p>Un son met 0,5 s pour traverser une vallée. Quelle est sa largeur ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 170,
         "u": "m"
        }
       ],
       "c": "340 × 0,5 = 170 m."
      }
     ],
     "ctl": 1
    }
   ]
  }
 ]
});
