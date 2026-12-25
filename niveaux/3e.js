(window.NIVEAUX ??= []).push({
 "id": "3e",
 "n": "3ème",
 "mat": [
  {
   "n": "Maths",
   "ch": [
    {
     "id": "3e-m1",
     "t": "1. Nombres : consolidation",
     "cours": "<ul><li><strong>Entiers relatifs :</strong> 0, 1, −1, 2, −2, etc. <strong>Décimaux :</strong> nombres qui s'écrivent avec un nombre fini de décimales.</li><li><strong>Rationnels :</strong> nombres qui s'écrivent comme quotient de deux entiers. <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">3</span></span> est rationnel, mais pas décimal.</li><li><strong>Irrationnels :</strong> nombres qui ne sont pas rationnels, comme √2 et π.</li><li><strong>Fraction irréductible :</strong> fraction dont le numérateur et le dénominateur n'ont que 1 comme diviseur commun.</li></ul><h4>Puissances</h4><p>Pour a et b non nuls et des exposants entiers :</p><div class=\"defile\"><table><thead><tr><th>Règle</th><th>Exemple</th></tr></thead><tbody><tr><td>a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup></td><td>10<sup>3</sup> × 10<sup>4</sup> = 10<sup>7</sup></td></tr><tr><td>a<sup>m</sup> ÷ a<sup>n</sup> = a<sup>m−n</sup></td><td>2<sup>7</sup> ÷ 2<sup>4</sup> = 2<sup>3</sup></td></tr><tr><td>(a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup></td><td>(10<sup>2</sup>)<sup>3</sup> = 10<sup>6</sup></td></tr><tr><td>a<sup>−n</sup> = 1 ÷ a<sup>n</sup></td><td>2<sup>−3</sup> = 0,125</td></tr></tbody></table></div><h4>Racines carrées</h4><p>Pour a et b positifs : √a × √b = √(a × b). Par exemple √12 = √4 × √3 = 2√3.</p><p class=\"exemple\"><strong>Exemple.</strong> <span class=\"fr\"><span class=\"n\">3 × 10<sup>5</sup> × 4 × 10<sup>−2</sup></span><span class=\"d\">6 × 10<sup>4</sup></span></span> = <span class=\"fr\"><span class=\"n\">12 × 10<sup>3</sup></span><span class=\"d\">6 × 10<sup>4</sup></span></span> = 2 × 10<sup>−1</sup> = 0,2.</p><p class=\"piege\"><strong>Piège :</strong> 2<sup>3</sup> + 2<sup>4</sup> = 8 + 16 = 24. Les règles de puissances ne s'appliquent pas à une somme.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Rendre irréductible <span class=\"fr\"><span class=\"n\">126</span><span class=\"d\">180</span></span>.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.7,
         "irr": 1
        }
       ],
       "c": "126 = 2 × 3 × 3 × 7 et 180 = 2 × 2 × 3 × 3 × 5. Il reste <span class=\"fr\"><span class=\"n\">7</span><span class=\"d\">10</span></span>."
      },
      {
       "q": "<p>Parmi 0,75, <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">3</span></span>, √16, √5 et −7, lesquels sont rationnels ?</p>",
       "r": [
        {
         "l": "0,75",
         "t": "choix",
         "c": [
          "rationnel",
          "irrationnel"
         ],
         "v": 0
        },
        {
         "l": "<span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">3</span></span>",
         "t": "choix",
         "c": [
          "rationnel",
          "irrationnel"
         ],
         "v": 0
        },
        {
         "l": "√16",
         "t": "choix",
         "c": [
          "rationnel",
          "irrationnel"
         ],
         "v": 0
        },
        {
         "l": "√5",
         "t": "choix",
         "c": [
          "rationnel",
          "irrationnel"
         ],
         "v": 1
        },
        {
         "l": "−7",
         "t": "choix",
         "c": [
          "rationnel",
          "irrationnel"
         ],
         "v": 0
        }
       ],
       "c": "0,75, <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">3</span></span>, √16 (égal à 4) et −7."
      },
      {
       "q": "<p>Calculer <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">6</span></span> − <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">3</span></span> × <span class=\"fr\"><span class=\"n\">9</span><span class=\"d\">8</span></span>.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.08333333333333333
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">3</span></span> × <span class=\"fr\"><span class=\"n\">9</span><span class=\"d\">8</span></span> = <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span>. Puis <span class=\"fr\"><span class=\"n\">10</span><span class=\"d\">12</span></span> − <span class=\"fr\"><span class=\"n\">9</span><span class=\"d\">12</span></span> = <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">12</span></span>."
      },
      {
       "q": "<p>Écrire sous forme d'une seule puissance : 7<sup>5</sup> × 7<sup>−2</sup>, puis 5<sup>8</sup> ÷ 5<sup>3</sup>, puis (3<sup>2</sup>)<sup>4</sup>.</p>",
       "r": [
        {
         "l": "7<sup>5</sup> × 7<sup>−2</sup>",
         "t": "texte",
         "v": [
          "7^3"
         ]
        },
        {
         "l": "5<sup>8</sup> ÷ 5<sup>3</sup>",
         "t": "texte",
         "v": [
          "5^5"
         ]
        },
        {
         "l": "(3<sup>2</sup>)<sup>4</sup>",
         "t": "texte",
         "v": [
          "3^8"
         ]
        }
       ],
       "c": "7<sup>3</sup>, puis 5<sup>5</sup>, puis 3<sup>8</sup>."
      },
      {
       "q": "<p>Calculer <span class=\"fr\"><span class=\"n\">8 × 10<sup>6</sup> × 3 × 10<sup>−4</sup></span><span class=\"d\">6 × 10<sup>5</sup></span></span> et donner la notation scientifique.</p>",
       "r": [
        {
         "t": "nombre",
         "sci": 1,
         "a": 4,
         "e": -3
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">24 × 10<sup>2</sup></span><span class=\"d\">6 × 10<sup>5</sup></span></span> = 4 × 10<sup>−3</sup>."
      },
      {
       "q": "<p>Écrire √50 sous la forme a√2, avec a entier.</p>",
       "r": [
        {
         "l": "a",
         "t": "nombre",
         "v": 5
        }
       ],
       "c": "√25 × √2 = 5√2."
      },
      {
       "q": "<p>Calculer √18 × √2.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 6
        }
       ],
       "c": "√36 = 6."
      },
      {
       "q": "<p>La lumière parcourt 3 × 10<sup>8</sup> m par seconde. Quelle distance parcourt-elle en une année de 365 jours ? Donner la notation scientifique, avec deux décimales.</p>",
       "r": [
        {
         "t": "nombre",
         "sci": 1,
         "a": 9.46,
         "e": 15,
         "tol": 0.0051,
         "u": "m"
        }
       ],
       "c": "365 × 24 × 3600 = 31 536 000 s. Distance ≈ 9,46 × 10<sup>15</sup> m."
      }
     ]
    },
    {
     "id": "3e-m2",
     "t": "2. Développer, factoriser et identités remarquables",
     "cours": "<ul><li><strong>Double distributivité :</strong> (a + b)(c + d) = ac + ad + bc + bd.</li></ul><div class=\"defile\"><table><thead><tr><th>Identité remarquable</th><th>Exemple</th></tr></thead><tbody><tr><td>(a + b)² = a² + 2ab + b²</td><td>(x + 3)² = x² + 6x + 9</td></tr><tr><td>(a − b)² = a² − 2ab + b²</td><td>(x − 5)² = x² − 10x + 25</td></tr><tr><td>(a + b)(a − b) = a² − b²</td><td>(x + 4)(x − 4) = x² − 16</td></tr></tbody></table></div><h4>Factoriser</h4><ol><li>On cherche un facteur commun, nombre ou parenthèse.</li><li>Sinon, reconnaître une identité remarquable.</li></ol><p class=\"exemple\"><strong>Exemple.</strong> (x + 2)(x − 3) = x² − 3x + 2x − 6 = x² − x − 6.</p><p class=\"exemple\"><strong>Exemple.</strong> (x + 1)(2x − 3) + (x + 1)(x + 5) = (x + 1)(2x − 3 + x + 5) = (x + 1)(3x + 2).</p><p class=\"piege\"><strong>Piège :</strong> (x + 3)² n'est pas égal à x² + 9. Il manque le double produit 6x.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Développer et réduire (x + 5)(x + 2).</p>",
       "r": [
        {
         "t": "litteral",
         "v": "x^2+7x+10"
        }
       ],
       "c": "x² + 7x + 10."
      },
      {
       "q": "<p>Développer et réduire (2x − 3)(x + 4).</p>",
       "r": [
        {
         "t": "litteral",
         "v": "2x^2+5x-12"
        }
       ],
       "c": "2x² + 8x − 3x − 12 = 2x² + 5x − 12."
      },
      {
       "q": "<p>Développer (x + 7)² et (3x − 1)².</p>",
       "r": [
        {
         "l": "(x + 7)²",
         "t": "litteral",
         "v": "x^2+14x+49"
        },
        {
         "l": "(3x − 1)²",
         "t": "litteral",
         "v": "9x^2-6x+1"
        }
       ],
       "c": "x² + 14x + 49, puis 9x² − 6x + 1."
      },
      {
       "q": "<p>Développer (2x + 5)(2x − 5).</p>",
       "r": [
        {
         "t": "litteral",
         "v": "4x^2-25"
        }
       ],
       "c": "4x² − 25."
      },
      {
       "q": "<p>Factoriser x² − 49 et 9x² − 16.</p>",
       "r": [
        {
         "l": "x² − 49",
         "t": "litteral",
         "v": "(x+7)(x-7)"
        },
        {
         "l": "9x² − 16",
         "t": "litteral",
         "v": "(3x+4)(3x-4)"
        }
       ],
       "c": "(x + 7)(x − 7), puis (3x + 4)(3x − 4)."
      },
      {
       "q": "<p>Factoriser x² + 12x + 36.</p>",
       "r": [
        {
         "t": "litteral",
         "v": "(x+6)^2"
        }
       ],
       "c": "(x + 6)²."
      },
      {
       "q": "<p>Factoriser (x − 2)(x + 6) − (x − 2)(3x + 1).</p>",
       "r": [
        {
         "t": "litteral",
         "v": "(x-2)(-2x+5)"
        }
       ],
       "c": "(x − 2)(x + 6 − 3x − 1) = (x − 2)(−2x + 5)."
      },
      {
       "q": "<p>Calculer mentalement 103² et 98 × 102 avec une identité remarquable.</p>",
       "r": [
        {
         "l": "103²",
         "t": "nombre",
         "v": 10609
        },
        {
         "l": "98 × 102",
         "t": "nombre",
         "v": 9996
        }
       ],
       "c": "(100 + 3)² = 10 000 + 600 + 9 = 10 609. (100 − 2)(100 + 2) = 10 000 − 4 = 9996."
      }
     ]
    },
    {
     "id": "3e-m3",
     "t": "3. Équations et inéquations",
     "cours": "<ul><li><strong>Premier degré :</strong> on regroupe les termes en x d'un côté, puis on divise par le coefficient de x.</li><li><strong>Équation produit nul :</strong> un produit est nul si et seulement si l'un au moins de ses facteurs est nul.</li><li><strong>Équation x² = a :</strong> deux solutions √a et −√a si a &gt; 0, une solution 0 si a = 0, aucune solution si a &lt; 0.</li><li><strong>Inéquation :</strong> elle se résout comme une équation. Si les deux membres sont multipliés ou divisés par un nombre négatif, <strong>le sens change</strong>.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> (x − 4)(2x + 6) = 0. Donc x − 4 = 0 ou 2x + 6 = 0. Les solutions sont 4 et −3.</p><p class=\"exemple\"><strong>Exemple.</strong> −2x + 5 &lt; 11. Donc −2x &lt; 6. La division par −2 change le sens : x &gt; −3.</p><p class=\"piege\"><strong>Piège :</strong> diviser par x une équation comme x² = 5x fait perdre la solution 0. On factorise : x(x − 5) = 0. Les solutions sont 0 et 5.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Résoudre 6x − 7 = 2x + 9.</p>",
       "r": [
        {
         "l": "x",
         "t": "nombre",
         "v": 4
        }
       ],
       "c": "4x = 16, donc x = 4."
      },
      {
       "q": "<p>Résoudre <span class=\"fr\"><span class=\"n\">x</span><span class=\"d\">3</span></span> + 2 = 7.</p>",
       "r": [
        {
         "l": "x",
         "t": "nombre",
         "v": 15
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">x</span><span class=\"d\">3</span></span> = 5, donc x = 15."
      },
      {
       "q": "<p>Résoudre (3x − 6)(x + 8) = 0.</p>",
       "r": [
        {
         "l": "Les solutions",
         "t": "liste",
         "v": [
          2,
          -8
         ]
        }
       ],
       "c": "3x − 6 = 0 ou x + 8 = 0. Solutions : 2 et −8."
      },
      {
       "q": "<p>Résoudre x² = 121, puis x² = 7, puis x² = −4.</p>",
       "r": [
        {
         "l": "x² = 121",
         "t": "liste",
         "v": [
          11,
          -11
         ]
        },
        {
         "l": "x² = 7",
         "t": "choix",
         "c": [
          "aucune solution",
          "√7 seulement",
          "√7 et −√7"
         ],
         "v": 2
        },
        {
         "l": "x² = −4",
         "t": "choix",
         "c": [
          "aucune solution",
          "−2 seulement",
          "2 et −2"
         ],
         "v": 0
        }
       ],
       "c": "11 et −11. Puis √7 et −√7. Puis aucune solution."
      },
      {
       "q": "<p>Résoudre x² − 9x = 0.</p>",
       "r": [
        {
         "l": "Les solutions",
         "t": "liste",
         "v": [
          0,
          9
         ]
        }
       ],
       "c": "x(x − 9) = 0. Solutions : 0 et 9."
      },
      {
       "q": "<p>Résoudre 4x − 3 ≤ 13.</p>",
       "r": [
        {
         "l": "x …",
         "t": "choix",
         "c": [
          "&lt;",
          "&gt;",
          "≤",
          "≥"
         ],
         "v": 2
        },
        {
         "l": "Nombre",
         "t": "nombre",
         "v": 4
        }
       ],
       "c": "4x ≤ 16, donc x ≤ 4."
      },
      {
       "q": "<p>Résoudre 5 − 3x &gt; 17.</p>",
       "r": [
        {
         "l": "x …",
         "t": "choix",
         "c": [
          "&lt;",
          "&gt;",
          "≤",
          "≥"
         ],
         "v": 0
        },
        {
         "l": "Nombre",
         "t": "nombre",
         "v": -4
        }
       ],
       "c": "−3x &gt; 12, donc x &lt; −4."
      },
      {
       "q": "<p>Salle A : 45 € d'abonnement, puis 4 € par séance. Salle B : 9 € par séance sans abonnement. À partir de combien de séances la salle A est-elle strictement moins chère ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 10,
         "u": "séances"
        }
       ],
       "c": "45 + 4x &lt; 9x, donc 45 &lt; 5x et x &gt; 9. La salle A est moins chère à partir de 10 séances."
      }
     ]
    },
    {
     "id": "3e-m4",
     "t": "4. Notion de fonction",
     "cours": "<p>Une <strong>fonction</strong> f associe à chaque nombre x un unique nombre f(x).</p><ul><li><strong>Notation :</strong> f : x ↦ f(x). Pour f(x) = x² − 3, f(4) = 16 − 3 = 13.</li><li><strong>Image :</strong> 13 est l'image de 4 par f. Un nombre a une seule image.</li><li><strong>Antécédent :</strong> 4 est un antécédent de 13 par f. Un nombre peut avoir zéro, un ou plusieurs antécédents.</li><li><strong>Représentation graphique :</strong> ensemble des points de coordonnées (x, f(x)).</li><li><strong>Lire une image :</strong> on part de x sur l'axe horizontal, on rejoint la courbe, on lit sur l'axe vertical.</li><li><strong>Lire un antécédent :</strong> on part de l'axe vertical, on rejoint la courbe, on lit sur l'axe horizontal.</li></ul><div class=\"defile\"><table><thead><tr><th>x</th><th>−2</th><th>−1</th><th>0</th><th>1</th><th>2</th><th>3</th></tr></thead><tbody><tr><td>g(x)</td><td>5</td><td>1</td><td>−1</td><td>1</td><td>5</td><td>11</td></tr></tbody></table></div><p class=\"exemple\"><strong>Exemple.</strong> Dans ce tableau, l'image de 3 est 11. Les antécédents visibles de 5 sont −2 et 2.</p><p class=\"piege\"><strong>Piège :</strong> f(3) = 7 signifie que 7 est l'image de 3, et non l'inverse. Le point de la courbe est (3, 7).</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>f(x) = 5x − 8. Calculer f(3), f(0) et f(−2).</p>",
       "r": [
        {
         "l": "f(3)",
         "t": "nombre",
         "v": 7
        },
        {
         "l": "f(0)",
         "t": "nombre",
         "v": -8
        },
        {
         "l": "f(−2)",
         "t": "nombre",
         "v": -18
        }
       ],
       "c": "7, puis −8, puis −18."
      },
      {
       "q": "<p>Pour la même fonction f, trouver l'antécédent de 22.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 6
        }
       ],
       "c": "5x − 8 = 22, donc x = 6."
      },
      {
       "q": "<p>Dans le tableau du cours, donner l'image de 0 et les antécédents de 1.</p>",
       "r": [
        {
         "l": "Image de 0",
         "t": "nombre",
         "v": -1
        },
        {
         "l": "Antécédents de 1",
         "t": "liste",
         "v": [
          -1,
          1
         ]
        }
       ],
       "c": "Image de 0 : −1. Antécédents de 1 : −1 et 1."
      },
      {
       "q": "<p>h(x) = x² + 1. Le nombre 0 a-t-il un antécédent ? Justifier.</p>",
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
       "c": "Non. x² est positif ou nul, donc h(x) est supérieur ou égal à 1."
      },
      {
       "q": "<p>Traduire par une phrase : g(6) = −2.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "L'image de 6 par g est −2. Ou bien : 6 est un antécédent de −2 par g."
      },
      {
       "q": "<p>La courbe d'une fonction passe par (−1, 4) et (2, 4). Que peut-on dire de 4 ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "−1 et 2 sont deux antécédents de 4."
      },
      {
       "q": "<p>Un rectangle a un périmètre de 20 cm et une largeur x. Exprimer son aire A(x), puis calculer A(3).</p>",
       "r": [
        {
         "l": "A(x)",
         "t": "litteral",
         "v": "x(10-x)",
         "libre": 1
        },
        {
         "l": "A(3)",
         "t": "nombre",
         "v": 21,
         "u": "cm²"
        }
       ],
       "c": "La longueur est 10 − x. A(x) = x(10 − x). A(3) = 3 × 7 = 21 cm²."
      },
      {
       "q": "<p>Le point (2, 9) appartient-il à la courbe de k(x) = 3x² − x − 1 ? Justifier.</p>",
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
       "c": "k(2) = 12 − 2 − 1 = 9. Oui."
      }
     ]
    },
    {
     "id": "3e-m5",
     "t": "5. Fonctions linéaires, affines et fonction carré",
     "cours": "<ul><li><strong>Fonction linéaire :</strong> f(x) = ax. Elle traduit la proportionnalité. Sa droite passe par l'origine.</li><li><strong>Fonction affine :</strong> f(x) = ax + b. Sa représentation est une droite.</li><li><strong>Coefficient directeur a :</strong> quand x augmente de 1, f(x) augmente de a. Si a &lt; 0, la droite descend.</li><li><strong>Ordonnée à l'origine b :</strong> valeur de f(0).</li><li><strong>Calculer a avec deux points :</strong> a = <span class=\"fr\"><span class=\"n\">f(x<sub>2</sub>) − f(x<sub>1</sub>)</span><span class=\"d\">x<sub>2</sub> − x<sub>1</sub></span></span>.</li></ul><div class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 230 215\" width=\"230\" height=\"215\" role=\"img\" aria-label=\"Droite représentant la fonction affine 2x + 1\"><g font-family=\"Inter\" font-size=\"12\" fill=\"#1d2733\"><line x1=\"44\" y1=\"20\" x2=\"44\" y2=\"196\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"66\" y1=\"20\" x2=\"66\" y2=\"196\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"88\" y1=\"20\" x2=\"88\" y2=\"196\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"110\" y1=\"20\" x2=\"110\" y2=\"196\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"132\" y1=\"20\" x2=\"132\" y2=\"196\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"154\" y1=\"20\" x2=\"154\" y2=\"196\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"176\" y1=\"20\" x2=\"176\" y2=\"196\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"198\" y1=\"20\" x2=\"198\" y2=\"196\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"44\" y1=\"196\" x2=\"198\" y2=\"196\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"44\" y1=\"174\" x2=\"198\" y2=\"174\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"44\" y1=\"152\" x2=\"198\" y2=\"152\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"44\" y1=\"130\" x2=\"198\" y2=\"130\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"44\" y1=\"108\" x2=\"198\" y2=\"108\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"44\" y1=\"86\" x2=\"198\" y2=\"86\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"44\" y1=\"64\" x2=\"198\" y2=\"64\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"44\" y1=\"42\" x2=\"198\" y2=\"42\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"44\" y1=\"20\" x2=\"198\" y2=\"20\" stroke=\"#dfe4ea\" stroke-width=\"0.8\"/><line x1=\"44\" y1=\"130\" x2=\"201.0\" y2=\"130.0\" stroke=\"#1d2733\" stroke-width=\"1.2\"/><polygon points=\"210,130 201.0,134.5 201.0,125.5\" fill=\"#1d2733\" stroke=\"#1d2733\" stroke-width=\"0.5\"/><line x1=\"110\" y1=\"196\" x2=\"110.0\" y2=\"17.0\" stroke=\"#1d2733\" stroke-width=\"1.2\"/><polygon points=\"110,8 114.5,17.0 105.5,17.0\" fill=\"#1d2733\" stroke=\"#1d2733\" stroke-width=\"0.5\"/><text x=\"44\" y=\"143\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"9.5\">−3</text><text x=\"66\" y=\"143\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"9.5\">−2</text><text x=\"88\" y=\"143\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"9.5\">−1</text><text x=\"132\" y=\"143\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"9.5\">1</text><text x=\"154\" y=\"143\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"9.5\">2</text><text x=\"176\" y=\"143\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"9.5\">3</text><text x=\"198\" y=\"143\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"9.5\">4</text><text x=\"104\" y=\"199.5\" text-anchor=\"end\" fill=\"#66717f\" font-size=\"9.5\">−3</text><text x=\"104\" y=\"177.5\" text-anchor=\"end\" fill=\"#66717f\" font-size=\"9.5\">−2</text><text x=\"104\" y=\"155.5\" text-anchor=\"end\" fill=\"#66717f\" font-size=\"9.5\">−1</text><text x=\"104\" y=\"111.5\" text-anchor=\"end\" fill=\"#66717f\" font-size=\"9.5\">1</text><text x=\"104\" y=\"89.5\" text-anchor=\"end\" fill=\"#66717f\" font-size=\"9.5\">2</text><text x=\"104\" y=\"67.5\" text-anchor=\"end\" fill=\"#66717f\" font-size=\"9.5\">3</text><text x=\"104\" y=\"45.5\" text-anchor=\"end\" fill=\"#66717f\" font-size=\"9.5\">4</text><text x=\"104\" y=\"23.5\" text-anchor=\"end\" fill=\"#66717f\" font-size=\"9.5\">5</text><line x1=\"66\" y1=\"196\" x2=\"154\" y2=\"20\" stroke=\"#1f5fbf\" stroke-width=\"2\"/><circle cx=\"110\" cy=\"108\" r=\"3.4\" fill=\"#1f5fbf\"/><circle cx=\"132\" cy=\"64\" r=\"3.4\" fill=\"#1f5fbf\"/><path d=\"M110 108H132V64\" fill=\"none\" stroke=\"#b3541e\" stroke-width=\"1.4\"/><text x=\"137\" y=\"92.6\" text-anchor=\"start\" fill=\"#b3541e\" font-size=\"11\" font-weight=\"600\">+2</text><text x=\"121.0\" y=\"120\" text-anchor=\"middle\" fill=\"#b3541e\" font-size=\"11\" font-weight=\"600\">+1</text></g></svg><p class=\"leg\">Droite de la fonction f(x) = 2x + 1</p></div><ul><li><strong>Fonction carré :</strong> f(x) = x². Sa courbe est une parabole, symétrique par rapport à l'axe vertical.</li><li><strong>Résolution graphique :</strong> les solutions de f(x) = g(x) sont les abscisses des points communs aux deux courbes.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> f est affine, f(1) = 5 et f(4) = 14. a = 9 ÷ 3 = 3. Puis 5 = 3 × 1 + b, donc b = 2. f(x) = 3x + 2.</p><p class=\"piege\"><strong>Piège :</strong> toute fonction linéaire est affine (avec b = 0), mais une fonction affine n'est pas toujours linéaire.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Classer en linéaire, affine non linéaire ou ni l'un ni l'autre : 4x, 3x − 7, x² + 1, <span class=\"fr\"><span class=\"n\">x</span><span class=\"d\">2</span></span>.</p>",
       "r": [
        {
         "l": "4x",
         "t": "choix",
         "c": [
          "linéaire",
          "affine non linéaire",
          "ni l'un ni l'autre"
         ],
         "v": 0
        },
        {
         "l": "3x − 7",
         "t": "choix",
         "c": [
          "linéaire",
          "affine non linéaire",
          "ni l'un ni l'autre"
         ],
         "v": 1
        },
        {
         "l": "x² + 1",
         "t": "choix",
         "c": [
          "linéaire",
          "affine non linéaire",
          "ni l'un ni l'autre"
         ],
         "v": 2
        },
        {
         "l": "<span class=\"fr\"><span class=\"n\">x</span><span class=\"d\">2</span></span>",
         "t": "choix",
         "c": [
          "linéaire",
          "affine non linéaire",
          "ni l'un ni l'autre"
         ],
         "v": 0
        }
       ],
       "c": "4x et <span class=\"fr\"><span class=\"n\">x</span><span class=\"d\">2</span></span> sont linéaires. 3x − 7 est affine non linéaire. x² + 1 n'est ni l'un ni l'autre."
      },
      {
       "q": "<p>Donner le coefficient directeur et l'ordonnée à l'origine de f(x) = −3x + 8.</p>",
       "r": [
        {
         "l": "Coefficient directeur",
         "t": "nombre",
         "v": -3
        },
        {
         "l": "Ordonnée à l'origine",
         "t": "nombre",
         "v": 8
        }
       ],
       "c": "−3 et 8."
      },
      {
       "q": "<p>f est linéaire et f(5) = 35. Trouver f(x).</p>",
       "r": [
        {
         "l": "f(x)",
         "t": "litteral",
         "v": "7x"
        }
       ],
       "c": "a = 7, donc f(x) = 7x."
      },
      {
       "q": "<p>f est affine, f(0) = 4 et f(3) = 10. Trouver f(x).</p>",
       "r": [
        {
         "l": "f(x)",
         "t": "litteral",
         "v": "2x+4"
        }
       ],
       "c": "b = 4 et a = 6 ÷ 3 = 2. f(x) = 2x + 4."
      },
      {
       "q": "<p>f est affine, f(2) = 1 et f(6) = −7. Trouver f(x).</p>",
       "r": [
        {
         "l": "f(x)",
         "t": "litteral",
         "v": "-2x+5"
        }
       ],
       "c": "a = −8 ÷ 4 = −2. 1 = −4 + b, donc b = 5. f(x) = −2x + 5."
      },
      {
       "q": "<p>Tracer les droites de f(x) = x + 1 et de g(x) = −x + 5. Lire leur point commun, puis vérifier par le calcul.</p>",
       "r": [
        {
         "l": "Abscisse du point commun",
         "t": "nombre",
         "v": 2
        },
        {
         "l": "Ordonnée du point commun",
         "t": "nombre",
         "v": 3
        }
       ],
       "c": "x + 1 = −x + 5, donc x = 2 et f(2) = 3. Le point commun est (2, 3).",
       "d": 1
      },
      {
       "q": "<p>Quelle fonction linéaire correspond à une baisse de 12 % ?</p>",
       "r": [
        {
         "l": "f(x)",
         "t": "litteral",
         "v": "0.88x",
         "libre": 1
        }
       ],
       "c": "f(x) = 0,88x."
      },
      {
       "q": "<p>Un taxi facture 3 € de prise en charge et 1,80 € par km. Exprimer le prix P(x), puis trouver la distance pour 21 €.</p>",
       "r": [
        {
         "l": "P(x)",
         "t": "litteral",
         "v": "1.8x+3"
        },
        {
         "l": "Distance",
         "t": "nombre",
         "v": 10,
         "u": "km"
        }
       ],
       "c": "P(x) = 1,8x + 3. 1,8x = 18, donc x = 10 km."
      }
     ]
    },
    {
     "id": "3e-m6",
     "t": "6. Théorème de Thalès",
     "cours": "<p>M est sur la droite (AB), N est sur la droite (AC) et (MN) est parallèle à (BC).</p><div class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 310 162\" width=\"310\" height=\"162\" role=\"img\" aria-label=\"Configuration de Thalès dans un triangle\"><g font-family=\"Inter\" font-size=\"12\" fill=\"#1d2733\"><polygon points=\"140,15 20,145 280,145\" fill=\"none\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><line x1=\"80\" y1=\"80\" x2=\"210\" y2=\"80\" stroke=\"#1f5fbf\" stroke-width=\"2\"/><text x=\"140\" y=\"9\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">A</text><text x=\"12\" y=\"155\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">B</text><text x=\"290\" y=\"155\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">C</text><text x=\"68\" y=\"78\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"12\" font-weight=\"600\">M</text><text x=\"222\" y=\"78\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"12\" font-weight=\"600\">N</text><text x=\"150\" y=\"73\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"10.5\">(MN) // (BC)</text></g></svg><p class=\"leg\">Configuration en triangles emboîtés</p></div><ul><li><strong>Théorème :</strong> <span class=\"fr\"><span class=\"n\">AM</span><span class=\"d\">AB</span></span> = <span class=\"fr\"><span class=\"n\">AN</span><span class=\"d\">AC</span></span> = <span class=\"fr\"><span class=\"n\">MN</span><span class=\"d\">BC</span></span>.</li><li><strong>Configuration papillon :</strong> la même égalité s'applique quand A est entre M et B, et entre N et C.</li></ul><div class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 160\" width=\"260\" height=\"160\" role=\"img\" aria-label=\"Configuration de Thalès en papillon\"><g font-family=\"Inter\" font-size=\"12\" fill=\"#1d2733\"><line x1=\"40\" y1=\"25\" x2=\"220\" y2=\"145\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"25\" x2=\"73\" y2=\"145\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"25\" x2=\"200\" y2=\"25\" stroke=\"#1f5fbf\" stroke-width=\"2\"/><line x1=\"73\" y1=\"145\" x2=\"220\" y2=\"145\" stroke=\"#1f5fbf\" stroke-width=\"2\"/><text x=\"30\" y=\"24\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"12\" font-weight=\"600\">M</text><text x=\"212\" y=\"24\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"12\" font-weight=\"600\">N</text><text x=\"232\" y=\"152\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">B</text><text x=\"62\" y=\"152\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">C</text><text x=\"148\" y=\"92\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">A</text></g></svg><p class=\"leg\">Configuration papillon</p></div><ul><li><strong>Réciproque :</strong> si <span class=\"fr\"><span class=\"n\">AM</span><span class=\"d\">AB</span></span> = <span class=\"fr\"><span class=\"n\">AN</span><span class=\"d\">AC</span></span> et si les points A, M, B et A, N, C sont alignés dans le même ordre, alors (MN) est parallèle à (BC).</li><li><strong>Agrandissement ou réduction de rapport k :</strong> les longueurs sont multipliées par k, les aires par k², les volumes par k³.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> AM = 4, AB = 10 et BC = 15. <span class=\"fr\"><span class=\"n\">MN</span><span class=\"d\">15</span></span> = <span class=\"fr\"><span class=\"n\">4</span><span class=\"d\">10</span></span>, donc MN = 15 × 4 ÷ 10 = 6.</p><p class=\"piege\"><strong>Piège :</strong> les rapports partent toujours du sommet commun A. On utilise AM et AB, pas MB.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>(MN) est parallèle à (BC), AM = 3, AB = 9 et AC = 12. Calculer AN.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 4
        }
       ],
       "c": "AN = 12 × 3 ÷ 9 = 4."
      },
      {
       "q": "<p>(MN) est parallèle à (BC), AM = 5, AB = 8 et MN = 7. Calculer BC.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 11.2
        }
       ],
       "c": "BC = 7 × 8 ÷ 5 = 11,2."
      },
      {
       "q": "<p>Papillon : (MN) est parallèle à (BC), AM = 6, AB = 4 et BC = 5. Calculer MN.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 7.5
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">MN</span><span class=\"d\">5</span></span> = <span class=\"fr\"><span class=\"n\">6</span><span class=\"d\">4</span></span>, donc MN = 7,5."
      },
      {
       "q": "<p>A, M, B et A, N, C sont alignés dans le même ordre. AM = 2, AB = 5, AN = 3 et AC = 7,5. Les droites (MN) et (BC) sont-elles parallèles ?</p>",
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
       "c": "<span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">5</span></span> = 0,4 et 3 ÷ 7,5 = 0,4. Oui, d'après la réciproque du théorème de Thalès."
      },
      {
       "q": "<p>Même question avec AM = 4, AB = 7, AN = 5 et AC = 9.</p>",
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
       "c": "4 × 9 = 36 et 5 × 7 = 35. Les rapports sont différents. Non."
      },
      {
       "q": "<p>Un bâton vertical de 1,5 m a une ombre de 2 m. Au même moment, un arbre a une ombre de 16 m. Calculer la hauteur de l'arbre.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 12,
         "u": "m"
        }
       ],
       "c": "Les rayons du Soleil sont parallèles. <span class=\"fr\"><span class=\"n\">h</span><span class=\"d\">1,5</span></span> = <span class=\"fr\"><span class=\"n\">16</span><span class=\"d\">2</span></span>, donc h = 12 m."
      },
      {
       "q": "<p>Une figure d'aire 12 cm² est agrandie avec un rapport 3. Calculer la nouvelle aire.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 108,
         "u": "cm²"
        }
       ],
       "c": "12 × 9 = 108 cm²."
      },
      {
       "q": "<p>Une maquette à l'échelle 1/10 a un volume de 2 dm³. Calculer le volume réel en m³.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 2,
         "u": "m³"
        }
       ],
       "c": "Rapport 10, volumes multipliés par 1000. 2000 dm³ = 2 m³."
      }
     ]
    },
    {
     "id": "3e-m7",
     "t": "7. Trigonométrie",
     "cours": "<p>Dans un triangle rectangle, pour un angle aigu :</p><div class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 330 155\" width=\"330\" height=\"155\" role=\"img\" aria-label=\"Côtés d un triangle rectangle pour la trigonométrie\"><g font-family=\"Inter\" font-size=\"12\" fill=\"#1d2733\"><polygon points=\"30,130 240,130 240,25\" fill=\"none\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><path d=\"M228 130V118H240\" fill=\"none\" stroke=\"#1f5fbf\" stroke-width=\"1.4\"/><path d=\"M70 130A40 40 0 0 0 65.8 112.1\" fill=\"none\" stroke=\"#1f5fbf\" stroke-width=\"2\"/><text x=\"84\" y=\"122\" text-anchor=\"start\" fill=\"#1f5fbf\" font-size=\"10.5\">angle B</text><text x=\"20\" y=\"142\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">B</text><text x=\"250\" y=\"142\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">A</text><text x=\"250\" y=\"22\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">C</text><text x=\"135\" y=\"147\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"12\">côté adjacent</text><text x=\"250\" y=\"82\" text-anchor=\"start\" fill=\"#66717f\" font-size=\"12\">côté opposé</text><text x=\"120\" y=\"70\" text-anchor=\"end\" fill=\"#66717f\" font-size=\"12\">hypoténuse</text></g></svg><p class=\"leg\">Triangle rectangle en A</p></div><ul><li><strong>cosinus</strong> = côté adjacent ÷ hypoténuse</li><li><strong>sinus</strong> = côté opposé ÷ hypoténuse</li><li><strong>tangente</strong> = côté opposé ÷ côté adjacent</li></ul><p>Moyen mnémotechnique : <strong>CAH SOH TOA</strong>.</p><ul><li><strong>Trouver un angle :</strong> on utilise les touches arccos, arcsin ou arctan (notées aussi cos<sup>−1</sup>, sin<sup>−1</sup>, tan<sup>−1</sup>).</li><li><strong>Propriétés :</strong> cos² + sin² = 1 et tan = sin ÷ cos, pour un même angle aigu.</li></ul><div class=\"defile\"><table><thead><tr><th>Angle</th><th>30°</th><th>45°</th><th>60°</th></tr></thead><tbody><tr><td>cos</td><td>≈ 0,866</td><td>≈ 0,707</td><td>0,5</td></tr><tr><td>sin</td><td>0,5</td><td>≈ 0,707</td><td>≈ 0,866</td></tr><tr><td>tan</td><td>≈ 0,577</td><td>1</td><td>≈ 1,732</td></tr></tbody></table></div><p class=\"exemple\"><strong>Exemple.</strong> L'angle B mesure 35° et l'hypoténuse BC = 10 cm. AB = 10 × cos 35° ≈ 8,2 cm et AC = 10 × sin 35° ≈ 5,7 cm.</p><p class=\"piege\"><strong>Piège :</strong> on règle la calculatrice en degrés. Contrôle rapide : cos 60° doit donner 0,5.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>ABC est rectangle en A, AB = 3, AC = 4 et BC = 5. Donner cos, sin et tan de l'angle B.</p>",
       "r": [
        {
         "l": "cos B",
         "t": "nombre",
         "v": 0.6
        },
        {
         "l": "sin B",
         "t": "nombre",
         "v": 0.8
        },
        {
         "l": "tan B",
         "t": "nombre",
         "v": 1.3333333333333333
        }
       ],
       "c": "cos B = <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">5</span></span>, sin B = <span class=\"fr\"><span class=\"n\">4</span><span class=\"d\">5</span></span>, tan B = <span class=\"fr\"><span class=\"n\">4</span><span class=\"d\">3</span></span>."
      },
      {
       "q": "<p>ABC est rectangle en A, BC = 12 cm et l'angle B mesure 40°. Calculer AB au dixième.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 9.2,
         "tol": 0.051,
         "u": "cm"
        }
       ],
       "c": "12 × cos 40° ≈ 9,2 cm."
      },
      {
       "q": "<p>ABC est rectangle en A, AB = 7 cm et l'angle B mesure 55°. Calculer AC au dixième.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 10,
         "tol": 0.051,
         "u": "cm"
        }
       ],
       "c": "7 × tan 55° ≈ 10,0 cm."
      },
      {
       "q": "<p>ABC est rectangle en A, AC = 5 cm et BC = 8 cm. Calculer l'angle B au degré près.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 39,
         "tol": 0.51,
         "u": "°"
        }
       ],
       "c": "sin B = 5 ÷ 8, donc B ≈ 39°."
      },
      {
       "q": "<p>Une rampe de 6 m fait un angle de 5° avec le sol. Quelle hauteur atteint-elle, au centimètre près ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.52,
         "tol": 0.0051,
         "u": "m"
        }
       ],
       "c": "6 × sin 5° ≈ 0,52 m."
      },
      {
       "q": "<p>À 30 m du pied d'une tour, le sommet est vu sous un angle de 52° avec le sol horizontal. Calculer la hauteur, au mètre près, en négligeant la hauteur des yeux.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 38,
         "tol": 0.51,
         "u": "m"
        }
       ],
       "c": "30 × tan 52° ≈ 38 m."
      },
      {
       "q": "<p>Un angle aigu a un cosinus de 0,6. Calculer son sinus sans calculatrice.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.8
        }
       ],
       "c": "sin² = 1 − 0,36 = 0,64, donc sin = 0,8."
      },
      {
       "q": "<p>Une route monte de 8 m pour 100 m horizontaux. Calculer l'angle de la pente au dixième de degré.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 4.6,
         "tol": 0.051,
         "u": "°"
        }
       ],
       "c": "arctan(0,08) ≈ 4,6°."
      }
     ]
    },
    {
     "id": "3e-m8",
     "t": "8. Vecteurs et transformations",
     "cours": "<ul><li><strong>Vecteur AB :</strong> il représente la translation qui transforme A en B. Il a une direction, un sens et une longueur.</li><li><strong>Vecteurs égaux :</strong> les vecteurs AB et DC sont égaux si et seulement si ABCD est un parallélogramme (éventuellement aplati).</li><li><strong>Vecteur opposé :</strong> l'opposé du vecteur AB est le vecteur BA.</li><li><strong>Relation de Chasles :</strong> vecteur AB + vecteur BC = vecteur AC.</li></ul><div class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 270 150\" width=\"270\" height=\"150\" role=\"img\" aria-label=\"Relation de Chasles : AB plus BC égale AC\"><g font-family=\"Inter\" font-size=\"12\" fill=\"#1d2733\"><line x1=\"40\" y1=\"130\" x2=\"151.3\" y2=\"102.2\" stroke=\"#1f5fbf\" stroke-width=\"2\"/><polygon points=\"160,100 152.4,106.5 150.2,97.8\" fill=\"#1f5fbf\" stroke=\"#1f5fbf\" stroke-width=\"0.5\"/><line x1=\"160\" y1=\"100\" x2=\"223.6\" y2=\"36.4\" stroke=\"#b3541e\" stroke-width=\"2\"/><polygon points=\"230,30 226.8,39.5 220.5,33.2\" fill=\"#b3541e\" stroke=\"#b3541e\" stroke-width=\"0.5\"/><line x1=\"40\" y1=\"130\" x2=\"222.0\" y2=\"34.2\" stroke=\"#1d2733\" stroke-width=\"1.6\"/><polygon points=\"230,30 224.1,38.2 219.9,30.2\" fill=\"#1d2733\" stroke=\"#1d2733\" stroke-width=\"0.5\"/><text x=\"32\" y=\"142\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">A</text><text x=\"170\" y=\"114\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">B</text><text x=\"240\" y=\"26\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">C</text><text x=\"105\" y=\"134\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"12\" font-weight=\"600\">AB</text><text x=\"214\" y=\"76\" text-anchor=\"middle\" fill=\"#b3541e\" font-size=\"12\" font-weight=\"600\">BC</text><text x=\"118\" y=\"72\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\" font-weight=\"600\">AC</text></g></svg><p class=\"leg\">Relation de Chasles</p></div><ul><li><strong>Somme :</strong> enchaîner deux translations revient à faire une seule translation, dont le vecteur est la somme.</li></ul><h4>Homothétie</h4><p>L'homothétie de centre O et de rapport k agrandit ou réduit une figure. Si k &gt; 0, l'image est du même côté de O. Si k &lt; 0, elle est de l'autre côté. Les longueurs sont multipliées par la valeur de k sans son signe.</p><p class=\"exemple\"><strong>Exemple.</strong> Vecteur MN + vecteur NP + vecteur PQ = vecteur MQ.</p><p class=\"piege\"><strong>Piège :</strong> pour utiliser la relation de Chasles, la fin du premier vecteur doit être le début du second. De plus, AC est en général plus court que AB + BC.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Simplifier vecteur EF + vecteur FG.</p>",
       "r": [
        {
         "l": "Vecteur",
         "t": "texte",
         "v": [
          "EG"
         ]
        }
       ],
       "c": "Vecteur EG."
      },
      {
       "q": "<p>Simplifier vecteur AB + vecteur BA.</p>",
       "r": [
        {
         "t": "texte",
         "v": [
          "vecteur nul",
          "nul",
          "0"
         ]
        }
       ],
       "c": "Vecteur nul."
      },
      {
       "q": "<p>ABCD est un parallélogramme. Citer un vecteur égal au vecteur AB, puis un vecteur égal au vecteur AD.</p>",
       "r": [
        {
         "l": "Égal au vecteur AB",
         "t": "texte",
         "v": [
          "DC"
         ]
        },
        {
         "l": "Égal au vecteur AD",
         "t": "texte",
         "v": [
          "BC"
         ]
        }
       ],
       "c": "Vecteur DC, puis vecteur BC."
      },
      {
       "q": "<p>ABCD est un parallélogramme. Donner le vecteur égal à vecteur AB + vecteur AD. Justifier.</p>",
       "r": [
        {
         "l": "Vecteur",
         "t": "texte",
         "v": [
          "AC"
         ]
        },
        {
         "l": "Justification",
         "t": "libre"
        }
       ],
       "c": "Vecteur AD = vecteur BC. Donc la somme vaut vecteur AB + vecteur BC = vecteur AC."
      },
      {
       "q": "<p>I est le milieu de [AB]. Que peut-on dire des vecteurs AI et IB ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "ils sont égaux",
          "ils sont opposés",
          "ils sont perpendiculaires"
         ],
         "v": 0
        }
       ],
       "c": "Ils sont égaux."
      },
      {
       "q": "<p>Simplifier vecteur RS + vecteur TR + vecteur ST.</p>",
       "r": [
        {
         "t": "texte",
         "v": [
          "vecteur nul",
          "nul",
          "0"
         ]
        }
       ],
       "c": "Vecteur TR + vecteur RS + vecteur ST = vecteur TT. C'est le vecteur nul."
      },
      {
       "q": "<p>Une homothétie de centre O et de rapport 3 transforme un segment de 4 cm. Quelle est la longueur de l'image ? Et avec un rapport −0,5 ?</p>",
       "r": [
        {
         "l": "Rapport 3",
         "t": "nombre",
         "v": 12,
         "u": "cm"
        },
        {
         "l": "Rapport −0,5",
         "t": "nombre",
         "v": 2,
         "u": "cm"
        }
       ],
       "c": "12 cm, puis 2 cm."
      },
      {
       "q": "<p>Tracer un triangle ABC et un point O. Construire l'image par l'homothétie de centre O et de rapport 2.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "On place A' sur [OA) avec OA' = 2 × OA. On fait de même pour B et C. Les côtés de l'image sont parallèles à ceux du triangle et deux fois plus longs.",
       "d": 1
      }
     ]
    },
    {
     "id": "3e-m9",
     "t": "9. Boules, sections et volumes",
     "cours": "<ul><li><strong>Sphère de rayon R :</strong> ensemble des points à la distance R du centre. <strong>Boule :</strong> la sphère et son intérieur.</li><li><strong>Aire de la sphère :</strong> 4πR². <strong>Volume de la boule :</strong> <span class=\"fr\"><span class=\"n\">4</span><span class=\"d\">3</span></span> × πR³.</li></ul><h4>Sections par un plan</h4><div class=\"defile\"><table><thead><tr><th>Solide</th><th>Plan</th><th>Section</th></tr></thead><tbody><tr><td>Pavé droit</td><td>Parallèle à une face</td><td>Rectangle identique à cette face</td></tr><tr><td>Cylindre</td><td>Parallèle à la base</td><td>Disque identique à la base</td></tr><tr><td>Pyramide ou cône</td><td>Parallèle à la base</td><td>Réduction de la base</td></tr><tr><td>Sphère</td><td>Quelconque, à moins de R du centre</td><td>Cercle</td></tr></tbody></table></div><ul><li><strong>Terre :</strong> un point se repère par sa latitude (nord ou sud de l'équateur) et sa longitude (est ou ouest du méridien de Greenwich).</li></ul><p class=\"exemple\"><strong>Exemple.</strong> Une boule de rayon 5 cm a pour volume <span class=\"fr\"><span class=\"n\">4</span><span class=\"d\">3</span></span> × π × 125 ≈ 523,6 cm³.</p><p class=\"exemple\"><strong>Exemple.</strong> Un cône de volume 270 cm³ est coupé au tiers de sa hauteur depuis le sommet. Le petit cône a pour volume 270 × (<span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">3</span></span>)³ = 10 cm³.</p><p class=\"piege\"><strong>Piège :</strong> réduire les longueurs de moitié divise le volume par 8, et non par 2.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Calculer le volume d'une boule de rayon 6 cm, au cm³ près.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 905,
         "tol": 0.51,
         "u": "cm³"
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">4</span><span class=\"d\">3</span></span> × π × 216 = 288π ≈ 905 cm³."
      },
      {
       "q": "<p>Calculer l'aire d'une sphère de diamètre 10 cm, au dixième.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 314.2,
         "tol": 0.051,
         "u": "cm²"
        }
       ],
       "c": "Rayon 5 cm. 100π ≈ 314,2 cm²."
      },
      {
       "q": "<p>Un pavé de 8 cm sur 5 cm sur 3 cm est coupé par un plan parallèle à la face de 8 cm sur 5 cm. Quelle est la section ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Un rectangle de 8 cm sur 5 cm."
      },
      {
       "q": "<p>Une sphère de rayon 13 cm est coupée par un plan situé à 5 cm du centre. Calculer le rayon du cercle de section.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 12,
         "u": "cm"
        }
       ],
       "c": "r² = 169 − 25 = 144, donc r = 12 cm."
      },
      {
       "q": "<p>Une pyramide de volume 640 cm³ est coupée à mi-hauteur par un plan parallèle à la base. Calculer les volumes de la petite pyramide et de la partie restante.</p>",
       "r": [
        {
         "l": "Petite pyramide",
         "t": "nombre",
         "v": 80,
         "u": "cm³"
        },
        {
         "l": "Partie restante",
         "t": "nombre",
         "v": 560,
         "u": "cm³"
        }
       ],
       "c": "640 ÷ 8 = 80 cm³. Partie restante : 560 cm³."
      },
      {
       "q": "<p>Un verre conique de 9 cm de hauteur et 4 cm de rayon est plein. Calculer son volume au cm³ près.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 151,
         "tol": 0.51,
         "u": "cm³"
        }
       ],
       "c": "16π × 9 ÷ 3 = 48π ≈ 151 cm³."
      },
      {
       "q": "<p>Une bille d'acier de rayon 1 cm a une masse volumique de 7,8 g/cm³. Calculer sa masse au gramme près.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 33,
         "tol": 0.51,
         "u": "g"
        }
       ],
       "c": "V ≈ 4,19 cm³. Masse ≈ 33 g."
      },
      {
       "q": "<p>Prendre 6371 km pour le rayon de la Terre. Calculer la longueur de l'équateur, à la centaine de km près.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 40000,
         "tol": 51,
         "u": "km"
        }
       ],
       "c": "2π × 6371 ≈ 40 000 km."
      }
     ]
    },
    {
     "id": "3e-m10",
     "t": "10. Statistiques : quartiles et boîtes à moustaches",
     "cours": "<ul><li><strong>Effectif cumulé croissant :</strong> nombre de valeurs inférieures ou égales à une valeur donnée.</li><li><strong>Premier quartile Q1 :</strong> plus petite valeur de la série telle qu'au moins 25 % des valeurs lui sont inférieures ou égales.</li><li><strong>Troisième quartile Q3 :</strong> même définition avec 75 %.</li><li><strong>Écart interquartile :</strong> Q3 − Q1. Il mesure la dispersion de la moitié centrale.</li><li><strong>Boîte à moustaches :</strong> elle résume le minimum, Q1, la médiane, Q3 et le maximum.</li></ul><div class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 470 120\" width=\"470\" height=\"120\" role=\"img\" aria-label=\"Boîte à moustaches\"><g font-family=\"Inter\" font-size=\"12\" fill=\"#1d2733\"><line x1=\"30\" y1=\"95\" x2=\"450\" y2=\"95\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><line x1=\"30\" y1=\"91\" x2=\"30\" y2=\"99\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"30\" y=\"113\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"10.5\">0</text><line x1=\"70\" y1=\"91\" x2=\"70\" y2=\"99\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"70\" y=\"113\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"10.5\">2</text><line x1=\"110\" y1=\"91\" x2=\"110\" y2=\"99\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"110\" y=\"113\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"10.5\">4</text><line x1=\"150\" y1=\"91\" x2=\"150\" y2=\"99\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"150\" y=\"113\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"10.5\">6</text><line x1=\"190\" y1=\"91\" x2=\"190\" y2=\"99\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"190\" y=\"113\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"10.5\">8</text><line x1=\"230\" y1=\"91\" x2=\"230\" y2=\"99\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"230\" y=\"113\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"10.5\">10</text><line x1=\"270\" y1=\"91\" x2=\"270\" y2=\"99\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"270\" y=\"113\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"10.5\">12</text><line x1=\"310\" y1=\"91\" x2=\"310\" y2=\"99\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"310\" y=\"113\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"10.5\">14</text><line x1=\"350\" y1=\"91\" x2=\"350\" y2=\"99\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"350\" y=\"113\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"10.5\">16</text><line x1=\"390\" y1=\"91\" x2=\"390\" y2=\"99\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"390\" y=\"113\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"10.5\">18</text><line x1=\"430\" y1=\"91\" x2=\"430\" y2=\"99\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"430\" y=\"113\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"10.5\">20</text><rect x=\"190\" y=\"35\" width=\"120\" height=\"36\" fill=\"#dbe7f8\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><line x1=\"250\" y1=\"35\" x2=\"250\" y2=\"71\" stroke=\"#1f5fbf\" stroke-width=\"2.4\"/><line x1=\"110\" y1=\"53\" x2=\"190\" y2=\"53\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><line x1=\"310\" y1=\"53\" x2=\"390\" y2=\"53\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><line x1=\"110\" y1=\"44\" x2=\"110\" y2=\"62\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><line x1=\"390\" y1=\"44\" x2=\"390\" y2=\"62\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"110\" y=\"26\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"10.5\">minimum</text><text x=\"190\" y=\"26\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"10.5\">Q1</text><text x=\"250\" y=\"26\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"10.5\">médiane</text><text x=\"310\" y=\"26\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"10.5\">Q3</text><text x=\"390\" y=\"26\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"10.5\">maximum</text></g></svg><p class=\"leg\">Boîte à moustaches</p></div><p class=\"exemple\"><strong>Exemple.</strong> Série rangée de 12 valeurs : 3, 5, 6, 8, 9, 10, 12, 13, 15, 16, 18, 20. 12 × 0,25 = 3, donc Q1 est la 3e valeur : 6. 12 × 0,75 = 9, donc Q3 est la 9e : 15. La médiane est (10 + 12) ÷ 2 = 11.</p><p class=\"piege\"><strong>Piège :</strong> si le calcul du rang ne donne pas un entier, on arrondit au rang supérieur. Avec 10 valeurs, 2,5 donne le 3e rang.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Sur la figure du cours, lire le minimum, Q1, la médiane, Q3 et le maximum.</p>",
       "r": [
        {
         "l": "Minimum",
         "t": "nombre",
         "v": 4
        },
        {
         "l": "Q1",
         "t": "nombre",
         "v": 8
        },
        {
         "l": "Médiane",
         "t": "nombre",
         "v": 11
        },
        {
         "l": "Q3",
         "t": "nombre",
         "v": 14
        },
        {
         "l": "Maximum",
         "t": "nombre",
         "v": 18
        }
       ],
       "c": "4, 8, 11, 14 et 18."
      },
      {
       "q": "<p>Sur cette figure, calculer l'étendue et l'écart interquartile.</p>",
       "r": [
        {
         "l": "Étendue",
         "t": "nombre",
         "v": 14
        },
        {
         "l": "Écart interquartile",
         "t": "nombre",
         "v": 6
        }
       ],
       "c": "14, puis 6."
      },
      {
       "q": "<p>Série : 2, 4, 4, 5, 7, 8, 9, 11. Donner la médiane, Q1 et Q3.</p>",
       "r": [
        {
         "l": "Médiane",
         "t": "nombre",
         "v": 6
        },
        {
         "l": "Q1",
         "t": "nombre",
         "v": 4
        },
        {
         "l": "Q3",
         "t": "nombre",
         "v": 8
        }
       ],
       "c": "Médiane (5 + 7) ÷ 2 = 6. Q1 : 2e valeur, 4. Q3 : 6e valeur, 8."
      },
      {
       "q": "<p>Série de 10 valeurs : 1, 3, 4, 6, 7, 8, 10, 12, 13, 15. Donner Q1 et Q3.</p>",
       "r": [
        {
         "l": "Q1",
         "t": "nombre",
         "v": 4
        },
        {
         "l": "Q3",
         "t": "nombre",
         "v": 12
        }
       ],
       "c": "Rang 2,5 donc 3e valeur : Q1 = 4. Rang 7,5 donc 8e valeur : Q3 = 12."
      },
      {
       "q": "<p>Valeurs 0, 1, 2, 3 avec les effectifs 4, 9, 5, 2. Donner les effectifs cumulés croissants, puis la médiane.</p>",
       "r": [
        {
         "l": "Effectifs cumulés",
         "t": "liste",
         "v": [
          4,
          13,
          18,
          20
         ],
         "ordre": 1
        },
        {
         "l": "Médiane",
         "t": "nombre",
         "v": 1
        }
       ],
       "c": "4, 13, 18 et 20. Les 10e et 11e valeurs sont 1, donc la médiane est 1."
      },
      {
       "q": "<p>Avec les données de l'exercice 5, calculer la moyenne.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 1.25
        }
       ],
       "c": "(0 + 9 + 10 + 6) ÷ 20 = 25 ÷ 20 = 1,25."
      },
      {
       "q": "<p>Machine A : médiane 50, écart interquartile 2. Machine B : médiane 50, écart interquartile 9. Laquelle est la plus régulière ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "la machine A",
          "la machine B"
         ],
         "v": 0
        }
       ],
       "c": "La machine A."
      },
      {
       "q": "<p>Tracer la boîte à moustaches de la série de l'exercice 3.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Minimum 2, Q1 = 4, médiane 6, Q3 = 8, maximum 11, sur un axe gradué.",
       "d": 1
      }
     ]
    },
    {
     "id": "3e-m11",
     "t": "11. Probabilités",
     "cours": "<ul><li><strong>Relation générale :</strong> P(A ∪ B) + P(A ∩ B) = P(A) + P(B).</li><li><strong>Donc :</strong> P(A ∪ B) = P(A) + P(B) − P(A ∩ B).</li><li><strong>Arbre pondéré :</strong> les probabilités des branches partant d'un même nœud ont pour somme 1. Le long d'un chemin, on multiplie les probabilités. Pour plusieurs chemins, on additionne les résultats.</li><li><strong>Simulation :</strong> répéter une expérience par ordinateur permet d'estimer une probabilité avec la fréquence observée.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> Dans un groupe, 60 % parlent anglais, 30 % espagnol et 20 % les deux. P(anglais ou espagnol) = 0,6 + 0,3 − 0,2 = 0,7.</p><p class=\"exemple\"><strong>Exemple.</strong> Une urne contient 3 boules rouges et 2 vertes. Deux tirages <strong>sans remise</strong> : P(deux rouges) = <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">5</span></span> × <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">4</span></span> = <span class=\"fr\"><span class=\"n\">6</span><span class=\"d\">20</span></span> = <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">10</span></span>.</p><p class=\"piege\"><strong>Piège :</strong> sans remise, les probabilités du second tirage changent. Avec remise, elles restent identiques.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>P(A) = 0,5, P(B) = 0,4 et P(A ∩ B) = 0,15. Calculer P(A ∪ B).</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.75
        }
       ],
       "c": "0,5 + 0,4 − 0,15 = 0,75."
      },
      {
       "q": "<p>P(A) = 0,45, P(B) = 0,35 et P(A ∪ B) = 0,7. Calculer P(A ∩ B).</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.1
        }
       ],
       "c": "0,45 + 0,35 − 0,7 = 0,1."
      },
      {
       "q": "<p>Une carte est tirée dans un jeu de 32 cartes. Quelle est la probabilité d'obtenir un roi ou un cœur ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.34375
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">4</span><span class=\"d\">32</span></span> + <span class=\"fr\"><span class=\"n\">8</span><span class=\"d\">32</span></span> − <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">32</span></span> = <span class=\"fr\"><span class=\"n\">11</span><span class=\"d\">32</span></span>."
      },
      {
       "q": "<p>Une urne contient 4 boules rouges et 6 bleues. Deux tirages avec remise. Calculer P(deux rouges).</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.16
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">4</span><span class=\"d\">10</span></span> × <span class=\"fr\"><span class=\"n\">4</span><span class=\"d\">10</span></span> = <span class=\"fr\"><span class=\"n\">16</span><span class=\"d\">100</span></span> = 0,16."
      },
      {
       "q": "<p>Même question sans remise.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.13333333333333333
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">4</span><span class=\"d\">10</span></span> × <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">9</span></span> = <span class=\"fr\"><span class=\"n\">12</span><span class=\"d\">90</span></span> = <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">15</span></span>."
      },
      {
       "q": "<p>Une pièce est lancée 3 fois. Calculer la probabilité d'obtenir au moins un « face ».</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.875
        }
       ],
       "c": "1 − (<span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">2</span></span>)³ = <span class=\"fr\"><span class=\"n\">7</span><span class=\"d\">8</span></span>."
      },
      {
       "q": "<p>Une machine produit 2 % de pièces défectueuses. Deux pièces sont prélevées, de façon indépendante. Calculer la probabilité qu'aucune ne soit défectueuse.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.9604
        }
       ],
       "c": "0,98 × 0,98 = 0,9604."
      },
      {
       "q": "<p>Une simulation de 10 000 essais donne 1662 succès. Estimer la probabilité et proposer une fraction simple proche.</p>",
       "r": [
        {
         "l": "Probabilité estimée",
         "t": "nombre",
         "v": 0.166,
         "tol": 0.0011,
         "dec": 1
        },
        {
         "l": "Fraction simple proche",
         "t": "nombre",
         "v": 0.16666666666666666
        }
       ],
       "c": "Environ 0,166, proche de <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">6</span></span>."
      }
     ]
    },
    {
     "id": "3e-m12",
     "t": "12. Algorithmique et premiers pas en Python",
     "cours": "<p>Python est un langage de programmation gratuit, disponible sur <a href=\"https://www.python.org\">python.org</a>.</p><div class=\"defile\"><table><thead><tr><th>Idée</th><th>En Python</th></tr></thead><tbody><tr><td>Mettre x à 5</td><td><code>x = 5</code></td></tr><tr><td>Afficher</td><td><code>print(x)</code></td></tr><tr><td>Demander un entier</td><td><code>n = int(input(\"Nombre : \"))</code></td></tr><tr><td>Carré, reste, égalité</td><td><code>x**2</code>, <code>x % 3</code>, <code>x == 5</code></td></tr><tr><td>Répéter 4 fois</td><td><code>for i in range(4):</code></td></tr><tr><td>Tant que</td><td><code>while x &lt; 100:</code></td></tr><tr><td>Conditions composées</td><td><code>and</code>, <code>or</code>, <code>not</code></td></tr></tbody></table></div><p>Le décalage à droite (4 espaces) indique les instructions contenues dans la boucle ou la condition.</p><pre>capital = 1000\nannees = 0\nwhile capital &lt; 1200:\n    capital = capital * 1.05\n    annees = annees + 1\nprint(annees)</pre><p class=\"exemple\"><strong>Exemple.</strong> Ce programme compte les années pour qu'un capital de 1000 €, augmenté de 5 % par an, atteigne au moins 1200 €. Valeurs : 1050, 1102,50, 1157,63, puis 1215,51. Il affiche 4.</p><p class=\"exemple\"><strong>Exemple.</strong> Une fonction se définit ainsi :</p><pre>def f(x):\n    return 3*x + 2\n\nprint(f(4))</pre><p>Le programme affiche 14.</p><p class=\"piege\"><strong>Piège :</strong> <code>=</code> affecte une valeur, <code>==</code> teste une égalité. En Python, la virgule décimale s'écrit avec un point. Une boucle « tant que » dont la condition reste vraie ne s'arrête jamais.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Que valent a et b après <code>a = 4</code>, puis <code>b = a + 3</code>, puis <code>a = b * 2</code> ?</p>",
       "r": [
        {
         "l": "a",
         "t": "nombre",
         "v": 14
        },
        {
         "l": "b",
         "t": "nombre",
         "v": 7
        }
       ],
       "c": "a vaut 14 et b vaut 7."
      },
      {
       "q": "<p>Combien de fois <code>for i in range(6):</code> répète-t-elle ses instructions ? Quelles valeurs prend i ?</p>",
       "r": [
        {
         "l": "Nombre de répétitions",
         "t": "nombre",
         "v": 6
        },
        {
         "l": "Valeurs de i",
         "t": "liste",
         "v": [
          0,
          1,
          2,
          3,
          4,
          5
         ]
        }
       ],
       "c": "6 fois. i prend les valeurs 0, 1, 2, 3, 4 et 5."
      },
      {
       "q": "<p>Que vaut <code>17 % 5</code> ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 2
        }
       ],
       "c": "2, le reste de la division de 17 par 5."
      },
      {
       "q": "<p>Écrire un programme qui demande un entier et affiche « pair » ou « impair ».</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "<code>n = int(input())</code>, puis <code>if n % 2 == 0:</code> avec <code>print(\"pair\")</code>, puis <code>else:</code> avec <code>print(\"impair\")</code>."
      },
      {
       "q": "<p>Écrire une condition vraie quand x est compris entre 10 et 20 inclus.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "<code>x &gt;= 10 and x &lt;= 20</code>"
      },
      {
       "q": "<p>Écrire un programme qui calcule la somme des entiers de 1 à 100. Donner le résultat attendu.</p>",
       "r": [
        {
         "l": "Programme",
         "t": "libre"
        },
        {
         "l": "Résultat",
         "t": "nombre",
         "v": 5050
        }
       ],
       "c": "<code>s = 0</code>, puis <code>for i in range(1, 101):</code> avec <code>s = s + i</code>, puis <code>print(s)</code>. Résultat : 5050."
      },
      {
       "q": "<p>Que fait ce programme, et qu'affiche-t-il : <code>n = 1</code>, puis <code>while n &lt; 50:</code> avec l'instruction <code>n = n * 2</code>, puis <code>print(n)</code> ?</p>",
       "r": [
        {
         "l": "Rôle du programme",
         "t": "libre"
        },
        {
         "l": "Affichage",
         "t": "nombre",
         "v": 64
        }
       ],
       "c": "Il double n tant que n est inférieur à 50. Valeurs : 2, 4, 8, 16, 32, 64. Il affiche 64."
      },
      {
       "q": "<p>Écrire une fonction <code>aire(r)</code> qui renvoie l'aire d'un disque, avec 3,14159 pour π.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "<code>def aire(r):</code> avec <code>return 3.14159 * r**2</code>."
      }
     ]
    },
    {
     "id": "3e-m13",
     "t": "Évaluation finale de maths, sur 20",
     "cours": "",
     "pre": "<p>2 points par question. Objectif : 15 sur 20 avant de passer au lycée.</p>",
     "ex": [
      {
       "q": "<p>Développer et réduire (2x − 5)² − 4x².</p>",
       "r": [
        {
         "t": "litteral",
         "v": "-20x+25"
        }
       ],
       "c": "4x² − 20x + 25 − 4x² = −20x + 25."
      },
      {
       "q": "<p>Factoriser 25x² − 64.</p>",
       "r": [
        {
         "t": "litteral",
         "v": "(5x+8)(5x-8)"
        }
       ],
       "c": "(5x + 8)(5x − 8)."
      },
      {
       "q": "<p>Résoudre (x + 7)(4x − 10) = 0.</p>",
       "r": [
        {
         "l": "Les solutions",
         "t": "liste",
         "v": [
          -7,
          2.5
         ]
        }
       ],
       "c": "−7 et 2,5."
      },
      {
       "q": "<p>Résoudre 3x + 8 ≥ 5x − 6.</p>",
       "r": [
        {
         "l": "x …",
         "t": "choix",
         "c": [
          "&lt;",
          "&gt;",
          "≤",
          "≥"
         ],
         "v": 2
        },
        {
         "l": "Nombre",
         "t": "nombre",
         "v": 7
        }
       ],
       "c": "−2x ≥ −14, donc x ≤ 7."
      },
      {
       "q": "<p>f est affine, f(1) = 7 et f(5) = −1. Trouver f(x).</p>",
       "r": [
        {
         "l": "f(x)",
         "t": "litteral",
         "v": "-2x+9"
        }
       ],
       "c": "a = −8 ÷ 4 = −2 et b = 9. f(x) = −2x + 9."
      },
      {
       "q": "<p>(MN) est parallèle à (BC), AM = 6, AB = 15 et AC = 20. Calculer AN.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 8
        }
       ],
       "c": "AN = 20 × 6 ÷ 15 = 8."
      },
      {
       "q": "<p>ABC est rectangle en A, AB = 9 cm et l'angle B mesure 38°. Calculer BC au dixième.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 11.4,
         "tol": 0.051,
         "u": "cm"
        }
       ],
       "c": "BC = 9 ÷ cos 38° ≈ 11,4 cm."
      },
      {
       "q": "<p>Calculer le volume d'une boule de diamètre 9 cm, au cm³ près.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 382,
         "tol": 0.51,
         "u": "cm³"
        }
       ],
       "c": "Rayon 4,5 cm. <span class=\"fr\"><span class=\"n\">4</span><span class=\"d\">3</span></span> × π × 91,125 = 121,5π ≈ 382 cm³."
      },
      {
       "q": "<p>Série : 5, 7, 8, 8, 10, 12, 13, 17. Donner la médiane, Q1 et Q3.</p>",
       "r": [
        {
         "l": "Médiane",
         "t": "nombre",
         "v": 9
        },
        {
         "l": "Q1",
         "t": "nombre",
         "v": 7
        },
        {
         "l": "Q3",
         "t": "nombre",
         "v": 12
        }
       ],
       "c": "Médiane 9. Q1 = 7 (2e valeur). Q3 = 12 (6e valeur)."
      },
      {
       "q": "<p>Une urne contient 5 boules noires et 3 blanches. Deux tirages sans remise. Calculer P(deux noires).</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.35714285714285715
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">8</span></span> × <span class=\"fr\"><span class=\"n\">4</span><span class=\"d\">7</span></span> = <span class=\"fr\"><span class=\"n\">20</span><span class=\"d\">56</span></span> = <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">14</span></span>."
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
     "id": "3e-p1",
     "t": "1. Structure de l'atome et ions",
     "cours": "<ul><li><strong>Atome :</strong> un noyau chargé positivement, entouré d'électrons chargés négativement.</li><li><strong>Noyau :</strong> il contient des <strong>protons</strong> (charge +) et des <strong>neutrons</strong> (sans charge). Ces particules s'appellent des nucléons.</li><li><strong>Neutralité :</strong> un atome a autant d'électrons que de protons.</li><li><strong>Numéro atomique Z :</strong> nombre de protons. <strong>Nombre de masse A :</strong> nombre de nucléons. Neutrons = A − Z.</li></ul><div class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 160\" width=\"380\" height=\"160\" role=\"img\" aria-label=\"Modèle simplifié d un atome\"><g font-family=\"Inter\" font-size=\"12\" fill=\"#1d2733\"><ellipse cx=\"130\" cy=\"80\" rx=\"100\" ry=\"34\" transform=\"rotate(30 130 80)\" fill=\"none\" stroke=\"#66717f\" stroke-width=\"1.1\"/><ellipse cx=\"130\" cy=\"80\" rx=\"100\" ry=\"34\" transform=\"rotate(150 130 80)\" fill=\"none\" stroke=\"#66717f\" stroke-width=\"1.1\"/><circle cx=\"130\" cy=\"80\" r=\"9\" fill=\"#b3541e\"/><circle cx=\"43\" cy=\"30\" r=\"4.5\" fill=\"#1f5fbf\"/><circle cx=\"217\" cy=\"30\" r=\"4.5\" fill=\"#1f5fbf\"/><circle cx=\"217\" cy=\"130\" r=\"4.5\" fill=\"#1f5fbf\"/><text x=\"250\" y=\"34\" text-anchor=\"start\" fill=\"#1f5fbf\" font-size=\"12\">électron (charge −)</text><text x=\"250\" y=\"84\" text-anchor=\"start\" fill=\"#b3541e\" font-size=\"12\">noyau (charge +)</text><line x1=\"142\" y1=\"80\" x2=\"246\" y2=\"80\" stroke=\"#66717f\" stroke-width=\"0.8\"/></g></svg><p class=\"leg\">Modèle simplifié, échelle non respectée</p></div><ul><li><strong>Ordres de grandeur :</strong> atome 10<sup>−10</sup> m, noyau 10<sup>−15</sup> m. L'atome est environ 100 000 fois plus grand que son noyau.</li><li><strong>Ion :</strong> atome ou groupe d'atomes ayant gagné ou perdu des électrons. <strong>Cation :</strong> ion positif, comme Na<sup>+</sup>. <strong>Anion :</strong> ion négatif, comme Cl<sup>−</sup>.</li></ul><div class=\"defile\"><table><thead><tr><th>Ion</th><th>Formule</th></tr></thead><tbody><tr><td>Sodium</td><td>Na<sup>+</sup></td></tr><tr><td>Chlorure</td><td>Cl<sup>−</sup></td></tr><tr><td>Cuivre II</td><td>Cu<sup>2+</sup></td></tr><tr><td>Fer II</td><td>Fe<sup>2+</sup></td></tr><tr><td>Fer III</td><td>Fe<sup>3+</sup></td></tr></tbody></table></div><p class=\"exemple\"><strong>Exemple.</strong> L'atome d'aluminium a Z = 13 et A = 27 : 13 protons, 14 neutrons et 13 électrons. L'ion Al<sup>3+</sup> a perdu 3 électrons, il en a 10.</p><p class=\"piege\"><strong>Piège :</strong> un ion positif a perdu des électrons. Il n'a pas gagné de protons, le noyau ne change pas dans une réaction chimique.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Un atome de carbone a Z = 6 et A = 12. Donner les nombres de protons, neutrons et électrons.</p>",
       "r": [
        {
         "l": "Protons",
         "t": "nombre",
         "v": 6
        },
        {
         "l": "Neutrons",
         "t": "nombre",
         "v": 6
        },
        {
         "l": "Électrons",
         "t": "nombre",
         "v": 6
        }
       ],
       "c": "6 protons, 6 neutrons et 6 électrons."
      },
      {
       "q": "<p>L'uranium 235 a Z = 92. Combien de neutrons contient son noyau ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 143
        }
       ],
       "c": "235 − 92 = 143."
      },
      {
       "q": "<p>L'ion Cl<sup>−</sup> vient de l'atome de chlore (Z = 17). Combien a-t-il d'électrons ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 18
        }
       ],
       "c": "18."
      },
      {
       "q": "<p>L'ion Cu<sup>2+</sup> vient du cuivre (Z = 29). Combien a-t-il d'électrons ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 27
        }
       ],
       "c": "27."
      },
      {
       "q": "<p>L'atome a-t-il gagné ou perdu des électrons pour former Fe<sup>3+</sup> ? Combien ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "gagné",
          "perdu"
         ],
         "v": 1
        },
        {
         "l": "Nombre d'électrons",
         "t": "nombre",
         "v": 3
        }
       ],
       "c": "Perdu 3 électrons."
      },
      {
       "q": "<p>Si le noyau mesurait 1 cm, quelle serait la taille de l'atome ? Répondre en mètres.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 1000,
         "u": "m"
        }
       ],
       "c": "100 000 cm = 1000 m, soit 1 km."
      },
      {
       "q": "<p>Quelle solution contient des ions Na<sup>+</sup> et Cl<sup>−</sup> en quantités égales ? Est-elle électriquement neutre ?</p>",
       "r": [
        {
         "l": "Solution",
         "t": "texte",
         "v": [
          "eau salée",
          "chlorure de sodium"
         ]
        },
        {
         "l": "Électriquement neutre",
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 0
        }
       ],
       "c": "L'eau salée (chlorure de sodium). Oui, toute solution est neutre."
      }
     ]
    },
    {
     "id": "3e-p2",
     "t": "2. Acides, bases et réactions chimiques",
     "cours": "<ul><li><strong>Solution acide :</strong> pH &lt; 7, davantage d'ions hydrogène H<sup>+</sup> que d'ions hydroxyde HO<sup>−</sup>.</li><li><strong>Solution neutre :</strong> pH = 7, autant d'ions H<sup>+</sup> que HO<sup>−</sup>.</li><li><strong>Solution basique :</strong> pH &gt; 7, davantage d'ions HO<sup>−</sup> que H<sup>+</sup>.</li><li><strong>Diluer :</strong> ajouter de l'eau rapproche le pH de 7.</li><li><strong>Réaction acide-base :</strong> H<sup>+</sup> + HO<sup>−</sup> → H<sub>2</sub>O. Elle libère de la chaleur.</li><li><strong>Réaction acide-métal :</strong> l'acide chlorhydrique attaque le fer et le zinc. Il se forme du dihydrogène et des ions métalliques. Il n'attaque pas le cuivre.</li></ul><p>Bilan avec le fer : Fe + 2 H<sup>+</sup> → Fe<sup>2+</sup> + H<sub>2</sub>.</p><ul><li><strong>Équation équilibrée :</strong> mêmes atomes et même charge totale de chaque côté.</li><li><strong>Test du dihydrogène :</strong> il détone à l'approche d'une flamme.</li></ul><div class=\"defile\"><table><thead><tr><th>Ion testé</th><th>Réactif</th><th>Précipité</th></tr></thead><tbody><tr><td>Cu<sup>2+</sup></td><td>Soude</td><td>Bleu</td></tr><tr><td>Fe<sup>2+</sup></td><td>Soude</td><td>Vert</td></tr><tr><td>Fe<sup>3+</sup></td><td>Soude</td><td>Rouille</td></tr><tr><td>Cl<sup>−</sup></td><td>Nitrate d'argent</td><td>Blanc, noircit à la lumière</td></tr></tbody></table></div><p class=\"exemple\"><strong>Exemple.</strong> Fe + 2 H<sup>+</sup> → Fe<sup>2+</sup> + H<sub>2</sub>. Charge à gauche : 2+. À droite : 2+. L'équation est équilibrée.</p><p class=\"piege\"><strong>Sécurité :</strong> acides et bases concentrés brûlent la peau et les yeux. On porte gants et lunettes. On verse l'acide dans l'eau, jamais l'inverse. Ces expériences se font en laboratoire encadré, pas à la maison.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Une solution contient plus d'ions HO<sup>−</sup> que d'ions H<sup>+</sup>. Que peut-on dire de son pH ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "inférieur à 7",
          "égal à 7",
          "supérieur à 7"
         ],
         "v": 2
        }
       ],
       "c": "Il est supérieur à 7. La solution est basique."
      },
      {
       "q": "<p>Une solution de pH 2 est diluée. Comment évolue son pH ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "il diminue",
          "il augmente vers 7",
          "il ne change pas"
         ],
         "v": 1
        }
       ],
       "c": "Il augmente et se rapproche de 7."
      },
      {
       "q": "<p>Citer les produits de la réaction entre l'acide chlorhydrique et le zinc.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Du dihydrogène et des ions zinc Zn<sup>2+</sup>."
      },
      {
       "q": "<p>Équilibrer : Zn + … H<sup>+</sup> → Zn<sup>2+</sup> + H<sub>2</sub>.</p>",
       "r": [
        {
         "l": "Devant H<sup>+</sup>",
         "t": "nombre",
         "v": 2
        }
       ],
       "c": "Zn + 2 H<sup>+</sup> → Zn<sup>2+</sup> + H<sub>2</sub>."
      },
      {
       "q": "<p>Une solution donne un précipité vert avec la soude et blanc avec le nitrate d'argent. Quels ions contient-elle ?</p>",
       "r": [
        {
         "l": "Précipité vert avec la soude",
         "t": "choix",
         "c": [
          "Fe<sup>2+</sup>",
          "Fe<sup>3+</sup>",
          "Cu<sup>2+</sup>",
          "Zn<sup>2+</sup>"
         ],
         "v": 0
        },
        {
         "l": "Précipité blanc avec le nitrate d'argent",
         "t": "choix",
         "c": [
          "Na<sup>+</sup>",
          "Cl<sup>−</sup>",
          "H<sup>+</sup>"
         ],
         "v": 1
        }
       ],
       "c": "Fe<sup>2+</sup> et Cl<sup>−</sup>."
      },
      {
       "q": "<p>Vérifier que l'équation 2 Al + 6 H<sup>+</sup> → 2 Al<sup>3+</sup> + 3 H<sub>2</sub> est équilibrée en atomes et en charges.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Atomes : 2 Al et 6 H de chaque côté. Charges : 6+ de chaque côté. Oui."
      },
      {
       "q": "<p>Pourquoi ne pas conserver un produit acide dans un récipient en fer ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "L'acide attaque le fer, perce le récipient et dégage du dihydrogène, gaz inflammable."
      }
     ]
    },
    {
     "id": "3e-p3",
     "t": "3. Gravitation et poids",
     "cours": "<ul><li><strong>Gravitation :</strong> deux objets ayant une masse s'attirent. Les deux forces ont la même valeur et des sens opposés.</li></ul><p>F = G × <span class=\"fr\"><span class=\"n\">m<sub>1</sub> × m<sub>2</sub></span><span class=\"d\">d²</span></span></p><ul><li>F en newtons, masses en kg, distance d entre les centres en mètres.</li><li>G = 6,67 × 10<sup>−11</sup> N·m²/kg².</li><li>Si d double, F est divisée par 4. Si une masse double, F double.</li><li><strong>Poids :</strong> P = m × g. Il correspond en première approximation à la force de gravitation de l'astre sur l'objet.</li><li><strong>Satellites et planètes :</strong> la gravitation courbe leur trajectoire et les maintient en orbite.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> Terre : masse 5,97 × 10<sup>24</sup> kg, rayon 6,37 × 10<sup>6</sup> m. Pour 1 kg à la surface : F = 6,67 × 10<sup>−11</sup> × 5,97 × 10<sup>24</sup> ÷ (6,37 × 10<sup>6</sup>)² ≈ 9,8 N.</p><p class=\"piege\"><strong>Piège :</strong> la distance se mesure entre les centres. Pour un satellite, on ajoute le rayon de la Terre à l'altitude. La distance est au carré.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>La distance entre deux astres est multipliée par 3. Comment évolue la force ?</p>",
       "r": [
        {
         "l": "Elle est divisée par",
         "t": "nombre",
         "v": 9
        }
       ],
       "c": "Elle est divisée par 9."
      },
      {
       "q": "<p>La Terre attire la Lune avec une force d'environ 2 × 10<sup>20</sup> N. Avec quelle force la Lune attire-t-elle la Terre ?</p>",
       "r": [
        {
         "t": "nombre",
         "sci": 1,
         "a": 2,
         "e": 20,
         "u": "N"
        }
       ],
       "c": "La même valeur, 2 × 10<sup>20</sup> N, en sens opposé."
      },
      {
       "q": "<p>Calculer le poids sur Terre d'une personne de 75 kg (g = 9,8 N/kg).</p>",
       "r": [
        {
         "t": "nombre",
         "v": 735,
         "u": "N"
        }
       ],
       "c": "735 N."
      },
      {
       "q": "<p>Un satellite est à 400 km d'altitude. À quelle distance du centre de la Terre se trouve-t-il (rayon 6370 km) ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 6770,
         "u": "km"
        }
       ],
       "c": "6770 km."
      },
      {
       "q": "<p>Calculer la force entre deux personnes de 70 kg distantes de 1 m. Commenter.</p>",
       "r": [
        {
         "l": "Force",
         "t": "nombre",
         "sci": 1,
         "a": 3.3,
         "e": -7,
         "tol": 0.04,
         "u": "N"
        },
        {
         "l": "Commentaire",
         "t": "libre"
        }
       ],
       "c": "6,67 × 10<sup>−11</sup> × 4900 ≈ 3,3 × 10<sup>−7</sup> N. Force bien trop faible pour être ressentie."
      },
      {
       "q": "<p>Un astronaute a un poids de 128 N sur la Lune (g = 1,6 N/kg). Calculer sa masse, puis son poids sur Terre.</p>",
       "r": [
        {
         "l": "Masse",
         "t": "nombre",
         "v": 80,
         "u": "kg"
        },
        {
         "l": "Poids sur Terre",
         "t": "nombre",
         "v": 784,
         "u": "N"
        }
       ],
       "c": "128 ÷ 1,6 = 80 kg. Poids sur Terre : 80 × 9,8 = 784 N."
      },
      {
       "q": "<p>Calculer la force exercée par la Terre (5,97 × 10<sup>24</sup> kg) sur la Lune (7,35 × 10<sup>22</sup> kg), à 3,84 × 10<sup>8</sup> m.</p>",
       "r": [
        {
         "t": "nombre",
         "sci": 1,
         "a": 2,
         "e": 20,
         "tol": 0.03,
         "u": "N"
        }
       ],
       "c": "Environ 2,0 × 10<sup>20</sup> N."
      }
     ]
    },
    {
     "id": "3e-p4",
     "t": "4. Énergie cinétique, potentielle et conservation",
     "cours": "<ul><li><strong>Énergie cinétique :</strong> Ec = ½ × m × v². Ec en joules, m en kg, v en m/s.</li><li>Si la vitesse double, l'énergie cinétique est multipliée par 4.</li><li><strong>Énergie potentielle de position :</strong> elle augmente avec l'altitude. Près du sol, Ep = m × g × h.</li><li><strong>Énergie mécanique :</strong> Em = Ec + Ep. Sans frottement, elle se conserve.</li><li><strong>Avec frottements :</strong> une partie est convertie en énergie thermique. L'énergie totale se conserve toujours.</li><li><strong>Rendement :</strong> énergie utile ÷ énergie reçue.</li></ul><h4>Production d'électricité</h4><div class=\"defile\"><table><thead><tr><th>Centrale</th><th>Source</th><th>Renouvelable</th></tr></thead><tbody><tr><td>Éolienne</td><td>Vent (énergie cinétique)</td><td>Oui</td></tr><tr><td>Hydraulique</td><td>Eau en hauteur (énergie potentielle)</td><td>Oui</td></tr><tr><td>Thermique à gaz</td><td>Énergie chimique</td><td>Non</td></tr><tr><td>Nucléaire</td><td>Énergie nucléaire de l'uranium</td><td>Non</td></tr></tbody></table></div><p>Dans la plupart des centrales, une turbine entraîne un alternateur, qui convertit l'énergie cinétique en énergie électrique.</p><p class=\"exemple\"><strong>Exemple.</strong> Une voiture de 1000 kg roule à 72 km/h, soit 20 m/s. Ec = 0,5 × 1000 × 20² = 200 000 J.</p><p class=\"piege\"><strong>Piège :</strong> on convertit la vitesse en m/s avant le calcul. Seule la vitesse est au carré.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Calculer l'énergie cinétique d'un ballon de 0,45 kg lancé à 20 m/s.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 90,
         "u": "J"
        }
       ],
       "c": "0,5 × 0,45 × 400 = 90 J."
      },
      {
       "q": "<p>Un cycliste et son vélo (80 kg) roulent à 18 km/h. Calculer l'énergie cinétique.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 1000,
         "u": "J"
        }
       ],
       "c": "18 km/h = 5 m/s. 0,5 × 80 × 25 = 1000 J."
      },
      {
       "q": "<p>Une voiture passe de 50 à 100 km/h. Par combien son énergie cinétique est-elle multipliée ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 4
        }
       ],
       "c": "Par 4."
      },
      {
       "q": "<p>Une pierre de 2 kg est à 5 m du sol. Calculer Ep avec g = 9,8 N/kg.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 98,
         "u": "J"
        }
       ],
       "c": "2 × 9,8 × 5 = 98 J."
      },
      {
       "q": "<p>Elle tombe sans frottement. Quelle est son énergie cinétique au sol ? Calculer sa vitesse au dixième.</p>",
       "r": [
        {
         "l": "Énergie cinétique",
         "t": "nombre",
         "v": 98,
         "u": "J"
        },
        {
         "l": "Vitesse",
         "t": "nombre",
         "v": 9.9,
         "tol": 0.051,
         "u": "m/s"
        }
       ],
       "c": "98 J, par conservation. v² = 2 × 98 ÷ 2 = 98, donc v ≈ 9,9 m/s."
      },
      {
       "q": "<p>Un moteur reçoit 500 J et fournit 400 J utiles. Calculer son rendement et l'énergie dissipée.</p>",
       "r": [
        {
         "l": "Rendement en pourcentage",
         "t": "nombre",
         "v": 80,
         "u": "%"
        },
        {
         "l": "Énergie dissipée",
         "t": "nombre",
         "v": 100,
         "u": "J"
        }
       ],
       "c": "0,8, soit 80 %. 100 J sont dissipés."
      },
      {
       "q": "<p>Décrire les conversions d'énergie dans une centrale nucléaire, du combustible à l'électricité.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "L'énergie nucléaire devient thermique et produit de la vapeur. La vapeur fait tourner la turbine (énergie cinétique). L'alternateur produit de l'énergie électrique. Une grande partie de l'énergie thermique est dissipée."
      }
     ]
    },
    {
     "id": "3e-p5",
     "t": "5. Lois de l'électricité",
     "cours": "<div class=\"defile\"><table><thead><tr><th>Loi</th><th>En série</th><th>En dérivation</th></tr></thead><tbody><tr><td>Intensité</td><td>La même partout</td><td>I = I<sub>1</sub> + I<sub>2</sub> (loi des nœuds)</td></tr><tr><td>Tension</td><td>U = U<sub>1</sub> + U<sub>2</sub> (loi des mailles)</td><td>La même aux bornes de chaque branche</td></tr></tbody></table></div><div class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 185\" width=\"420\" height=\"185\" role=\"img\" aria-label=\"Circuit en dérivation avec deux lampes\"><g font-family=\"Inter\" font-size=\"12\" fill=\"#1d2733\"><path d=\"M60 25H360V165H60ZM60 95H360\" fill=\"none\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><rect x=\"205\" y=\"22\" width=\"10\" height=\"6\" fill=\"#fff\"/><line x1=\"205\" y1=\"11\" x2=\"205\" y2=\"39\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><line x1=\"215\" y1=\"17\" x2=\"215\" y2=\"33\" stroke=\"#1d2733\" stroke-width=\"3.5\"/><text x=\"195\" y=\"19\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">+</text><text x=\"226\" y=\"19\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">−</text><circle cx=\"210\" cy=\"95\" r=\"14\" fill=\"#fff\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><path d=\"M200 85L220 105M220 85L200 105\" fill=\"none\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><circle cx=\"210\" cy=\"165\" r=\"14\" fill=\"#fff\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><path d=\"M200 155L220 175M220 155L200 175\" fill=\"none\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"210\" y=\"76\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"12\">L1</text><text x=\"210\" y=\"146\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"12\">L2</text><circle cx=\"60\" cy=\"95\" r=\"2.6\" fill=\"#1d2733\"/><circle cx=\"360\" cy=\"95\" r=\"2.6\" fill=\"#1d2733\"/></g></svg><p class=\"leg\">Deux lampes en dérivation</p></div><ul><li><strong>Loi d'Ohm :</strong> pour une résistance, U = R × I. U en volts, R en ohms (Ω), I en ampères.</li><li><strong>Caractéristique :</strong> le graphique de U en fonction de I est une droite passant par l'origine.</li><li><strong>Puissance et énergie :</strong> P = U × I et E = P × t.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> Une résistance de 220 Ω est soumise à 11 V. I = 11 ÷ 220 = 0,05 A = 50 mA.</p><p class=\"piege\"><strong>Piège :</strong> on convertit les milliampères en ampères avant d'utiliser la loi d'Ohm. 50 mA = 0,05 A.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Deux lampes en série sont alimentées par 9 V. La tension de la première est 4 V. Calculer celle de la seconde.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 5,
         "u": "V"
        }
       ],
       "c": "5 V."
      },
      {
       "q": "<p>En dérivation, les branches ont pour intensités 0,3 A et 0,45 A. Calculer l'intensité principale.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.75,
         "u": "A"
        }
       ],
       "c": "0,75 A."
      },
      {
       "q": "<p>Une résistance de 150 Ω est traversée par 40 mA. Calculer la tension.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 6,
         "u": "V"
        }
       ],
       "c": "150 × 0,04 = 6 V."
      },
      {
       "q": "<p>Une résistance traversée par 0,2 A a une tension de 12 V à ses bornes. Calculer R.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 60,
         "u": "Ω"
        }
       ],
       "c": "12 ÷ 0,2 = 60 Ω."
      },
      {
       "q": "<p>Deux lampes sont en dérivation aux bornes d'une pile de 6 V. Quelle est la tension de chacune ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 6,
         "u": "V"
        }
       ],
       "c": "6 V."
      },
      {
       "q": "<p>Une résistance de 100 Ω et une de 200 Ω sont en série sous 12 V. L'intensité est 0,04 A. Calculer les deux tensions et vérifier la loi des mailles.</p>",
       "r": [
        {
         "l": "Tension de la résistance de 100 Ω",
         "t": "nombre",
         "v": 4,
         "u": "V"
        },
        {
         "l": "Tension de la résistance de 200 Ω",
         "t": "nombre",
         "v": 8,
         "u": "V"
        }
       ],
       "c": "4 V et 8 V. 4 + 8 = 12 V, la loi est vérifiée."
      },
      {
       "q": "<p>Une résistance de 50 Ω est soumise à 10 V. Calculer l'intensité, la puissance, puis l'énergie reçue en 5 min.</p>",
       "r": [
        {
         "l": "Intensité",
         "t": "nombre",
         "v": 0.2,
         "u": "A"
        },
        {
         "l": "Puissance",
         "t": "nombre",
         "v": 2,
         "u": "W"
        },
        {
         "l": "Énergie",
         "t": "nombre",
         "v": 600,
         "u": "J"
        }
       ],
       "c": "I = 0,2 A. P = 10 × 0,2 = 2 W. E = 2 × 300 = 600 J."
      }
     ]
    },
    {
     "id": "3e-p6",
     "t": "6. Signaux, lumière et Univers",
     "cours": "<ul><li><strong>Signal :</strong> il transporte une information. Signal sonore, lumineux, radio, électrique.</li><li><strong>Nature :</strong> la lumière et les ondes radio se propagent dans le vide à 3 × 10<sup>8</sup> m/s. Le son a besoin d'un milieu matériel.</li><li><strong>Fréquence et période :</strong> la période T est la durée d'une vibration, en secondes. f = 1 ÷ T.</li><li><strong>Applications :</strong> échographie et sonar (ultrasons), fibre optique (lumière), téléphone et GPS (ondes radio).</li></ul><h4>Univers</h4><ul><li><strong>Année-lumière (al) :</strong> environ 9,5 × 10<sup>15</sup> m.</li><li><strong>Structure :</strong> le système solaire appartient à la Voie lactée, une galaxie d'environ 100 000 al de diamètre.</li><li><strong>Voir loin, c'est voir dans le passé :</strong> la lumière d'une étoile située à 500 al est partie il y a 500 ans.</li><li><strong>Matière :</strong> l'hydrogène et l'hélium datent surtout des débuts de l'Univers. La plupart des autres éléments ont été formés dans les étoiles.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> Un son a une période de 0,002 s. f = 1 ÷ 0,002 = 500 Hz.</p><p class=\"piege\"><strong>Piège :</strong> ne pas appliquer 340 m/s aux ondes radio. Un téléphone portable utilise des ondes radio, pas des ondes sonores.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Calculer la fréquence d'un signal de période 0,01 s.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 100,
         "u": "Hz"
        }
       ],
       "c": "100 Hz."
      },
      {
       "q": "<p>Calculer la période d'un son de 440 Hz, en millisecondes, au centième.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 2.27,
         "tol": 0.0051,
         "u": "ms"
        }
       ],
       "c": "1 ÷ 440 ≈ 0,00227 s, soit 2,27 ms."
      },
      {
       "q": "<p>Un signal radio met 1,28 s pour aller de la Terre à la Lune. Retrouver la distance en km.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 384000,
         "u": "km"
        }
       ],
       "c": "300 000 × 1,28 = 384 000 km."
      },
      {
       "q": "<p>Une étoile est à 8,6 al. Calculer sa distance en mètres.</p>",
       "r": [
        {
         "t": "nombre",
         "sci": 1,
         "a": 8.2,
         "e": 16,
         "tol": 0.051,
         "u": "m"
        }
       ],
       "c": "8,6 × 9,5 × 10<sup>15</sup> ≈ 8,2 × 10<sup>16</sup> m."
      },
      {
       "q": "<p>Quand est partie la lumière reçue aujourd'hui d'une galaxie située à 2,5 millions d'al ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Il y a 2,5 millions d'années."
      },
      {
       "q": "<p>Lors d'une échographie, un écho revient après 80 µs dans le corps (1500 m/s). Calculer la profondeur en cm.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 6,
         "u": "cm"
        }
       ],
       "c": "1500 × 80 × 10<sup>−6</sup> ÷ 2 = 0,06 m = 6 cm."
      },
      {
       "q": "<p>Pourquoi l'oreille ne peut-elle pas entendre une explosion d'étoile, alors que l'œil peut la voir ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "La lumière traverse le vide, le son non."
      }
     ]
    },
    {
     "id": "3e-p7",
     "t": "Évaluation finale de physique-chimie, sur 20",
     "cours": "",
     "pre": "<p>2 points par question. Objectif : 15 sur 20 avant de passer au lycée.</p>",
     "ex": [
      {
       "q": "<p>Un atome a Z = 11 et A = 23. Donner sa composition, puis le nombre d'électrons de l'ion portant une charge +.</p>",
       "r": [
        {
         "l": "Protons",
         "t": "nombre",
         "v": 11
        },
        {
         "l": "Neutrons",
         "t": "nombre",
         "v": 12
        },
        {
         "l": "Électrons de l'atome",
         "t": "nombre",
         "v": 11
        },
        {
         "l": "Électrons de l'ion",
         "t": "nombre",
         "v": 10
        }
       ],
       "c": "11 protons, 12 neutrons et 11 électrons. L'ion en a 10."
      },
      {
       "q": "<p>Une solution a un pH de 4. Quel ion est majoritaire entre H<sup>+</sup> et HO<sup>−</sup> ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "H<sup>+</sup>",
          "HO<sup>−</sup>"
         ],
         "v": 0
        }
       ],
       "c": "H<sup>+</sup>."
      },
      {
       "q": "<p>Équilibrer : Mg + … H<sup>+</sup> → Mg<sup>2+</sup> + H<sub>2</sub>.</p>",
       "r": [
        {
         "l": "Devant H<sup>+</sup>",
         "t": "nombre",
         "v": 2
        }
       ],
       "c": "Mg + 2 H<sup>+</sup> → Mg<sup>2+</sup> + H<sub>2</sub>."
      },
      {
       "q": "<p>Quel précipité donne la soude avec les ions Cu<sup>2+</sup> ?</p>",
       "r": [
        {
         "l": "Couleur du précipité",
         "t": "choix",
         "c": [
          "blanc",
          "bleu",
          "vert",
          "rouille"
         ],
         "v": 1
        }
       ],
       "c": "Un précipité bleu."
      },
      {
       "q": "<p>La distance entre deux objets est divisée par 2. Comment évolue la force de gravitation ?</p>",
       "r": [
        {
         "l": "Elle est multipliée par",
         "t": "nombre",
         "v": 4
        }
       ],
       "c": "Elle est multipliée par 4."
      },
      {
       "q": "<p>Calculer l'énergie cinétique d'un scooter de 150 kg (conduite comprise) à 36 km/h.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 7500,
         "u": "J"
        }
       ],
       "c": "36 km/h = 10 m/s. 0,5 × 150 × 100 = 7500 J."
      },
      {
       "q": "<p>Pourquoi l'énergie mécanique d'un vélo en roue libre sur le plat diminue-t-elle ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Les frottements convertissent une partie de l'énergie en énergie thermique."
      },
      {
       "q": "<p>Une résistance de 330 Ω est traversée par 20 mA. Calculer la tension.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 6.6,
         "u": "V"
        }
       ],
       "c": "330 × 0,02 = 6,6 V."
      },
      {
       "q": "<p>Trois branches en dérivation sont traversées par 0,1 A, 0,25 A et 0,4 A. Calculer l'intensité principale.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.75,
         "u": "A"
        }
       ],
       "c": "0,75 A."
      },
      {
       "q": "<p>Un signal a une fréquence de 250 Hz. Calculer sa période en millisecondes.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 4,
         "u": "ms"
        }
       ],
       "c": "1 ÷ 250 = 0,004 s = 4 ms."
      }
     ],
     "ctl": 1
    }
   ]
  }
 ]
});
