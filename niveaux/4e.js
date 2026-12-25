(window.NIVEAUX ??= []).push({
 "id": "4e",
 "n": "4ème",
 "mat": [
  {
   "n": "Maths",
   "ch": [
    {
     "id": "4e-m1",
     "t": "1. Multiplier et diviser des relatifs",
     "cours": "<ul><li><strong>Règle des signes :</strong> le produit de deux nombres de même signe est positif. Le produit de deux nombres de signes contraires est négatif.</li><li><strong>Quotient :</strong> la même règle s'applique à la division.</li><li><strong>Plusieurs facteurs :</strong> on compte les facteurs négatifs. Si leur nombre est pair, le produit est positif. S'il est impair, le produit est négatif.</li><li><strong>Priorités :</strong> elles restent les mêmes qu'avec les nombres positifs.</li></ul><div class=\"defile\"><table><thead><tr><th>Opération</th><th>Résultat</th></tr></thead><tbody><tr><td>(−3) × (−5)</td><td>15</td></tr><tr><td>(−3) × 5</td><td>−15</td></tr><tr><td>(−20) ÷ (−4)</td><td>5</td></tr><tr><td>20 ÷ (−4)</td><td>−5</td></tr></tbody></table></div><p class=\"exemple\"><strong>Exemple.</strong> 7 − 3 × (−4) = 7 − (−12) = 7 + 12 = 19.</p><p class=\"piege\"><strong>Piège :</strong> la règle des signes concerne le produit et le quotient, pas la somme. (−3) + (−5) = −8, et non 8.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Calculer (−7) × 6 puis (−9) × (−8).</p>",
       "r": [
        {
         "l": "(−7) × 6",
         "t": "nombre",
         "v": -42
        },
        {
         "l": "(−9) × (−8)",
         "t": "nombre",
         "v": 72
        }
       ],
       "c": "−42, puis 72."
      },
      {
       "q": "<p>Calculer (−42) ÷ 7 puis (−36) ÷ (−9).</p>",
       "r": [
        {
         "l": "(−42) ÷ 7",
         "t": "nombre",
         "v": -6
        },
        {
         "l": "(−36) ÷ (−9)",
         "t": "nombre",
         "v": 4
        }
       ],
       "c": "−6, puis 4."
      },
      {
       "q": "<p>Donner le signe, puis la valeur de (−2) × 5 × (−3) × (−1).</p>",
       "r": [
        {
         "l": "Signe",
         "t": "choix",
         "c": [
          "positif",
          "négatif"
         ],
         "v": 1
        },
        {
         "l": "Valeur",
         "t": "nombre",
         "v": -30
        }
       ],
       "c": "Trois facteurs négatifs, donc négatif : −30."
      },
      {
       "q": "<p>Calculer 12 − 5 × (−3).</p>",
       "r": [
        {
         "t": "nombre",
         "v": 27
        }
       ],
       "c": "12 + 15 = 27."
      },
      {
       "q": "<p>Calculer (−4)² puis −4².</p>",
       "r": [
        {
         "l": "(−4)²",
         "t": "nombre",
         "v": 16
        },
        {
         "l": "−4²",
         "t": "nombre",
         "v": -16
        }
       ],
       "c": "16, puis −16. Dans −4², seul 4 est élevé au carré."
      },
      {
       "q": "<p>Calculer <span class=\"fr\"><span class=\"n\">−8 + 2 × (−5)</span><span class=\"d\">−3</span></span>.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 6
        }
       ],
       "c": "−18 ÷ (−3) = 6."
      },
      {
       "q": "<p>Pour x = −2, calculer 3x² − 5x + 1.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 23
        }
       ],
       "c": "3 × 4 + 10 + 1 = 23."
      },
      {
       "q": "<p>Un sous-marin descend de 15 m par minute. Partant de −20 m, quelle est son altitude après 6 min ? Écrire le calcul avec des relatifs.</p>",
       "r": [
        {
         "t": "nombre",
         "v": -110,
         "u": "m"
        }
       ],
       "c": "−20 + 6 × (−15) = −110. L'altitude est −110 m."
      }
     ]
    },
    {
     "id": "4e-m2",
     "t": "2. Multiplier et diviser des fractions",
     "cours": "<ul><li><strong>Multiplier :</strong> on multiplie les numérateurs entre eux et les dénominateurs entre eux. <span class=\"fr\"><span class=\"n\">a</span><span class=\"d\">b</span></span> × <span class=\"fr\"><span class=\"n\">c</span><span class=\"d\">d</span></span> = <span class=\"fr\"><span class=\"n\">a × c</span><span class=\"d\">b × d</span></span>.</li><li><strong>Simplifier avant de calculer :</strong> on repère les facteurs communs en haut et en bas.</li><li><strong>Inverse :</strong> l'inverse de <span class=\"fr\"><span class=\"n\">a</span><span class=\"d\">b</span></span> est <span class=\"fr\"><span class=\"n\">b</span><span class=\"d\">a</span></span>, pour a et b non nuls. L'inverse de 5 est <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">5</span></span>.</li><li><strong>Diviser :</strong> diviser par un nombre revient à multiplier par son inverse.</li><li><strong>Fraction d'une fraction :</strong> « les <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">3</span></span> de <span class=\"fr\"><span class=\"n\">4</span><span class=\"d\">5</span></span> » se calcule <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">3</span></span> × <span class=\"fr\"><span class=\"n\">4</span><span class=\"d\">5</span></span> = <span class=\"fr\"><span class=\"n\">8</span><span class=\"d\">15</span></span>.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">6</span></span> ÷ <span class=\"fr\"><span class=\"n\">10</span><span class=\"d\">9</span></span> = <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">6</span></span> × <span class=\"fr\"><span class=\"n\">9</span><span class=\"d\">10</span></span> = <span class=\"fr\"><span class=\"n\">5 × 9</span><span class=\"d\">6 × 10</span></span> = <span class=\"fr\"><span class=\"n\">45</span><span class=\"d\">60</span></span> = <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span>.</p><p class=\"piege\"><strong>Piège :</strong> l'inverse n'est pas l'opposé. L'inverse de 2 est 0,5. Son opposé est −2.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Calculer <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">7</span></span> × <span class=\"fr\"><span class=\"n\">14</span><span class=\"d\">9</span></span>.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.6666666666666666
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">42</span><span class=\"d\">63</span></span> = <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">3</span></span>."
      },
      {
       "q": "<p>Calculer −<span class=\"fr\"><span class=\"n\">4</span><span class=\"d\">5</span></span> × <span class=\"fr\"><span class=\"n\">15</span><span class=\"d\">8</span></span>.</p>",
       "r": [
        {
         "t": "nombre",
         "v": -1.5
        }
       ],
       "c": "−<span class=\"fr\"><span class=\"n\">60</span><span class=\"d\">40</span></span> = −<span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">2</span></span>."
      },
      {
       "q": "<p>Donner l'inverse de 7, de <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">8</span></span> et de −2.</p>",
       "r": [
        {
         "l": "Inverse de 7",
         "t": "nombre",
         "v": 0.14285714285714285
        },
        {
         "l": "Inverse de <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">8</span></span>",
         "t": "nombre",
         "v": 2.6666666666666665
        },
        {
         "l": "Inverse de −2",
         "t": "nombre",
         "v": -0.5
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">7</span></span>, puis <span class=\"fr\"><span class=\"n\">8</span><span class=\"d\">3</span></span>, puis −<span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">2</span></span>."
      },
      {
       "q": "<p>Calculer <span class=\"fr\"><span class=\"n\">7</span><span class=\"d\">12</span></span> ÷ <span class=\"fr\"><span class=\"n\">14</span><span class=\"d\">3</span></span>.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.125
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">7</span><span class=\"d\">12</span></span> × <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">14</span></span> = <span class=\"fr\"><span class=\"n\">21</span><span class=\"d\">168</span></span> = <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">8</span></span>."
      },
      {
       "q": "<p>Calculer 6 ÷ <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span>.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 8
        }
       ],
       "c": "6 × <span class=\"fr\"><span class=\"n\">4</span><span class=\"d\">3</span></span> = 8."
      },
      {
       "q": "<p>Calculer <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">2</span></span> + <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span> × <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">9</span></span>.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.6666666666666666
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span> × <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">9</span></span> = <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">6</span></span>. Puis <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">2</span></span> + <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">6</span></span> = <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">3</span></span>."
      },
      {
       "q": "<p>Calculer (<span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">3</span></span> − <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">4</span></span>) ÷ <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">6</span></span>.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.5
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">12</span></span> × <span class=\"fr\"><span class=\"n\">6</span><span class=\"d\">5</span></span> = <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">2</span></span>."
      },
      {
       "q": "<p>Les <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span> d'un terrain sont cultivés. Les <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">5</span></span> de la partie cultivée portent du blé. Quelle fraction du terrain porte du blé ? Pour un terrain de 40 hectares, quelle est cette surface ?</p>",
       "r": [
        {
         "l": "Fraction du terrain",
         "t": "nombre",
         "v": 0.3
        },
        {
         "l": "Surface",
         "t": "nombre",
         "v": 12,
         "u": "hectares"
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">5</span></span> × <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span> = <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">10</span></span>. Surface : 12 hectares."
      }
     ]
    },
    {
     "id": "4e-m3",
     "t": "3. Puissances et racine carrée",
     "cours": "<ul><li><strong>Puissance :</strong> a<sup>n</sup> est le produit de n facteurs égaux à a. 2<sup>5</sup> = 2 × 2 × 2 × 2 × 2 = 32.</li><li><strong>Cas particuliers :</strong> a<sup>1</sup> = a et a<sup>0</sup> = 1 pour a non nul.</li><li><strong>Puissances de 10 :</strong> 10<sup>4</sup> = 10 000 et 10<sup>−3</sup> = 0,001.</li><li><strong>Préfixes :</strong> giga (10<sup>9</sup>), méga (10<sup>6</sup>), kilo (10<sup>3</sup>), milli (10<sup>−3</sup>), micro (10<sup>−6</sup>), nano (10<sup>−9</sup>).</li><li><strong>Notation scientifique :</strong> a × 10<sup>n</sup> avec 1 ≤ a &lt; 10. Exemple : 45 000 = 4,5 × 10<sup>4</sup>.</li></ul><h4>Racine carrée</h4><ul><li>La racine carrée d'un nombre positif a, notée √a, est le nombre positif dont le carré vaut a. √49 = 7.</li><li><strong>Carrés parfaits :</strong> 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144.</li><li><strong>Encadrer :</strong> 49 &lt; 60 &lt; 64, donc 7 &lt; √60 &lt; 8.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> Un carré a une aire de 30 cm². Son côté mesure √30 ≈ 5,48 cm.</p><p class=\"piege\"><strong>Piège :</strong> 2<sup>3</sup> = 8 et non 6. De plus, √(9 + 16) = √25 = 5, alors que √9 + √16 = 7.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Calculer 3<sup>4</sup>, 5<sup>3</sup> et (−2)<sup>5</sup>.</p>",
       "r": [
        {
         "l": "3<sup>4</sup>",
         "t": "nombre",
         "v": 81
        },
        {
         "l": "5<sup>3</sup>",
         "t": "nombre",
         "v": 125
        },
        {
         "l": "(−2)<sup>5</sup>",
         "t": "nombre",
         "v": -32
        }
       ],
       "c": "81, 125 et −32."
      },
      {
       "q": "<p>Écrire en décimal 10<sup>6</sup>, 10<sup>−2</sup> et 3,7 × 10<sup>3</sup>.</p>",
       "r": [
        {
         "l": "10<sup>6</sup>",
         "t": "nombre",
         "v": 1000000,
         "dec": 1
        },
        {
         "l": "10<sup>−2</sup>",
         "t": "nombre",
         "v": 0.01,
         "dec": 1
        },
        {
         "l": "3,7 × 10<sup>3</sup>",
         "t": "nombre",
         "v": 3700,
         "dec": 1
        }
       ],
       "c": "1 000 000, puis 0,01, puis 3700."
      },
      {
       "q": "<p>Donner la notation scientifique de 620 000 et de 0,0045.</p>",
       "r": [
        {
         "l": "620 000",
         "t": "nombre",
         "sci": 1,
         "a": 6.2,
         "e": 5
        },
        {
         "l": "0,0045",
         "t": "nombre",
         "sci": 1,
         "a": 4.5,
         "e": -3
        }
       ],
       "c": "6,2 × 10<sup>5</sup>, puis 4,5 × 10<sup>−3</sup>."
      },
      {
       "q": "<p>Calculer √81, √144 et √0,25.</p>",
       "r": [
        {
         "l": "√81",
         "t": "nombre",
         "v": 9
        },
        {
         "l": "√144",
         "t": "nombre",
         "v": 12
        },
        {
         "l": "√0,25",
         "t": "nombre",
         "v": 0.5
        }
       ],
       "c": "9, 12 et 0,5."
      },
      {
       "q": "<p>Encadrer √75 entre deux entiers consécutifs.</p>",
       "r": [
        {
         "l": "Entier juste avant",
         "t": "nombre",
         "v": 8
        },
        {
         "l": "Entier juste après",
         "t": "nombre",
         "v": 9
        }
       ],
       "c": "64 &lt; 75 &lt; 81, donc 8 &lt; √75 &lt; 9."
      },
      {
       "q": "<p>Un carré a une aire de 50 m². Calculer son côté au centimètre près.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 7.07,
         "tol": 0.0051,
         "u": "m"
        }
       ],
       "c": "√50 ≈ 7,07 m."
      },
      {
       "q": "<p>Une mémoire contient 64 gigaoctets. Combien d'octets cela fait-il, en notation scientifique ?</p>",
       "r": [
        {
         "t": "nombre",
         "sci": 1,
         "a": 6.4,
         "e": 10,
         "u": "octets"
        }
       ],
       "c": "64 × 10<sup>9</sup> = 6,4 × 10<sup>10</sup> octets."
      },
      {
       "q": "<p>Une bactérie se divise en deux toutes les 20 min. Combien y en a-t-il après 3 h, en partant d'une seule ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 512
        }
       ],
       "c": "3 h = 9 périodes de 20 min. 2<sup>9</sup> = 512 bactéries."
      }
     ]
    },
    {
     "id": "4e-m4",
     "t": "4. Calcul littéral et équations",
     "cours": "<ul><li><strong>Développer :</strong> k(a + b) = ka + kb. Avec un signe − : −(a − b) = −a + b.</li><li><strong>Réduire :</strong> on additionne les termes en x² entre eux, les termes en x entre eux, les nombres entre eux.</li><li><strong>Factoriser :</strong> on repère le facteur commun. 6x + 9 = 3 × 2x + 3 × 3 = 3(2x + 3).</li><li><strong>Prouver :</strong> le calcul littéral démontre une propriété pour tous les nombres.</li></ul><h4>Résoudre une équation</h4><ol><li>On développe et on réduit chaque membre.</li><li>On regroupe les termes en x d'un côté, les nombres de l'autre, en ajoutant ou retranchant la même quantité des deux côtés.</li><li>On divise par le coefficient de x.</li><li>On vérifie dans l'équation de départ.</li></ol><p class=\"exemple\"><strong>Exemple.</strong> 5x − 3 = 2x + 12. On retranche 2x : 3x − 3 = 12. On ajoute 3 : 3x = 15. On divise par 3 : x = 5. Vérification : 22 = 22.</p><p class=\"piege\"><strong>Piège :</strong> dans 7 − (2x − 3), le signe − change tous les signes de la parenthèse. Le résultat est 7 − 2x + 3 = 10 − 2x.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Développer et réduire 3(2x − 4) + 5x.</p>",
       "r": [
        {
         "t": "litteral",
         "v": "11x-12"
        }
       ],
       "c": "6x − 12 + 5x = 11x − 12."
      },
      {
       "q": "<p>Développer et réduire 8 − (3x − 5).</p>",
       "r": [
        {
         "t": "litteral",
         "v": "13-3x"
        }
       ],
       "c": "8 − 3x + 5 = 13 − 3x."
      },
      {
       "q": "<p>Factoriser 12x − 18 puis x² + 5x.</p>",
       "r": [
        {
         "l": "12x − 18",
         "t": "litteral",
         "v": "6(2x-3)"
        },
        {
         "l": "x² + 5x",
         "t": "litteral",
         "v": "x(x+5)"
        }
       ],
       "c": "6(2x − 3), puis x(x + 5)."
      },
      {
       "q": "<p>Résoudre 4x + 7 = 31.</p>",
       "r": [
        {
         "l": "x",
         "t": "nombre",
         "v": 6
        }
       ],
       "c": "4x = 24, donc x = 6."
      },
      {
       "q": "<p>Résoudre 7x − 5 = 3x + 11.</p>",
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
       "q": "<p>Résoudre 2(x − 3) = 5x + 9.</p>",
       "r": [
        {
         "l": "x",
         "t": "nombre",
         "v": -5
        }
       ],
       "c": "2x − 6 = 5x + 9. Donc −3x = 15 et x = −5."
      },
      {
       "q": "<p>Prouver que la somme de trois entiers consécutifs est un multiple de 3.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1), qui est un multiple de 3."
      },
      {
       "q": "<p>Un rectangle a une longueur qui dépasse sa largeur de 5 cm. Son périmètre est 38 cm. Trouver ses dimensions avec une équation.</p>",
       "r": [
        {
         "l": "Largeur",
         "t": "nombre",
         "v": 7,
         "u": "cm"
        },
        {
         "l": "Longueur",
         "t": "nombre",
         "v": 12,
         "u": "cm"
        }
       ],
       "c": "Avec x la largeur : 2(x + x + 5) = 38, donc 4x + 10 = 38 et x = 7. Largeur 7 cm, longueur 12 cm."
      }
     ]
    },
    {
     "id": "4e-m5",
     "t": "5. Proportionnalité, pourcentages et vitesses",
     "cours": "<ul><li><strong>Quatrième proportionnelle :</strong> dans un tableau de proportionnalité, les produits en croix sont égaux. Si <span class=\"fr\"><span class=\"n\">a</span><span class=\"d\">b</span></span> = <span class=\"fr\"><span class=\"n\">c</span><span class=\"d\">d</span></span>, alors a × d = b × c.</li><li><strong>Graphique :</strong> une situation est proportionnelle quand les points sont alignés avec l'origine du repère.</li><li><strong>Augmenter de p % :</strong> on multiplie par 1 + <span class=\"fr\"><span class=\"n\">p</span><span class=\"d\">100</span></span>. Pour augmenter de 20 %, on multiplie par 1,2.</li><li><strong>Diminuer de p % :</strong> on multiplie par 1 − <span class=\"fr\"><span class=\"n\">p</span><span class=\"d\">100</span></span>. Pour diminuer de 20 %, on multiplie par 0,8.</li><li><strong>Taux d'évolution :</strong> (valeur finale − valeur initiale) ÷ valeur initiale.</li><li><strong>Vitesse moyenne :</strong> distance totale ÷ durée totale.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> Un prix passe de 50 € à 58 €. Taux : 8 ÷ 50 = 0,16, soit une hausse de 16 %.</p><p class=\"piege\"><strong>Piège :</strong> une hausse de 10 % suivie d'une baisse de 10 % ne ramène pas au départ. 100 × 1,1 × 0,9 = 99.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>7 kg de peinture couvrent 45,5 m². Quelle surface couvrent 12 kg ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 78,
         "u": "m²"
        }
       ],
       "c": "45,5 ÷ 7 = 6,5 m² par kg. 12 × 6,5 = 78 m²."
      },
      {
       "q": "<p>Un loyer de 640 € augmente de 2,5 %. Calculer le nouveau loyer.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 656,
         "u": "€"
        }
       ],
       "c": "640 × 1,025 = 656 €."
      },
      {
       "q": "<p>Un article passe de 80 € à 62 €. Calculer le pourcentage de réduction.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 22.5,
         "u": "%"
        }
       ],
       "c": "18 ÷ 80 = 0,225, soit 22,5 %."
      },
      {
       "q": "<p>Après une réduction de 30 %, un article coûte 84 €. Quel était son prix initial ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 120,
         "u": "€"
        }
       ],
       "c": "84 ÷ 0,7 = 120 €."
      },
      {
       "q": "<p>Un graphique passe par (0, 4), (1, 6) et (2, 8). Est-ce une situation de proportionnalité ?</p>",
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
       "c": "Non. Les points sont alignés, mais la droite ne passe pas par l'origine."
      },
      {
       "q": "<p>Un trajet de 60 km se fait à 30 km/h, puis le retour à 60 km/h. Calculer la vitesse moyenne de l'aller-retour.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 40,
         "u": "km/h"
        }
       ],
       "c": "Aller 2 h, retour 1 h. 120 ÷ 3 = 40 km/h."
      },
      {
       "q": "<p>Une population de 2000 augmente de 10 %, puis de 5 %. Quel est l'effectif final ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 2310
        }
       ],
       "c": "2000 × 1,1 × 1,05 = 2310."
      },
      {
       "q": "<p>Un robinet débite 9 L par minute. Combien de temps faut-il pour remplir une cuve de 300 L ? Répondre en minutes et secondes.</p>",
       "r": [
        {
         "l": "Minutes",
         "t": "nombre",
         "v": 33,
         "u": "min"
        },
        {
         "l": "Secondes",
         "t": "nombre",
         "v": 20,
         "u": "s"
        }
       ],
       "c": "300 ÷ 9 = 33,33... min, soit 33 min 20 s."
      }
     ]
    },
    {
     "id": "4e-m6",
     "t": "6. Théorème de Pythagore",
     "cours": "<p>Dans un triangle rectangle, l'<strong>hypoténuse</strong> est le côté opposé à l'angle droit. C'est le plus long côté.</p><div class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 290 155\" width=\"290\" height=\"155\" role=\"img\" aria-label=\"Triangle ABC rectangle en A\"><g font-family=\"Inter\" font-size=\"12\" fill=\"#1d2733\"><polygon points=\"40,130 240,130 40,25\" fill=\"none\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><path d=\"M40 118H52V130\" fill=\"none\" stroke=\"#1f5fbf\" stroke-width=\"1.4\"/><text x=\"30\" y=\"142\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">A</text><text x=\"250\" y=\"142\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">B</text><text x=\"32\" y=\"22\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">C</text><text x=\"155\" y=\"70\" text-anchor=\"start\" fill=\"#1f5fbf\" font-size=\"12\" font-weight=\"600\">hypoténuse BC</text><text x=\"140\" y=\"147\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"12\">AB</text><text x=\"26\" y=\"82\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"12\">AC</text></g></svg><p class=\"leg\">Triangle rectangle en A</p></div><ul><li><strong>Théorème :</strong> si ABC est rectangle en A, alors BC² = AB² + AC².</li><li><strong>Réciproque :</strong> si BC² = AB² + AC², alors ABC est rectangle en A.</li><li><strong>Contraposée :</strong> si le carré du plus grand côté n'est pas égal à la somme des carrés des deux autres, alors le triangle n'est pas rectangle.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> AB = 6 cm et AC = 8 cm. BC² = 36 + 64 = 100, donc BC = √100 = 10 cm.</p><p class=\"exemple\"><strong>Exemple.</strong> BC = 13 cm et AB = 5 cm. AC² = 169 − 25 = 144, donc AC = 12 cm.</p><p class=\"piege\"><strong>Piège :</strong> pour un côté de l'angle droit, il faut soustraire. Pour tester la réciproque, on calcule séparément les deux membres, sans supposer l'égalité.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>ABC est rectangle en A, AB = 9 cm et AC = 12 cm. Calculer BC.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 15,
         "u": "cm"
        }
       ],
       "c": "81 + 144 = 225, donc BC = 15 cm."
      },
      {
       "q": "<p>EFG est rectangle en E, FG = 17 cm et EF = 8 cm. Calculer EG.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 15,
         "u": "cm"
        }
       ],
       "c": "289 − 64 = 225, donc EG = 15 cm."
      },
      {
       "q": "<p>Un triangle rectangle a des côtés de l'angle droit de 4 cm et 7 cm. Calculer l'hypoténuse au dixième.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 8.1,
         "tol": 0.051,
         "u": "cm"
        }
       ],
       "c": "√65 ≈ 8,1 cm."
      },
      {
       "q": "<p>Un triangle a des côtés de 7 cm, 24 cm et 25 cm. Est-il rectangle ? Justifier.</p>",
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
       "c": "25² = 625 et 7² + 24² = 49 + 576 = 625. Oui, d'après la réciproque."
      },
      {
       "q": "<p>Un triangle a des côtés de 5 cm, 6 cm et 8 cm. Est-il rectangle ? Justifier.</p>",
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
       "c": "8² = 64 et 5² + 6² = 61. Non."
      },
      {
       "q": "<p>Une échelle de 5 m est posée contre un mur vertical. Son pied est à 1,4 m du mur. Quelle hauteur atteint-elle ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 4.8,
         "u": "m"
        }
       ],
       "c": "25 − 1,96 = 23,04. √23,04 = 4,8 m."
      },
      {
       "q": "<p>Calculer la diagonale d'un écran de 80 cm sur 45 cm, au centimètre près.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 92,
         "tol": 0.51,
         "u": "cm"
        }
       ],
       "c": "6400 + 2025 = 8425. √8425 ≈ 92 cm."
      },
      {
       "q": "<p>Un triangle équilatéral a un côté de 10 cm. Calculer sa hauteur au dixième, puis son aire.</p>",
       "r": [
        {
         "l": "Hauteur",
         "t": "nombre",
         "v": 8.7,
         "tol": 0.051,
         "u": "cm"
        },
        {
         "l": "Aire",
         "t": "nombre",
         "v": 43.3,
         "tol": 0.25,
         "u": "cm²"
        }
       ],
       "c": "La hauteur coupe la base en son milieu. h² = 100 − 25 = 75, donc h ≈ 8,7 cm. Aire : 10 × √75 ÷ 2 ≈ 43,3 cm²."
      }
     ]
    },
    {
     "id": "4e-m7",
     "t": "7. Droite des milieux et démonstration",
     "cours": "<p>Dans un triangle ABC, I est le milieu de [AB] et J le milieu de [AC].</p><div class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 160\" width=\"300\" height=\"160\" role=\"img\" aria-label=\"Droite des milieux dans un triangle\"><g font-family=\"Inter\" font-size=\"12\" fill=\"#1d2733\"><polygon points=\"130,20 30,140 270,140\" fill=\"none\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><line x1=\"80\" y1=\"80\" x2=\"200\" y2=\"80\" stroke=\"#1f5fbf\" stroke-width=\"2\"/><circle cx=\"80\" cy=\"80\" r=\"2.6\" fill=\"#1f5fbf\"/><circle cx=\"200\" cy=\"80\" r=\"2.6\" fill=\"#1f5fbf\"/><text x=\"130\" y=\"13\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">A</text><text x=\"20\" y=\"150\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">B</text><text x=\"280\" y=\"150\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">C</text><text x=\"68\" y=\"78\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"12\" font-weight=\"600\">I</text><text x=\"212\" y=\"78\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"12\" font-weight=\"600\">J</text><text x=\"140\" y=\"73\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"12\">BC ÷ 2</text><text x=\"150\" y=\"155\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"12\">BC</text></g></svg><p class=\"leg\">Droite des milieux</p></div><ul><li><strong>Théorème 1 :</strong> la droite (IJ) est parallèle à (BC).</li><li><strong>Théorème 2 :</strong> IJ = BC ÷ 2.</li><li><strong>Théorème 3 :</strong> la droite qui passe par le milieu d'un côté et qui est parallèle à un deuxième côté coupe le troisième en son milieu.</li></ul><h4>Rédiger une démonstration</h4><ol><li><strong>On sait que :</strong> les données utiles de l'énoncé.</li><li><strong>Or :</strong> la propriété utilisée.</li><li><strong>Donc :</strong> la conclusion.</li></ol><p class=\"exemple\"><strong>Exemple.</strong> I et J sont les milieux de [AB] et [AC]. Or, dans un triangle, la droite passant par les milieux de deux côtés est parallèle au troisième. Donc (IJ) est parallèle à (BC).</p><p class=\"piege\"><strong>Piège :</strong> une mesure sur la figure ne prouve rien. Seules les données et les propriétés comptent.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Sur la figure du cours, BC = 14 cm. Calculer IJ.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 7,
         "u": "cm"
        }
       ],
       "c": "7 cm."
      },
      {
       "q": "<p>Sur la figure du cours, IJ = 4,5 cm. Calculer BC.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 9,
         "u": "cm"
        }
       ],
       "c": "9 cm."
      },
      {
       "q": "<p>I, J et K sont les milieux des côtés d'un triangle de périmètre 30 cm. Calculer le périmètre du triangle IJK. Justifier.</p>",
       "r": [
        {
         "l": "Périmètre",
         "t": "nombre",
         "v": 15,
         "u": "cm"
        },
        {
         "l": "Justification",
         "t": "libre"
        }
       ],
       "c": "Chaque côté de IJK mesure la moitié d'un côté du triangle. Périmètre : 15 cm."
      },
      {
       "q": "<p>Dans un triangle EFG, M est le milieu de [EF]. La parallèle à (FG) passant par M coupe [EG] en N. Que peut-on dire de N ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "N est le milieu de [EG]."
      },
      {
       "q": "<p>Rédiger la démonstration de l'exercice 4 avec les trois étapes.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "On sait que M est le milieu de [EF] et que (MN) est parallèle à (FG). Or la droite passant par le milieu d'un côté et parallèle à un deuxième côté coupe le troisième en son milieu. Donc N est le milieu de [EG]."
      },
      {
       "q": "<p>ABC est rectangle en A, I est le milieu de [BC] et J le milieu de [AC]. Démontrer que (IJ) est perpendiculaire à (AC).</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "I et J sont les milieux de [BC] et [AC], donc (IJ) est parallèle à (AB). Or (AB) est perpendiculaire à (AC). Donc (IJ) est perpendiculaire à (AC)."
      },
      {
       "q": "<p>ABCD est un quadrilatère. I, J, K et L sont les milieux de [AB], [BC], [CD] et [DA]. Démontrer que (IJ) et (LK) sont parallèles, avec la diagonale [AC].</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Dans le triangle ABC, (IJ) est parallèle à (AC). Dans le triangle ADC, (LK) est parallèle à (AC). Deux droites parallèles à une même troisième sont parallèles entre elles."
      },
      {
       "q": "<p>Avec les données de l'exercice 7, quelle est la nature de IJKL ? Justifier.</p>",
       "r": [
        {
         "l": "Nature",
         "t": "texte",
         "v": [
          "parallélogramme"
         ]
        },
        {
         "l": "Justification",
         "t": "libre"
        }
       ],
       "c": "De plus IJ = LK = AC ÷ 2. Deux côtés opposés sont parallèles et égaux, donc IJKL est un parallélogramme."
      }
     ]
    },
    {
     "id": "4e-m8",
     "t": "8. Translation",
     "cours": "<p>La translation qui transforme A en B fait glisser toute la figure, sans la tourner : même direction, même sens, même longueur que de A vers B.</p><div class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 290 140\" width=\"290\" height=\"140\" role=\"img\" aria-label=\"Triangle et son image par une translation\"><g font-family=\"Inter\" font-size=\"12\" fill=\"#1d2733\"><polygon points=\"40,120 90,120 60,70\" fill=\"none\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><polygon points=\"200,80 250,80 220,30\" fill=\"none\" stroke=\"#1f5fbf\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"120\" x2=\"191.3\" y2=\"82.2\" stroke=\"#66717f\" stroke-width=\"1.1\"/><polygon points=\"200,80 192.4,86.5 190.2,77.8\" fill=\"#66717f\" stroke=\"#66717f\" stroke-width=\"0.5\"/><line x1=\"90\" y1=\"120\" x2=\"241.3\" y2=\"82.2\" stroke=\"#66717f\" stroke-width=\"1.1\"/><polygon points=\"250,80 242.4,86.5 240.2,77.8\" fill=\"#66717f\" stroke=\"#66717f\" stroke-width=\"0.5\"/><line x1=\"60\" y1=\"70\" x2=\"211.3\" y2=\"32.2\" stroke=\"#66717f\" stroke-width=\"1.1\"/><polygon points=\"220,30 212.4,36.5 210.2,27.8\" fill=\"#66717f\" stroke=\"#66717f\" stroke-width=\"0.5\"/><text x=\"30\" y=\"132\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">A</text><text x=\"98\" y=\"132\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">B</text><text x=\"52\" y=\"64\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">C</text><text x=\"214\" y=\"95\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"12\">A'</text><text x=\"262\" y=\"86\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"12\">B'</text><text x=\"220\" y=\"22\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"12\">C'</text></g></svg><p class=\"leg\">Translation d'un triangle</p></div><ul><li><strong>Image d'un point :</strong> M' est l'image de M par la translation qui transforme A en B quand ABM'M est un parallélogramme (éventuellement aplati).</li><li><strong>Conservation :</strong> la translation conserve les longueurs, les angles, les aires et le parallélisme.</li><li><strong>Droites :</strong> l'image d'une droite est une droite parallèle.</li><li><strong>Dans un quadrillage :</strong> une translation se décrit par un déplacement horizontal et un déplacement vertical.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> Une translation transforme A (1, 2) en B (4, 3) : 3 vers la droite, 1 vers le haut. L'image de M (−2, 0) est M' (1, 1).</p><p class=\"piege\"><strong>Piège :</strong> l'ordre des lettres compte. La translation qui transforme A en B et celle qui transforme B en A sont de sens contraires.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Une translation transforme A (0, 0) en B (5, −2). Donner l'image de C (1, 4).</p>",
       "r": [
        {
         "l": "Abscisse",
         "t": "nombre",
         "v": 6
        },
        {
         "l": "Ordonnée",
         "t": "nombre",
         "v": 2
        }
       ],
       "c": "(6, 2)."
      },
      {
       "q": "<p>Avec la translation de l'exercice 1, quel point a pour image D (0, 0) ?</p>",
       "r": [
        {
         "l": "Abscisse",
         "t": "nombre",
         "v": -5
        },
        {
         "l": "Ordonnée",
         "t": "nombre",
         "v": 2
        }
       ],
       "c": "(−5, 2)."
      },
      {
       "q": "<p>Un triangle a une aire de 18 cm². Quelle est l'aire de son image par une translation ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 18,
         "u": "cm²"
        }
       ],
       "c": "18 cm²."
      },
      {
       "q": "<p>EFGH est un parallélogramme. Quelle est l'image de H par la translation qui transforme E en F ?</p>",
       "r": [
        {
         "t": "texte",
         "v": [
          "G"
         ]
        }
       ],
       "c": "G, car EFGH est un parallélogramme."
      },
      {
       "q": "<p>Tracer un triangle, puis son image par une translation de 4 cm vers la droite.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Chaque sommet glisse de 4 cm vers la droite. Les deux triangles sont superposables sans rotation.",
       "d": 1
      },
      {
       "q": "<p>Quelle transformation correspond à chaque mouvement : ascenseur, demi-tour, reflet dans un miroir ?</p>",
       "r": [
        {
         "l": "Ascenseur",
         "t": "choix",
         "c": [
          "translation",
          "symétrie centrale",
          "symétrie axiale"
         ],
         "v": 0
        },
        {
         "l": "Demi-tour",
         "t": "choix",
         "c": [
          "translation",
          "symétrie centrale",
          "symétrie axiale"
         ],
         "v": 1
        },
        {
         "l": "Reflet dans un miroir",
         "t": "choix",
         "c": [
          "translation",
          "symétrie centrale",
          "symétrie axiale"
         ],
         "v": 2
        }
       ],
       "c": "Translation, symétrie centrale, symétrie axiale."
      },
      {
       "q": "<p>L'image d'une droite d par une translation est d'. Que peut-on dire de d et d' ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "parallèles",
          "perpendiculaires",
          "sécantes en un point"
         ],
         "v": 0
        }
       ],
       "c": "Elles sont parallèles, éventuellement confondues."
      },
      {
       "q": "<p>Une translation de 3 vers la droite et 2 vers le haut est suivie d'une translation de 5 vers la gauche et 1 vers le haut. Par quelle unique translation les remplacer ?</p>",
       "r": [
        {
         "l": "Vers la gauche",
         "t": "nombre",
         "v": 2
        },
        {
         "l": "Vers le haut",
         "t": "nombre",
         "v": 3
        }
       ],
       "c": "2 vers la gauche et 3 vers le haut."
      }
     ]
    },
    {
     "id": "4e-m9",
     "t": "9. Pyramides, cônes et volumes",
     "cours": "<ul><li><strong>Pyramide :</strong> une base polygonale et des faces latérales triangulaires qui se rejoignent au sommet.</li><li><strong>Cône de révolution :</strong> une base en forme de disque et un sommet situé au-dessus de son centre.</li></ul><div class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 162\" width=\"320\" height=\"162\" role=\"img\" aria-label=\"Pyramide et cône de révolution\"><g font-family=\"Inter\" font-size=\"12\" fill=\"#1d2733\"><path d=\"M80 15L20 115L95 135L150 105Z\" fill=\"none\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><line x1=\"80\" y1=\"15\" x2=\"95\" y2=\"135\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><path d=\"M20 115L80 88L150 105M80 15V88\" fill=\"none\" stroke=\"#66717f\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"85\" y=\"156\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"12\">Pyramide</text><line x1=\"84\" y1=\"15\" x2=\"84\" y2=\"112\" stroke=\"#1f5fbf\" stroke-width=\"1.6\"/><text x=\"94\" y=\"75\" text-anchor=\"start\" fill=\"#1f5fbf\" font-size=\"12\" font-weight=\"600\">h</text><path d=\"M250 15L205 120M250 15L295 120\" fill=\"none\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><path d=\"M205 120A45 13 0 0 0 295 120\" fill=\"none\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><path d=\"M205 120A45 13 0 0 1 295 120\" fill=\"none\" stroke=\"#66717f\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"250\" y1=\"15\" x2=\"250\" y2=\"120\" stroke=\"#1f5fbf\" stroke-width=\"1.6\"/><line x1=\"250\" y1=\"120\" x2=\"295\" y2=\"120\" stroke=\"#1f5fbf\" stroke-width=\"1.6\"/><text x=\"242\" y=\"80\" text-anchor=\"end\" fill=\"#1f5fbf\" font-size=\"12\" font-weight=\"600\">h</text><text x=\"272\" y=\"115\" text-anchor=\"middle\" fill=\"#1f5fbf\" font-size=\"12\" font-weight=\"600\">r</text><text x=\"250\" y=\"156\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"12\">Cône</text></g></svg><p class=\"leg\">Pyramide et cône</p></div><ul><li><strong>Hauteur h :</strong> distance du sommet au plan de la base.</li><li><strong>Volume :</strong> aire de la base × hauteur ÷ 3, pour la pyramide comme pour le cône.</li><li><strong>Patron du cône :</strong> un disque et un secteur de disque.</li></ul><div class=\"defile\"><table><thead><tr><th>Solide</th><th>Volume</th></tr></thead><tbody><tr><td>Prisme et cylindre</td><td>aire de la base × h</td></tr><tr><td>Pyramide et cône</td><td>aire de la base × h ÷ 3</td></tr></tbody></table></div><p class=\"exemple\"><strong>Exemple.</strong> Une pyramide à base carrée de côté 6 cm a une hauteur de 10 cm. V = 36 × 10 ÷ 3 = 120 cm³.</p><p class=\"piege\"><strong>Piège :</strong> dans un cône, la génératrice (du sommet au bord de la base) n'est pas la hauteur. Le théorème de Pythagore relie rayon, hauteur et génératrice.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Calculer le volume d'une pyramide de base 24 cm² et de hauteur 7 cm.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 56,
         "u": "cm³"
        }
       ],
       "c": "24 × 7 ÷ 3 = 56 cm³."
      },
      {
       "q": "<p>Une pyramide a une base rectangulaire de 5 cm sur 8 cm et une hauteur de 9 cm. Calculer son volume.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 120,
         "u": "cm³"
        }
       ],
       "c": "40 × 9 ÷ 3 = 120 cm³."
      },
      {
       "q": "<p>Calculer le volume d'un cône de rayon 3 cm et de hauteur 7 cm, au dixième.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 66,
         "tol": 0.051,
         "u": "cm³"
        }
       ],
       "c": "9π × 7 ÷ 3 = 21π ≈ 66,0 cm³."
      },
      {
       "q": "<p>Combien de faces, d'arêtes et de sommets a une pyramide à base carrée ?</p>",
       "r": [
        {
         "l": "Faces",
         "t": "nombre",
         "v": 5
        },
        {
         "l": "Arêtes",
         "t": "nombre",
         "v": 8
        },
        {
         "l": "Sommets",
         "t": "nombre",
         "v": 5
        }
       ],
       "c": "5 faces, 8 arêtes et 5 sommets."
      },
      {
       "q": "<p>Un cône a une génératrice de 13 cm et un rayon de 5 cm. Calculer sa hauteur, puis son volume au cm³ près.</p>",
       "r": [
        {
         "l": "Hauteur",
         "t": "nombre",
         "v": 12,
         "u": "cm"
        },
        {
         "l": "Volume",
         "t": "nombre",
         "v": 314,
         "tol": 0.51,
         "u": "cm³"
        }
       ],
       "c": "h² = 169 − 25 = 144, donc h = 12 cm. V = 25π × 12 ÷ 3 = 100π ≈ 314 cm³."
      },
      {
       "q": "<p>Un cône et un cylindre ont la même base et la même hauteur. Combien de fois le contenu du cône faut-il pour remplir le cylindre ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 3,
         "u": "fois"
        }
       ],
       "c": "3 fois."
      },
      {
       "q": "<p>Une pyramide de volume 200 cm³ a une base de 50 cm². Calculer sa hauteur.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 12,
         "u": "cm"
        }
       ],
       "c": "h = 3 × 200 ÷ 50 = 12 cm."
      },
      {
       "q": "<p>La pyramide de Khéops avait à l'origine une base carrée d'environ 230 m de côté et une hauteur d'environ 147 m. Estimer son volume en millions de m³.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 2.6,
         "tol": 0.051,
         "u": "millions de m³"
        }
       ],
       "c": "230² × 147 ÷ 3 = 2 592 100 m³, soit environ 2,6 millions de m³."
      }
     ]
    },
    {
     "id": "4e-m10",
     "t": "10. Statistiques",
     "cours": "<ul><li><strong>Moyenne pondérée :</strong> on multiplie chaque valeur par son effectif (ou son coefficient), on additionne, puis on divise par la somme des effectifs.</li><li><strong>Médiane :</strong> valeur qui partage la série rangée en deux moitiés. Avec un nombre impair de valeurs, c'est celle du milieu. Avec un nombre pair, on prend la moyenne des deux valeurs centrales.</li><li><strong>Étendue :</strong> plus grande valeur − plus petite valeur. Elle mesure la dispersion.</li><li><strong>Tableur :</strong> <code>=MOYENNE(A1:A10)</code>, <code>=MEDIANE(A1:A10)</code>, <code>=MAX(A1:A10)-MIN(A1:A10)</code>.</li></ul><div class=\"defile\"><table><thead><tr><th>Délai de livraison en jours</th><th>8</th><th>10</th><th>13</th><th>16</th></tr></thead><tbody><tr><td>Nombre de commandes</td><td>2</td><td>5</td><td>6</td><td>2</td></tr></tbody></table></div><p class=\"exemple\"><strong>Exemple.</strong> Moyenne : (8 × 2 + 10 × 5 + 13 × 6 + 16 × 2) ÷ 15 = 176 ÷ 15 ≈ 11,7. La 8e valeur est 13, donc la médiane est 13. L'étendue est 8.</p><p class=\"piege\"><strong>Piège :</strong> on range la série avant de chercher la médiane. Une valeur extrême modifie beaucoup la moyenne, mais peu la médiane.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Donner la médiane et l'étendue de 7, 12, 5, 9, 15.</p>",
       "r": [
        {
         "l": "Médiane",
         "t": "nombre",
         "v": 9
        },
        {
         "l": "Étendue",
         "t": "nombre",
         "v": 10
        }
       ],
       "c": "Rangée : 5, 7, 9, 12, 15. Médiane 9, étendue 10."
      },
      {
       "q": "<p>Donner la médiane de 4, 11, 6, 9, 14, 8.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 8.5
        }
       ],
       "c": "Rangée : 4, 6, 8, 9, 11, 14. Médiane (8 + 9) ÷ 2 = 8,5."
      },
      {
       "q": "<p>Un dossier de candidature obtient 12 (coefficient 3), 9 (coefficient 2) et 15 (coefficient 1). Calculer la moyenne.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 11.5
        }
       ],
       "c": "(36 + 18 + 15) ÷ 6 = 69 ÷ 6 = 11,5."
      },
      {
       "q": "<p>Les salaires d'une équipe sont 1600, 1700, 1750, 1800 et 6000 €. Calculer moyenne et médiane. Laquelle décrit le mieux l'équipe ?</p>",
       "r": [
        {
         "l": "Moyenne",
         "t": "nombre",
         "v": 2570,
         "u": "€"
        },
        {
         "l": "Médiane",
         "t": "nombre",
         "v": 1750,
         "u": "€"
        },
        {
         "l": "Décrit le mieux l'équipe",
         "t": "choix",
         "c": [
          "la moyenne",
          "la médiane"
         ],
         "v": 1
        }
       ],
       "c": "Moyenne 12 850 ÷ 5 = 2570 €. Médiane 1750 €. La médiane, car 6000 € tire la moyenne vers le haut."
      },
      {
       "q": "<p>Quatre tailles ont pour moyenne 170 cm. Une cinquième personne mesure 180 cm. Calculer la nouvelle moyenne.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 172,
         "u": "cm"
        }
       ],
       "c": "(4 × 170 + 180) ÷ 5 = 860 ÷ 5 = 172 cm."
      },
      {
       "q": "<p>Écrire la formule de tableur qui calcule la moyenne des cellules B2 à B25.</p>",
       "r": [
        {
         "t": "texte",
         "v": [
          "=MOYENNE(B2:B25)"
         ]
        }
       ],
       "c": "<code>=MOYENNE(B2:B25)</code>."
      },
      {
       "q": "<p>Deux séries ont la même moyenne 10. L'une a une étendue de 2, l'autre de 16. Que peut-on dire ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "La première est regroupée autour de 10. La seconde est plus dispersée."
      },
      {
       "q": "<p>Dans le tableau du cours, quelle est la fréquence des délais supérieurs ou égaux à 13 jours ? Répondre en pourcentage arrondi à l'unité.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 53,
         "tol": 0.51,
         "u": "%"
        }
       ],
       "c": "8 ÷ 15 ≈ 0,53, soit 53 %."
      }
     ]
    },
    {
     "id": "4e-m11",
     "t": "11. Probabilités",
     "cours": "<ul><li><strong>Événement contraire (complémentaire) :</strong> il se réalise quand A ne se réalise pas. P(contraire de A) = 1 − P(A).</li><li><strong>Intersection A ∩ B :</strong> A et B se réalisent tous les deux.</li><li><strong>Union A ∪ B :</strong> au moins un des deux se réalise.</li><li><strong>Événements incompatibles :</strong> ils ne peuvent pas se réaliser en même temps. Dans ce cas, P(A ∪ B) = P(A) + P(B).</li><li><strong>Deux épreuves successives :</strong> on fait un tableau à double entrée ou un arbre pour lister les issues.</li><li><strong>Fluctuation :</strong> la fréquence observée varie d'un échantillon à l'autre. Elle se rapproche de la probabilité quand le nombre d'essais augmente.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> Une pièce est lancée deux fois. Issues : PP, PF, FP, FF. La probabilité d'obtenir au moins un « pile » est <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span>, soit 1 − <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">4</span></span>.</p><p class=\"piege\"><strong>Piège :</strong> PF et FP sont deux issues différentes. « Un pile et un face » a donc pour probabilité <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">4</span></span>, et non <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">3</span></span>.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>La probabilité de pluie est 0,35. Quelle est la probabilité qu'il ne pleuve pas ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.65
        }
       ],
       "c": "0,65."
      },
      {
       "q": "<p>Un dé est lancé. A : « nombre pair », B : « nombre supérieur ou égal à 4 ». Lister A ∩ B et A ∪ B.</p>",
       "r": [
        {
         "l": "A ∩ B",
         "t": "liste",
         "v": [
          4,
          6
         ]
        },
        {
         "l": "A ∪ B",
         "t": "liste",
         "v": [
          2,
          4,
          5,
          6
         ]
        }
       ],
       "c": "A ∩ B : 4 et 6. A ∪ B : 2, 4, 5 et 6."
      },
      {
       "q": "<p>Avec les données de l'exercice 2, calculer P(A ∩ B) et P(A ∪ B).</p>",
       "r": [
        {
         "l": "P(A ∩ B)",
         "t": "nombre",
         "v": 0.3333333333333333
        },
        {
         "l": "P(A ∪ B)",
         "t": "nombre",
         "v": 0.6666666666666666
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">6</span></span> = <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">3</span></span>, puis <span class=\"fr\"><span class=\"n\">4</span><span class=\"d\">6</span></span> = <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">3</span></span>."
      },
      {
       "q": "<p>Une pièce est lancée deux fois. Quelle est la probabilité d'obtenir deux « face » ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.25
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">4</span></span>."
      },
      {
       "q": "<p>Deux dés sont lancés. Combien y a-t-il d'issues ? Quelle est la probabilité d'obtenir une somme de 7 ?</p>",
       "r": [
        {
         "l": "Nombre d'issues",
         "t": "nombre",
         "v": 36
        },
        {
         "l": "Probabilité",
         "t": "nombre",
         "v": 0.16666666666666666
        }
       ],
       "c": "36 issues. Six donnent 7 : 1+6, 2+5, 3+4, 4+3, 5+2, 6+1. Probabilité <span class=\"fr\"><span class=\"n\">6</span><span class=\"d\">36</span></span> = <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">6</span></span>."
      },
      {
       "q": "<p>Avec deux dés, quelle est la probabilité d'obtenir un double ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.16666666666666666
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">6</span><span class=\"d\">36</span></span> = <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">6</span></span>."
      },
      {
       "q": "<p>Un sac contient 2 boules rouges et 1 bleue. Une boule est tirée, remise, puis une autre est tirée. Quelle est la probabilité d'obtenir deux rouges ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.4444444444444444
        }
       ],
       "c": "9 issues équiprobables, dont 2 × 2 = 4 favorables. Probabilité <span class=\"fr\"><span class=\"n\">4</span><span class=\"d\">9</span></span>."
      },
      {
       "q": "<p>Un dé lancé 60 fois donne 14 fois le 6. Un autre, lancé 6000 fois, donne 1400 fois le 6. Lequel semble truqué ? Expliquer.</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "le premier",
          "le second"
         ],
         "v": 1
        },
        {
         "l": "Explication",
         "t": "libre"
        }
       ],
       "c": "Les deux fréquences valent environ 0,233 contre 0,167 attendu. Sur 60 lancers, l'écart peut venir du hasard. Sur 6000 lancers, il est très improbable. Le second semble truqué."
      }
     ]
    },
    {
     "id": "4e-m12",
     "t": "12. Algorithmique : variables et conditions",
     "cours": "<ul><li><strong>Variable :</strong> une boîte nommée qui contient une valeur. « mettre x à 5 » remplace la valeur. « ajouter 2 à x » l'augmente de 2.</li><li><strong>Condition :</strong> « si … alors … sinon … » choisit les instructions à exécuter.</li><li><strong>Programme de calcul :</strong> suite d'opérations appliquées à un nombre de départ. Il se traduit par une expression littérale.</li></ul><pre>demander un nombre\nmettre x à réponse\nsi x &gt; 10 alors\n    dire x − 10\nsinon\n    dire 2 × x</pre><p class=\"exemple\"><strong>Exemple.</strong> Avec 14, le programme dit 4. Avec 6, il dit 12.</p><p class=\"exemple\"><strong>Exemple.</strong> « Choisir un nombre, ajouter 3, multiplier par 2, soustraire 6 » donne 2(x + 3) − 6 = 2x. Le résultat est toujours le double.</p><p class=\"piege\"><strong>Piège :</strong> « mettre x à 5 » efface l'ancienne valeur de x.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Que dit le programme du cours avec 10 ? Et avec 25 ?</p>",
       "r": [
        {
         "l": "Avec 10",
         "t": "nombre",
         "v": 20
        },
        {
         "l": "Avec 25",
         "t": "nombre",
         "v": 15
        }
       ],
       "c": "10 n'est pas supérieur à 10, donc 20. Avec 25 : 15."
      },
      {
       "q": "<p>Mettre a à 3, mettre b à 7, ajouter a à b, mettre a à b × 2. Donner a et b à la fin.</p>",
       "r": [
        {
         "l": "a",
         "t": "nombre",
         "v": 20
        },
        {
         "l": "b",
         "t": "nombre",
         "v": 10
        }
       ],
       "c": "b vaut 10 et a vaut 20."
      },
      {
       "q": "<p>Traduire par une expression : choisir un nombre, le multiplier par 5, ajouter 4.</p>",
       "r": [
        {
         "t": "litteral",
         "v": "5x+4"
        }
       ],
       "c": "5x + 4."
      },
      {
       "q": "<p>Avec le programme de l'exercice 3, quel nombre de départ donne 39 ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 7
        }
       ],
       "c": "5x + 4 = 39, donc x = 7."
      },
      {
       "q": "<p>Mettre s à 0, puis répéter 4 fois : ajouter 6 à s. Que vaut s ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 24
        }
       ],
       "c": "24."
      },
      {
       "q": "<p>Mettre s à 0 et n à 1, puis répéter 5 fois : ajouter n à s, ajouter 1 à n. Que vaut s ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 15
        }
       ],
       "c": "1 + 2 + 3 + 4 + 5 = 15."
      },
      {
       "q": "<p>Écrire un programme qui demande un âge et dit « tarif réduit » si l'âge est inférieur à 18, « plein tarif » sinon.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Demander l'âge, mettre âge à réponse. Si âge &lt; 18 alors dire « tarif réduit », sinon dire « plein tarif »."
      },
      {
       "q": "<p>Programme A : choisir un nombre, soustraire 1, multiplier par 4. Programme B : choisir un nombre, multiplier par 2, ajouter 6. Pour quel nombre donnent-ils le même résultat ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 5
        }
       ],
       "c": "4(x − 1) = 2x + 6. Donc 4x − 4 = 2x + 6, 2x = 10 et x = 5. Vérification : 16 et 16."
      }
     ]
    },
    {
     "id": "4e-m13",
     "t": "Évaluation finale de maths, sur 20",
     "cours": "",
     "pre": "<p>2 points par question. Objectif : 15 sur 20 avant de passer au niveau 3ème.</p>",
     "ex": [
      {
       "q": "<p>Calculer −6 × (−3) + 4 × (−7).</p>",
       "r": [
        {
         "t": "nombre",
         "v": -10
        }
       ],
       "c": "18 − 28 = −10."
      },
      {
       "q": "<p>Calculer (<span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span> − <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">6</span></span>) × <span class=\"fr\"><span class=\"n\">12</span><span class=\"d\">7</span></span>.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 1
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">7</span><span class=\"d\">12</span></span> × <span class=\"fr\"><span class=\"n\">12</span><span class=\"d\">7</span></span> = 1."
      },
      {
       "q": "<p>Donner la notation scientifique de 0,00072 et de 345 000 000.</p>",
       "r": [
        {
         "l": "0,00072",
         "t": "nombre",
         "sci": 1,
         "a": 7.2,
         "e": -4
        },
        {
         "l": "345 000 000",
         "t": "nombre",
         "sci": 1,
         "a": 3.45,
         "e": 8
        }
       ],
       "c": "7,2 × 10<sup>−4</sup>, puis 3,45 × 10<sup>8</sup>."
      },
      {
       "q": "<p>Résoudre 9x − 4 = 5x + 18.</p>",
       "r": [
        {
         "l": "x",
         "t": "nombre",
         "v": 5.5
        }
       ],
       "c": "4x = 22, donc x = 5,5."
      },
      {
       "q": "<p>Un prix de 150 € augmente de 8 %. Calculer le nouveau prix.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 162,
         "u": "€"
        }
       ],
       "c": "150 × 1,08 = 162 €."
      },
      {
       "q": "<p>Un triangle a des côtés de 20 cm, 21 cm et 29 cm. Est-il rectangle ?</p>",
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
       "c": "29² = 841 et 20² + 21² = 400 + 441 = 841. Oui, d'après la réciproque du théorème de Pythagore."
      },
      {
       "q": "<p>ABC est un triangle, I est le milieu de [AB], J celui de [AC] et IJ = 6,2 cm. Que peut-on dire de (IJ) et (BC) ? Calculer BC.</p>",
       "r": [
        {
         "l": "(IJ) et (BC) sont",
         "t": "choix",
         "c": [
          "parallèles",
          "perpendiculaires",
          "sécantes"
         ],
         "v": 0
        },
        {
         "l": "BC",
         "t": "nombre",
         "v": 12.4,
         "u": "cm"
        }
       ],
       "c": "Elles sont parallèles. BC = 12,4 cm."
      },
      {
       "q": "<p>Calculer le volume d'un cône de rayon 6 cm et de hauteur 10 cm, au cm³ près.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 377,
         "tol": 0.51,
         "u": "cm³"
        }
       ],
       "c": "36π × 10 ÷ 3 = 120π ≈ 377 cm³."
      },
      {
       "q": "<p>Donner la moyenne, la médiane et l'étendue de 3, 8, 10, 4, 15, 8.</p>",
       "r": [
        {
         "l": "Moyenne",
         "t": "nombre",
         "v": 8
        },
        {
         "l": "Médiane",
         "t": "nombre",
         "v": 8
        },
        {
         "l": "Étendue",
         "t": "nombre",
         "v": 12
        }
       ],
       "c": "Moyenne 48 ÷ 6 = 8. Rangée : 3, 4, 8, 8, 10, 15. Médiane 8, étendue 12."
      },
      {
       "q": "<p>Deux dés sont lancés. Quelle est la probabilité d'obtenir une somme supérieure ou égale à 10 ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.16666666666666666
        }
       ],
       "c": "Somme 10 : 3 issues. Somme 11 : 2. Somme 12 : 1. Probabilité <span class=\"fr\"><span class=\"n\">6</span><span class=\"d\">36</span></span> = <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">6</span></span>."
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
     "id": "4e-p1",
     "t": "1. Masse volumique et conservation de la masse",
     "cours": "<ul><li><strong>Masse volumique :</strong> ρ = m ÷ V. Donc m = ρ × V et V = m ÷ ρ.</li><li><strong>Unités :</strong> g/cm³, g/mL ou kg/m³. 1 g/cm³ = 1000 kg/m³.</li><li><strong>Identifier une substance :</strong> on mesure m et V, on calcule ρ, on compare à une table.</li></ul><div class=\"defile\"><table><thead><tr><th>Substance</th><th>ρ en g/cm³</th></tr></thead><tbody><tr><td>Eau liquide</td><td>1,00</td></tr><tr><td>Glace</td><td>0,92</td></tr><tr><td>Aluminium</td><td>2,70</td></tr><tr><td>Fer</td><td>7,87</td></tr><tr><td>Cuivre</td><td>8,96</td></tr><tr><td>Or</td><td>19,3</td></tr></tbody></table></div><h4>Mesurer un volume</h4><ul><li><strong>Liquide :</strong> on lit le bas de la courbe formée par le liquide dans l'éprouvette graduée.</li><li><strong>Solide de forme quelconque :</strong> par déplacement d'eau. Volume = niveau final − niveau initial.</li></ul><h4>Conservation</h4><p>Lors d'un changement d'état, d'une dissolution ou d'une transformation chimique, la masse totale est conservée dans un système fermé.</p><p class=\"exemple\"><strong>Exemple.</strong> Un objet de 54 g fait monter l'eau de 50 mL à 70 mL. V = 20 cm³. ρ = 54 ÷ 20 = 2,7 g/cm³. L'objet peut être en aluminium.</p><p class=\"piege\"><strong>Piège :</strong> la masse volumique caractérise la substance, pas la taille de l'objet. Un clou et une poutre en fer ont la même.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Un liquide de 250 mL a une masse de 200 g. Calculer sa masse volumique.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.8,
         "u": "g/mL"
        }
       ],
       "c": "0,8 g/mL."
      },
      {
       "q": "<p>Calculer la masse de 30 cm³ de cuivre.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 268.8,
         "u": "g"
        }
       ],
       "c": "8,96 × 30 = 268,8 g."
      },
      {
       "q": "<p>Calculer le volume de 787 g de fer.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 100,
         "u": "cm³"
        }
       ],
       "c": "787 ÷ 7,87 = 100 cm³."
      },
      {
       "q": "<p>Une bague de 9,65 g fait monter l'eau de 20,0 mL à 20,5 mL. Est-elle en or pur ?</p>",
       "r": [
        {
         "l": "Masse volumique",
         "t": "nombre",
         "v": 19.3,
         "u": "g/cm³"
        },
        {
         "l": "Compatible avec l'or pur",
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 0
        }
       ],
       "c": "9,65 ÷ 0,5 = 19,3 g/cm³. Le résultat est compatible avec l'or pur."
      },
      {
       "q": "<p>Convertir 2,7 g/cm³ en kg/m³.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 2700,
         "u": "kg/m³"
        }
       ],
       "c": "2700 kg/m³."
      },
      {
       "q": "<p>Pourquoi un glaçon flotte-t-il sur l'eau ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "La masse volumique de la glace est inférieure à celle de l'eau liquide."
      },
      {
       "q": "<p>10 g de réactifs réagissent dans un flacon fermé. Quelle est la masse des produits ? Et si le flacon est ouvert et qu'un gaz s'échappe ?</p>",
       "r": [
        {
         "l": "Flacon fermé",
         "t": "nombre",
         "v": 10,
         "u": "g"
        },
        {
         "l": "Flacon ouvert",
         "t": "libre"
        }
       ],
       "c": "10 g. Flacon ouvert : la balance indique moins, car le gaz est parti, mais la masse totale reste conservée."
      }
     ]
    },
    {
     "id": "4e-p2",
     "t": "2. Atomes et molécules",
     "cours": "<ul><li><strong>Atome :</strong> constituant de base de la matière. Chaque sorte d'atome a un symbole : H (hydrogène), C (carbone), N (azote), O (oxygène), Fe (fer), Cu (cuivre).</li><li><strong>Molécule :</strong> assemblage d'atomes liés. Sa formule indique la nature et le nombre d'atomes.</li></ul><div class=\"defile\"><table><thead><tr><th>Molécule</th><th>Formule</th><th>Composition</th></tr></thead><tbody><tr><td>Dioxygène</td><td>O<sub>2</sub></td><td>2 O</td></tr><tr><td>Dihydrogène</td><td>H<sub>2</sub></td><td>2 H</td></tr><tr><td>Diazote</td><td>N<sub>2</sub></td><td>2 N</td></tr><tr><td>Eau</td><td>H<sub>2</sub>O</td><td>2 H et 1 O</td></tr><tr><td>Dioxyde de carbone</td><td>CO<sub>2</sub></td><td>1 C et 2 O</td></tr><tr><td>Méthane</td><td>CH<sub>4</sub></td><td>1 C et 4 H</td></tr></tbody></table></div><ul><li><strong>Air sec :</strong> environ 78 % de diazote, 21 % de dioxygène et 1 % d'autres gaz.</li><li><strong>Corps pur moléculaire :</strong> toutes les molécules sont identiques.</li><li><strong>Transformation chimique :</strong> les atomes se réorganisent. Aucun n'est créé ni détruit.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> Combustion du carbone : le carbone C et le dioxygène O<sub>2</sub> donnent le dioxyde de carbone CO<sub>2</sub>. Il y a 1 C et 2 O avant et après.</p><p class=\"piege\"><strong>Piège :</strong> 2 O désigne deux atomes séparés. O<sub>2</sub> désigne une molécule de deux atomes liés.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Donner la composition de la molécule de butane C<sub>4</sub>H<sub>10</sub>.</p>",
       "r": [
        {
         "l": "Atomes de carbone",
         "t": "nombre",
         "v": 4
        },
        {
         "l": "Atomes d'hydrogène",
         "t": "nombre",
         "v": 10
        }
       ],
       "c": "4 atomes de carbone et 10 atomes d'hydrogène."
      },
      {
       "q": "<p>Écrire la formule d'une molécule formée d'un atome d'azote et de trois atomes d'hydrogène.</p>",
       "r": [
        {
         "t": "texte",
         "v": [
          "NH3"
         ]
        }
       ],
       "c": "NH<sub>3</sub>, l'ammoniac."
      },
      {
       "q": "<p>Combien d'atomes contiennent trois molécules d'eau ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 9,
         "u": "atomes"
        }
       ],
       "c": "3 × 3 = 9 atomes."
      },
      {
       "q": "<p>Quelle est la différence entre 3 O<sub>2</sub> et O<sub>3</sub> ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "3 O<sub>2</sub> : trois molécules de deux atomes. O<sub>3</sub> : une molécule de trois atomes, l'ozone."
      },
      {
       "q": "<p>Classer en corps pur ou mélange : air, dioxyde de carbone, eau pure.</p>",
       "r": [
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
         "l": "Dioxyde de carbone",
         "t": "choix",
         "c": [
          "corps pur",
          "mélange"
         ],
         "v": 0
        },
        {
         "l": "Eau pure",
         "t": "choix",
         "c": [
          "corps pur",
          "mélange"
         ],
         "v": 0
        }
       ],
       "c": "Mélange, corps pur, corps pur."
      },
      {
       "q": "<p>Quel volume de dioxygène contient une pièce de 50 m³ d'air ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 10.5,
         "u": "m³"
        }
       ],
       "c": "0,21 × 50 = 10,5 m³."
      },
      {
       "q": "<p>Vérifier que la transformation « CH<sub>4</sub> et 2 O<sub>2</sub> donnent CO<sub>2</sub> et 2 H<sub>2</sub>O » conserve les atomes.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Avant : 1 C, 4 H, 4 O. Après : 1 C, 4 H, 2 + 2 = 4 O. Les atomes sont conservés."
      }
     ]
    },
    {
     "id": "4e-p3",
     "t": "3. Combustions et transformations chimiques",
     "cours": "<ul><li><strong>Bilan :</strong> réactifs → produits. La flèche se lit « donnent ».</li><li><strong>Combustion du carbone :</strong> carbone + dioxygène → dioxyde de carbone.</li><li><strong>Combustion complète du méthane :</strong> méthane + dioxygène → dioxyde de carbone + eau.</li><li><strong>Combustion incomplète :</strong> par manque de dioxygène, il se forme du carbone (fumée noire) et du monoxyde de carbone CO, gaz toxique.</li><li><strong>Équation de réaction :</strong> elle remplace les noms par des formules. Les coefficients assurent la conservation des atomes.</li><li><strong>Tests :</strong> l'eau de chaux se trouble avec le dioxyde de carbone. Une bûchette incandescente se rallume dans le dioxygène.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> CH<sub>4</sub> + 2 O<sub>2</sub> → CO<sub>2</sub> + 2 H<sub>2</sub>O.</p><p class=\"exemple\"><strong>Exemple.</strong> 6 g de carbone réagissent entièrement avec 16 g de dioxygène. Il se forme 6 + 16 = 22 g de dioxyde de carbone.</p><p class=\"piege\"><strong>Sécurité :</strong> le monoxyde de carbone est mortel, invisible et sans odeur. On aère et on fait entretenir les appareils de chauffage. En cas de doute, on sort et on appelle le 18, le 15 ou le 112.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Écrire le bilan de la combustion complète du butane, qui produit du dioxyde de carbone et de l'eau.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Butane + dioxygène → dioxyde de carbone + eau."
      },
      {
       "q": "<p>Quel gaz trouble l'eau de chaux ?</p>",
       "r": [
        {
         "t": "texte",
         "v": [
          "dioxyde de carbone",
          "CO2"
         ]
        }
       ],
       "c": "Le dioxyde de carbone."
      },
      {
       "q": "<p>3 g de carbone produisent 11 g de dioxyde de carbone. Quelle masse de dioxygène a réagi ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 8,
         "u": "g"
        }
       ],
       "c": "11 − 3 = 8 g."
      },
      {
       "q": "<p>Pourquoi une combustion en local mal aéré est-elle dangereuse ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Le manque de dioxygène entraîne une combustion incomplète, qui produit du monoxyde de carbone toxique."
      },
      {
       "q": "<p>L'équation C + O<sub>2</sub> → CO<sub>2</sub> est-elle équilibrée ? Justifier.</p>",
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
       "c": "Oui. 1 C et 2 O de chaque côté."
      },
      {
       "q": "<p>Équilibrer : … H<sub>2</sub> + O<sub>2</sub> → … H<sub>2</sub>O.</p>",
       "r": [
        {
         "l": "Devant H<sub>2</sub>",
         "t": "nombre",
         "v": 2
        },
        {
         "l": "Devant H<sub>2</sub>O",
         "t": "nombre",
         "v": 2
        }
       ],
       "c": "2 H<sub>2</sub> + O<sub>2</sub> → 2 H<sub>2</sub>O."
      },
      {
       "q": "<p>Comment vérifier qu'un gaz est du dioxygène ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Une bûchette incandescente se rallume au contact du gaz."
      }
     ]
    },
    {
     "id": "4e-p4",
     "t": "4. Vitesse, son et signaux",
     "cours": "<ul><li><strong>Vitesse :</strong> v = d ÷ t. La vitesse a une valeur, une direction et un sens.</li><li><strong>Mouvements :</strong> uniforme (vitesse constante), accéléré (vitesse qui augmente), ralenti (vitesse qui diminue).</li><li><strong>Vitesse de la lumière dans le vide :</strong> environ 300 000 km/s, soit 3 × 10<sup>8</sup> m/s.</li><li><strong>Vitesse du son dans l'air :</strong> environ 340 m/s. Dans l'eau : environ 1500 m/s.</li><li><strong>Fréquence :</strong> nombre de vibrations par seconde, en hertz (Hz). Plus elle est élevée, plus le son est aigu.</li><li><strong>Infrasons :</strong> moins de 20 Hz. <strong>Ultrasons :</strong> plus de 20 000 Hz.</li><li><strong>Mesurer avec un écho :</strong> le signal fait l'aller-retour. d = v × t ÷ 2.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> Un sonar envoie un ultrason dans l'eau. L'écho revient après 0,4 s. d = 1500 × 0,4 ÷ 2 = 300 m.</p><p class=\"piege\"><strong>Piège :</strong> oublier de diviser par 2 lors d'un écho donne une distance deux fois trop grande.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Le Soleil est à 150 millions de km. Combien de temps met sa lumière pour arriver ? Répondre en secondes, puis en minutes et secondes.</p>",
       "r": [
        {
         "l": "En secondes",
         "t": "nombre",
         "v": 500,
         "u": "s"
        },
        {
         "l": "Minutes",
         "t": "nombre",
         "v": 8,
         "u": "min"
        },
        {
         "l": "Secondes restantes",
         "t": "nombre",
         "v": 20,
         "u": "s"
        }
       ],
       "c": "150 000 000 ÷ 300 000 = 500 s, soit 8 min 20 s."
      },
      {
       "q": "<p>Un bus passe de 0 à 50 km/h. Quel est le type de mouvement ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "uniforme",
          "accéléré",
          "ralenti"
         ],
         "v": 1
        }
       ],
       "c": "Accéléré."
      },
      {
       "q": "<p>Un télémètre à ultrasons reçoit un écho après 0,02 s dans l'air. Calculer la distance.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 3.4,
         "u": "m"
        }
       ],
       "c": "340 × 0,02 ÷ 2 = 3,4 m."
      },
      {
       "q": "<p>Une corde vibre 660 fois en 1,5 s. Calculer la fréquence.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 440,
         "u": "Hz"
        }
       ],
       "c": "660 ÷ 1,5 = 440 Hz."
      },
      {
       "q": "<p>Quel son est le plus aigu : 200 Hz ou 2000 Hz ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "200 Hz",
          "2000 Hz"
         ],
         "v": 1
        }
       ],
       "c": "2000 Hz."
      },
      {
       "q": "<p>Un signal laser met 2,56 s pour aller sur la Lune et revenir. Calculer la distance Terre-Lune.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 384000,
         "u": "km"
        }
       ],
       "c": "300 000 × 2,56 ÷ 2 = 384 000 km."
      },
      {
       "q": "<p>Pourquoi l'éclair est-il vu avant que le tonnerre soit entendu ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "La lumière va beaucoup plus vite que le son."
      }
     ]
    },
    {
     "id": "4e-p5",
     "t": "5. Forces et poids",
     "cours": "<ul><li><strong>Force :</strong> elle modélise une action mécanique. Elle a une direction, un sens, une valeur en newtons (N) et un point d'application. Elle se représente par une flèche et se mesure au dynamomètre.</li><li><strong>Masse m :</strong> elle mesure la matière contenue dans l'objet, en kg. Elle ne dépend pas du lieu.</li><li><strong>Poids P :</strong> force exercée par un astre sur un objet proche. Il est vertical, dirigé vers le centre de l'astre.</li><li><strong>Relation :</strong> P = m × g. Sur Terre, g ≈ 9,8 N/kg. Sur la Lune, g ≈ 1,6 N/kg.</li></ul><div class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 270 152\" width=\"270\" height=\"152\" role=\"img\" aria-label=\"Deux forces sur un livre posé sur une table\"><g font-family=\"Inter\" font-size=\"12\" fill=\"#1d2733\"><line x1=\"30\" y1=\"110\" x2=\"230\" y2=\"110\" stroke=\"#66717f\" stroke-width=\"1.4\"/><rect x=\"95\" y=\"60\" width=\"70\" height=\"50\" fill=\"#e9eef4\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><circle cx=\"130\" cy=\"85\" r=\"2.6\" fill=\"#1d2733\"/><line x1=\"130\" y1=\"85\" x2=\"130.0\" y2=\"136.0\" stroke=\"#1f5fbf\" stroke-width=\"2\"/><polygon points=\"130,145 125.5,136.0 134.5,136.0\" fill=\"#1f5fbf\" stroke=\"#1f5fbf\" stroke-width=\"0.5\"/><line x1=\"130\" y1=\"85\" x2=\"130.0\" y2=\"34.0\" stroke=\"#b3541e\" stroke-width=\"2\"/><polygon points=\"130,25 134.5,34.0 125.5,34.0\" fill=\"#b3541e\" stroke=\"#b3541e\" stroke-width=\"0.5\"/><text x=\"140\" y=\"142\" text-anchor=\"start\" fill=\"#1f5fbf\" font-size=\"12\" font-weight=\"600\">poids</text><text x=\"140\" y=\"32\" text-anchor=\"start\" fill=\"#b3541e\" font-size=\"12\" font-weight=\"600\">action du support</text></g></svg><p class=\"leg\">Livre posé sur une table</p></div><ul><li><strong>Équilibre :</strong> un objet immobile soumis à deux forces subit deux forces de même direction, de même valeur et de sens contraires.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> Une personne de 60 kg a un poids de 60 × 9,8 = 588 N sur Terre, et de 60 × 1,6 = 96 N sur la Lune.</p><p class=\"piege\"><strong>Piège :</strong> la balance affiche des kilogrammes, donc une masse. Le poids s'exprime en newtons.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Calculer le poids d'un sac de 12 kg sur Terre.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 117.6,
         "u": "N"
        }
       ],
       "c": "12 × 9,8 = 117,6 N."
      },
      {
       "q": "<p>Quelle est la masse d'un objet dont le poids sur Terre est 245 N ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 25,
         "u": "kg"
        }
       ],
       "c": "245 ÷ 9,8 = 25 kg."
      },
      {
       "q": "<p>Une roche a une masse de 5 kg sur la Lune. Quelle est sa masse sur Terre ? Quel est son poids sur la Lune ?</p>",
       "r": [
        {
         "l": "Masse sur Terre",
         "t": "nombre",
         "v": 5,
         "u": "kg"
        },
        {
         "l": "Poids sur la Lune",
         "t": "nombre",
         "v": 8,
         "u": "N"
        }
       ],
       "c": "5 kg. Poids sur la Lune : 5 × 1,6 = 8 N."
      },
      {
       "q": "<p>Donner la direction et le sens du poids.</p>",
       "r": [
        {
         "l": "Direction",
         "t": "choix",
         "c": [
          "horizontale",
          "verticale"
         ],
         "v": 1
        },
        {
         "l": "Sens",
         "t": "choix",
         "c": [
          "vers le bas",
          "vers le haut"
         ],
         "v": 0
        }
       ],
       "c": "Verticale, vers le bas (vers le centre de la Terre)."
      },
      {
       "q": "<p>Un livre immobile sur une table a un poids de 8 N. Donner les caractéristiques de la force exercée par la table.</p>",
       "r": [
        {
         "l": "Direction",
         "t": "choix",
         "c": [
          "horizontale",
          "verticale"
         ],
         "v": 1
        },
        {
         "l": "Sens",
         "t": "choix",
         "c": [
          "vers le bas",
          "vers le haut"
         ],
         "v": 1
        },
        {
         "l": "Valeur",
         "t": "nombre",
         "v": 8,
         "u": "N"
        }
       ],
       "c": "Verticale, vers le haut, 8 N, appliquée au contact entre la table et le livre."
      },
      {
       "q": "<p>Sur Mars, un objet de 10 kg pèse 37 N. Calculer g sur Mars.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 3.7,
         "u": "N/kg"
        }
       ],
       "c": "37 ÷ 10 = 3,7 N/kg."
      },
      {
       "q": "<p>À l'échelle 1 cm pour 20 N, quelle longueur a la flèche d'une force de 70 N ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 3.5,
         "u": "cm"
        }
       ],
       "c": "70 ÷ 20 = 3,5 cm."
      }
     ]
    },
    {
     "id": "4e-p6",
     "t": "6. Tension, intensité, puissance et énergie",
     "cours": "<ul><li><strong>Intensité I :</strong> mesure le débit du courant, en ampères (A). L'ampèremètre se branche en série.</li><li><strong>Tension U :</strong> mesure la différence d'état électrique entre deux points, en volts (V). Le voltmètre se branche en dérivation.</li><li><strong>Puissance électrique :</strong> P = U × I, en watts (W), pour un appareil chauffant comme un radiateur.</li><li><strong>Énergie :</strong> E = P × t. En kWh si P est en kW et t en heures. En joules si P est en W et t en secondes.</li><li><strong>Équivalence :</strong> 1 kWh = 3 600 000 J.</li><li><strong>Valeurs nominales :</strong> tension et puissance d'un fonctionnement normal, indiquées sur l'appareil.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> Un radiateur branché sur 230 V est traversé par 8 A. P = 230 × 8 = 1840 W. En 5 h, E = 1,84 × 5 = 9,2 kWh.</p><p class=\"piege\"><strong>Sécurité :</strong> trop d'appareils sur une multiprise augmentent l'intensité et peuvent provoquer un incendie. Le disjoncteur coupe le circuit en cas d'intensité trop forte. Ne pas réaliser de mesure sur le secteur.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Quel appareil mesure une tension ? Comment se branche-t-il ?</p>",
       "r": [
        {
         "l": "Appareil",
         "t": "texte",
         "v": [
          "voltmètre"
         ]
        },
        {
         "l": "Branchement",
         "t": "choix",
         "c": [
          "en série",
          "en dérivation"
         ],
         "v": 1
        }
       ],
       "c": "Le voltmètre, en dérivation."
      },
      {
       "q": "<p>Une lampe fonctionne sous 6 V avec une intensité de 0,5 A. Calculer sa puissance.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 3,
         "u": "W"
        }
       ],
       "c": "3 W."
      },
      {
       "q": "<p>Un four de 2300 W est branché sur 230 V. Calculer l'intensité.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 10,
         "u": "A"
        }
       ],
       "c": "2300 ÷ 230 = 10 A."
      },
      {
       "q": "<p>Un lave-linge de 2000 W fonctionne 1 h 15 min à cette puissance. Calculer l'énergie en kWh.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 2.5,
         "u": "kWh"
        }
       ],
       "c": "2 × 1,25 = 2,5 kWh."
      },
      {
       "q": "<p>Une multiprise supporte 16 A sous 230 V. Peut-elle alimenter un radiateur de 2000 W et une bouilloire de 2200 W ?</p>",
       "r": [
        {
         "l": "Puissance maximale",
         "t": "nombre",
         "v": 3680,
         "u": "W"
        },
        {
         "l": "Total demandé",
         "t": "nombre",
         "v": 4200,
         "u": "W"
        },
        {
         "l": "Possible",
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 1
        }
       ],
       "c": "Puissance maximale : 230 × 16 = 3680 W. Total demandé : 4200 W. Non."
      },
      {
       "q": "<p>Convertir 2,5 kWh en joules, en notation scientifique.</p>",
       "r": [
        {
         "t": "nombre",
         "sci": 1,
         "a": 9,
         "e": 6,
         "u": "J"
        }
       ],
       "c": "2,5 × 3 600 000 = 9 × 10<sup>6</sup> J."
      },
      {
       "q": "<p>Une veille de 3 W dure toute l'année (365 jours). Calculer l'énergie en kWh, puis le coût à 0,20 € le kWh.</p>",
       "r": [
        {
         "l": "Énergie",
         "t": "nombre",
         "v": 26.3,
         "tol": 0.051,
         "u": "kWh"
        },
        {
         "l": "Coût",
         "t": "nombre",
         "v": 5.26,
         "tol": 0.011,
         "u": "€"
        }
       ],
       "c": "3 × 24 × 365 = 26 280 Wh ≈ 26,3 kWh. Coût d'environ 5,26 €."
      }
     ]
    },
    {
     "id": "4e-p7",
     "t": "Évaluation finale de physique-chimie, sur 20",
     "cours": "",
     "pre": "<p>2 points par question. Objectif : 15 sur 20 avant de passer au niveau 3ème.</p>",
     "ex": [
      {
       "q": "<p>Un bloc de 135 g a un volume de 50 cm³. Calculer sa masse volumique et proposer une substance.</p>",
       "r": [
        {
         "l": "Masse volumique",
         "t": "nombre",
         "v": 2.7,
         "u": "g/cm³"
        },
        {
         "l": "Substance",
         "t": "texte",
         "v": [
          "aluminium"
         ]
        }
       ],
       "c": "2,7 g/cm³. Probablement de l'aluminium."
      },
      {
       "q": "<p>Donner la composition de la molécule de glucose C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>.</p>",
       "r": [
        {
         "l": "Carbone",
         "t": "nombre",
         "v": 6
        },
        {
         "l": "Hydrogène",
         "t": "nombre",
         "v": 12
        },
        {
         "l": "Oxygène",
         "t": "nombre",
         "v": 6
        }
       ],
       "c": "6 atomes de carbone, 12 d'hydrogène et 6 d'oxygène."
      },
      {
       "q": "<p>Citer les deux principaux gaz de l'air et leurs proportions.</p>",
       "r": [
        {
         "l": "Diazote",
         "t": "nombre",
         "v": 78,
         "tol": 1,
         "u": "%"
        },
        {
         "l": "Dioxygène",
         "t": "nombre",
         "v": 21,
         "tol": 1,
         "u": "%"
        }
       ],
       "c": "Diazote, environ 78 %. Dioxygène, environ 21 %."
      },
      {
       "q": "<p>12 g de carbone réagissent avec 32 g de dioxygène. Quelle masse de dioxyde de carbone se forme ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 44,
         "u": "g"
        }
       ],
       "c": "44 g."
      },
      {
       "q": "<p>Équilibrer : CH<sub>4</sub> + … O<sub>2</sub> → CO<sub>2</sub> + … H<sub>2</sub>O.</p>",
       "r": [
        {
         "l": "Devant O<sub>2</sub>",
         "t": "nombre",
         "v": 2
        },
        {
         "l": "Devant H<sub>2</sub>O",
         "t": "nombre",
         "v": 2
        }
       ],
       "c": "CH<sub>4</sub> + 2 O<sub>2</sub> → CO<sub>2</sub> + 2 H<sub>2</sub>O."
      },
      {
       "q": "<p>Un écho de sonar revient après 1,2 s dans l'eau (1500 m/s). Calculer la profondeur.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 900,
         "u": "m"
        }
       ],
       "c": "1500 × 1,2 ÷ 2 = 900 m."
      },
      {
       "q": "<p>Un son de 15 Hz est-il audible ? Comment l'appelle-t-on ?</p>",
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
          "infrason",
          "infrasons"
         ]
        }
       ],
       "c": "Non. C'est un infrason."
      },
      {
       "q": "<p>Calculer le poids sur Terre d'une valise de 23 kg.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 225.4,
         "u": "N"
        }
       ],
       "c": "23 × 9,8 = 225,4 N."
      },
      {
       "q": "<p>Un sèche-cheveux de 1840 W est branché sur 230 V. Calculer l'intensité.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 8,
         "u": "A"
        }
       ],
       "c": "8 A."
      },
      {
       "q": "<p>Il fonctionne 15 min. Calculer l'énergie en kWh.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.46,
         "u": "kWh"
        }
       ],
       "c": "1,84 × 0,25 = 0,46 kWh."
      }
     ],
     "ctl": 1
    }
   ]
  }
 ]
});
