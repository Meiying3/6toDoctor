(window.NIVEAUX ??= []).push({
 "id": "6e",
 "n": "6ème",
 "mat": [
  {
   "n": "Maths",
   "ch": [
    {
     "id": "6e-m1",
     "t": "1. Nombres entiers et décimaux",
     "cours": "<p>Chaque chiffre a une valeur qui dépend de sa place. Un rang vaut 10 fois le rang situé à sa droite.</p><div class=\"defile\"><table><thead><tr><th>Centaines</th><th>Dizaines</th><th>Unités</th><th>Dixièmes</th><th>Centièmes</th><th>Millièmes</th></tr></thead><tbody><tr><td>4</td><td>0</td><td>7</td><td>2</td><td>5</td><td>6</td></tr></tbody></table></div><p>Ce tableau représente 407,256.</p><ul><li>Un dixième s’écrit <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">10</span></span> ou 0,1. Un centième s’écrit <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">100</span></span> ou 0,01. Un millième s’écrit <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">1000</span></span> ou 0,001.</li><li>Un zéro ajouté à la fin de la partie décimale ne change rien : 3,5 = 3,50.</li><li><strong>Comparer :</strong> on compare d’abord les parties entières, puis les dixièmes, puis les centièmes.</li><li><strong>Encadrer à l’unité :</strong> on place le nombre entre deux entiers qui se suivent.</li><li><strong>Arrondir :</strong> on regarde le chiffre juste après le rang voulu. De 0 à 4, on garde le chiffre. De 5 à 9, on ajoute 1.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> On compare 5,7 et 5,68. Les parties entières sont égales. Côté dixièmes, 7 est plus grand que 6. Donc 5,7 &gt; 5,68, même si 5,68 a plus de chiffres.</p><p class=\"piege\"><strong>Piège :</strong> 5,68 ne se lit pas « 5 et 68 » pour comparer. On écrit 5,70 et 5,68 pour éviter l’erreur.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Dans 4 583,269, quel est le chiffre des centaines ? Et celui des centièmes ?</p>",
       "r": [
        {
         "l": "Centaines",
         "t": "nombre",
         "v": 5
        },
        {
         "l": "Centièmes",
         "t": "nombre",
         "v": 6
        }
       ],
       "c": "Centaines : 5. Centièmes : 6."
      },
      {
       "q": "<p>Écrire en nombre décimal : 7 unités et 4 centièmes.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 7.04,
         "dec": 1
        }
       ],
       "c": "7,04. Il n’y a aucun dixième, d’où le zéro."
      },
      {
       "q": "<p>Écrire <span class=\"fr\"><span class=\"n\">23</span><span class=\"d\">10</span></span> et <span class=\"fr\"><span class=\"n\">508</span><span class=\"d\">100</span></span> en nombres décimaux.</p>",
       "r": [
        {
         "l": "<span class=\"fr\"><span class=\"n\">23</span><span class=\"d\">10</span></span>",
         "t": "nombre",
         "v": 2.3,
         "dec": 1
        },
        {
         "l": "<span class=\"fr\"><span class=\"n\">508</span><span class=\"d\">100</span></span>",
         "t": "nombre",
         "v": 5.08,
         "dec": 1
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">23</span><span class=\"d\">10</span></span> = 2,3 et <span class=\"fr\"><span class=\"n\">508</span><span class=\"d\">100</span></span> = 5,08."
      },
      {
       "q": "<p>Compléter avec &lt;, &gt; ou = : 6,3 et 6,29. Puis 0,8 et 0,80. Puis 12,05 et 12,5.</p>",
       "r": [
        {
         "l": "6,3 … 6,29",
         "t": "choix",
         "c": [
          "&lt;",
          "&gt;",
          "="
         ],
         "v": 1
        },
        {
         "l": "0,8 … 0,80",
         "t": "choix",
         "c": [
          "&lt;",
          "&gt;",
          "="
         ],
         "v": 2
        },
        {
         "l": "12,05 … 12,5",
         "t": "choix",
         "c": [
          "&lt;",
          "&gt;",
          "="
         ],
         "v": 0
        }
       ],
       "c": "6,3 &gt; 6,29. 0,8 = 0,80. 12,05 &lt; 12,5."
      },
      {
       "q": "<p>Ranger dans l’ordre croissant : 3,4 et 3,04 et 3,45 et 3,405.</p>",
       "r": [
        {
         "t": "liste",
         "v": [
          3.04,
          3.4,
          3.405,
          3.45
         ],
         "ordre": 1
        }
       ],
       "c": "3,04 &lt; 3,4 &lt; 3,405 &lt; 3,45."
      },
      {
       "q": "<p>Encadrer 17,83 par deux entiers qui se suivent.</p>",
       "r": [
        {
         "l": "Entier juste avant",
         "t": "nombre",
         "v": 17
        },
        {
         "l": "Entier juste après",
         "t": "nombre",
         "v": 18
        }
       ],
       "c": "17 &lt; 17,83 &lt; 18."
      },
      {
       "q": "<p>Arrondir 8,476 à l’unité, au dixième, puis au centième.</p>",
       "r": [
        {
         "l": "À l’unité",
         "t": "nombre",
         "v": 8
        },
        {
         "l": "Au dixième",
         "t": "nombre",
         "v": 8.5
        },
        {
         "l": "Au centième",
         "t": "nombre",
         "v": 8.48
        }
       ],
       "c": "À l’unité : 8. Au dixième : 8,5. Au centième : 8,48."
      },
      {
       "q": "<p>Donner un nombre compris entre 2,6 et 2,7.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 2.65,
         "tol": 0.0499999
        }
       ],
       "c": "Par exemple 2,65. Tout nombre comme 2,61 ou 2,699 convient aussi."
      }
     ]
    },
    {
     "id": "6e-m2",
     "t": "2. Additionner, soustraire et multiplier",
     "cours": "<ul><li><strong>Addition et soustraction :</strong> on aligne les virgules, puis on complète avec des zéros si besoin.</li><li><strong>Multiplier par 10, 100 ou 1000 :</strong> chaque chiffre prend une valeur 10, 100 ou 1000 fois plus grande. Exemple : 3,47 × 100 = 347.</li><li><strong>Multiplier par 0,1, par 0,01 ou par 0,001 :</strong> cela revient à diviser par 10, 100 ou 1000. Exemple : 52 × 0,1 = 5,2.</li><li><strong>Multiplier deux décimaux :</strong> on calcule sans les virgules, puis on compte les chiffres après la virgule dans les deux nombres.</li><li><strong>Ordre de grandeur :</strong> on remplace les nombres par des valeurs proches et simples pour vérifier un résultat.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> On calcule 2,4 × 1,3. Sans virgule : 24 × 13 = 312. Il y a 1 + 1 = 2 chiffres après la virgule, donc 2,4 × 1,3 = 3,12. Vérification : 2 × 1 = 2 et 3 × 1 = 3, donc 3,12 est plausible.</p><p class=\"piege\"><strong>Piège :</strong> une multiplication ne donne pas toujours un résultat plus grand. 8 × 0,5 = 4.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Calculer 34,7 + 8,56.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 43.26
        }
       ],
       "c": "34,70 + 8,56 = 43,26."
      },
      {
       "q": "<p>Calculer 20 − 7,35.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 12.65
        }
       ],
       "c": "20,00 − 7,35 = 12,65."
      },
      {
       "q": "<p>Calculer 6,08 × 100, puis 45 × 0,01.</p>",
       "r": [
        {
         "l": "6,08 × 100",
         "t": "nombre",
         "v": 608
        },
        {
         "l": "45 × 0,01",
         "t": "nombre",
         "v": 0.45
        }
       ],
       "c": "608, puis 0,45."
      },
      {
       "q": "<p>Calculer 3,6 × 7.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 25.2
        }
       ],
       "c": "36 × 7 = 252, donc 25,2."
      },
      {
       "q": "<p>Calculer 4,2 × 0,5.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 2.1
        }
       ],
       "c": "42 × 5 = 210, donc 2,10, soit 2,1."
      },
      {
       "q": "<p>Calculer 1,25 × 3,2.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 4
        }
       ],
       "c": "125 × 32 = 4 000 avec 3 chiffres après la virgule, donc 4,000, soit 4."
      },
      {
       "q": "<p>Sans poser l’opération, choisir le bon résultat de 19,8 × 5,1 : 10,098 ou 100,98 ou 1 009,8.</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "10,098",
          "100,98",
          "1 009,8"
         ],
         "v": 1
        }
       ],
       "c": "20 × 5 = 100, donc 100,98."
      },
      {
       "q": "<p>Un café coûte 2,35 € et un thé 1,80 €. Quel est le prix de 4 cafés et 3 thés ? Quelle monnaie est rendue sur 20 € ?</p>",
       "r": [
        {
         "l": "Prix total",
         "t": "nombre",
         "v": 14.8,
         "u": "€"
        },
        {
         "l": "Monnaie",
         "t": "nombre",
         "v": 5.2,
         "u": "€"
        }
       ],
       "c": "Cafés : 4 × 2,35 = 9,40 €. Thés : 3 × 1,80 = 5,40 €. Total : 14,80 €. Monnaie : 20 − 14,80 = 5,20 €."
      }
     ]
    },
    {
     "id": "6e-m3",
     "t": "3. Diviser",
     "cours": "<p><strong>Division euclidienne.</strong> Elle partage un entier en parts entières et peut laisser un reste.</p><p>Dividende = diviseur × quotient + reste, avec un reste plus petit que le diviseur.</p><p><strong>Division décimale.</strong> Le partage continue après la virgule : on ajoute un zéro au reste et on poursuit.</p><p><strong>Multiples et diviseurs.</strong> Quand le reste vaut 0, le dividende est un multiple du diviseur. 24 est un multiple de 6, et 6 est un diviseur de 24.</p><div class=\"defile\"><table><thead><tr><th>Divisible par</th><th>Critère</th><th>Exemple</th></tr></thead><tbody><tr><td>2</td><td>Le chiffre des unités est 0, 2, 4, 6 ou 8</td><td>138</td></tr><tr><td>5</td><td>Le chiffre des unités est 0 ou 5</td><td>245</td></tr><tr><td>10</td><td>Le chiffre des unités est 0</td><td>670</td></tr><tr><td>3</td><td>La somme des chiffres est un multiple de 3</td><td>471, car 4 + 7 + 1 = 12</td></tr><tr><td>9</td><td>La somme des chiffres est un multiple de 9</td><td>585, car 5 + 8 + 5 = 18</td></tr></tbody></table></div><p class=\"exemple\"><strong>Exemple.</strong> On divise 157 par 12. 12 × 13 = 156 et il reste 1. Donc 157 = 12 × 13 + 1.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Donner le quotient et le reste de 95 divisé par 7.</p>",
       "r": [
        {
         "l": "Quotient",
         "t": "nombre",
         "v": 13
        },
        {
         "l": "Reste",
         "t": "nombre",
         "v": 4
        }
       ],
       "c": "95 = 7 × 13 + 4. Quotient 13, reste 4."
      },
      {
       "q": "<p>Donner le quotient et le reste de 438 divisé par 25.</p>",
       "r": [
        {
         "l": "Quotient",
         "t": "nombre",
         "v": 17
        },
        {
         "l": "Reste",
         "t": "nombre",
         "v": 13
        }
       ],
       "c": "438 = 25 × 17 + 13. Quotient 17, reste 13."
      },
      {
       "q": "<p>L’égalité 62 = 8 × 6 + 14 donne-t-elle la division euclidienne de 62 par 8 ?</p>",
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
       "c": "Non, car le reste 14 est plus grand que 8. La bonne écriture est 62 = 8 × 7 + 6."
      },
      {
       "q": "<p>Calculer 27 ÷ 4 en division décimale.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 6.75,
         "dec": 1
        }
       ],
       "c": "6,75."
      },
      {
       "q": "<p>Calculer 9,6 ÷ 8.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 1.2
        }
       ],
       "c": "1,2."
      },
      {
       "q": "<p>Parmi 130, 243, 315 et 402, lesquels sont divisibles par 3 ? Lesquels sont divisibles par 5 ?</p>",
       "r": [
        {
         "l": "Divisibles par 3",
         "t": "liste",
         "v": [
          243,
          315,
          402
         ]
        },
        {
         "l": "Divisibles par 5",
         "t": "liste",
         "v": [
          130,
          315
         ]
        }
       ],
       "c": "Par 3 : 243 (somme 9), 315 (somme 9) et 402 (somme 6). Par 5 : 130 et 315."
      },
      {
       "q": "<p>Des œufs sont rangés par boîtes de 12. Combien de boîtes faut-il pour 100 œufs ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 9,
         "u": "boîtes"
        }
       ],
       "c": "100 = 12 × 8 + 4. Huit boîtes sont pleines et il reste 4 œufs, donc il faut 9 boîtes."
      },
      {
       "q": "<p>Un ruban de 7,5 m est coupé en 6 morceaux égaux. Quelle est la longueur d’un morceau ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 1.25,
         "u": "m"
        }
       ],
       "c": "7,5 ÷ 6 = 1,25 m."
      }
     ]
    },
    {
     "id": "6e-m4",
     "t": "4. Comprendre les fractions",
     "cours": "<p>Dans la fraction <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span>, le nombre du bas est le <strong>dénominateur</strong> : l’unité est partagée en 4 parts égales. Le nombre du haut est le <strong>numérateur</strong> : 3 parts sont prises.</p><ul><li><strong>Fraction et division :</strong> <span class=\"fr\"><span class=\"n\">a</span><span class=\"d\">b</span></span> est le quotient de a par b. Exemple : <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span> = 3 ÷ 4 = 0,75.</li><li><strong>Égalité :</strong> une fraction ne change pas quand le numérateur et le dénominateur sont multipliés ou divisés par un même nombre non nul. Exemple : <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">3</span></span> = <span class=\"fr\"><span class=\"n\">8</span><span class=\"d\">12</span></span>.</li><li><strong>Comparer à 1 :</strong> si le numérateur est plus petit que le dénominateur, la fraction est inférieure à 1.</li><li><strong>Même dénominateur :</strong> la plus grande fraction est celle qui a le plus grand numérateur.</li><li><strong>Partie entière :</strong> <span class=\"fr\"><span class=\"n\">17</span><span class=\"d\">5</span></span> = 3 + <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">5</span></span>, car 17 = 5 × 3 + 2.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> On compare <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">3</span></span> et <span class=\"fr\"><span class=\"n\">7</span><span class=\"d\">12</span></span>. Comme <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">3</span></span> = <span class=\"fr\"><span class=\"n\">8</span><span class=\"d\">12</span></span>, alors <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">3</span></span> &gt; <span class=\"fr\"><span class=\"n\">7</span><span class=\"d\">12</span></span>.</p><p class=\"piege\"><strong>Piège :</strong> <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">5</span></span> est plus petit que <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">3</span></span>. Plus il y a de parts, plus chaque part est petite.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Un budget est réparti en 8 parts égales et 3 parts sont dépensées. Quelle fraction du budget reste-t-il ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.625
        }
       ],
       "c": "8 − 3 = 5 parts, donc <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">8</span></span>."
      },
      {
       "q": "<p>Écrire <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">4</span></span> et <span class=\"fr\"><span class=\"n\">7</span><span class=\"d\">2</span></span> en nombres décimaux.</p>",
       "r": [
        {
         "l": "<span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">4</span></span>",
         "t": "nombre",
         "v": 1.25,
         "dec": 1
        },
        {
         "l": "<span class=\"fr\"><span class=\"n\">7</span><span class=\"d\">2</span></span>",
         "t": "nombre",
         "v": 3.5,
         "dec": 1
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">4</span></span> = 1,25 et <span class=\"fr\"><span class=\"n\">7</span><span class=\"d\">2</span></span> = 3,5."
      },
      {
       "q": "<p>Compléter : <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">5</span></span> = <span class=\"fr\"><span class=\"n\">?</span><span class=\"d\">20</span></span> et <span class=\"fr\"><span class=\"n\">18</span><span class=\"d\">24</span></span> = <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">?</span></span>.</p>",
       "r": [
        {
         "l": "Premier nombre manquant",
         "t": "nombre",
         "v": 12
        },
        {
         "l": "Second nombre manquant",
         "t": "nombre",
         "v": 4
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">5</span></span> = <span class=\"fr\"><span class=\"n\">12</span><span class=\"d\">20</span></span> et <span class=\"fr\"><span class=\"n\">18</span><span class=\"d\">24</span></span> = <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span>."
      },
      {
       "q": "<p>Simplifier au maximum <span class=\"fr\"><span class=\"n\">15</span><span class=\"d\">25</span></span> et <span class=\"fr\"><span class=\"n\">28</span><span class=\"d\">42</span></span>.</p>",
       "r": [
        {
         "l": "<span class=\"fr\"><span class=\"n\">15</span><span class=\"d\">25</span></span>",
         "t": "nombre",
         "v": 0.6,
         "irr": 1
        },
        {
         "l": "<span class=\"fr\"><span class=\"n\">28</span><span class=\"d\">42</span></span>",
         "t": "nombre",
         "v": 0.6666666666666666,
         "irr": 1
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">15</span><span class=\"d\">25</span></span> = <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">5</span></span> (division par 5). <span class=\"fr\"><span class=\"n\">28</span><span class=\"d\">42</span></span> = <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">3</span></span> (division par 14)."
      },
      {
       "q": "<p>Comparer <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">8</span></span> et <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span>.</p>",
       "r": [
        {
         "l": "<span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">8</span></span> … <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span>",
         "t": "choix",
         "c": [
          "&lt;",
          "&gt;",
          "="
         ],
         "v": 0
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span> = <span class=\"fr\"><span class=\"n\">6</span><span class=\"d\">8</span></span>, donc <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">8</span></span> &lt; <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span>."
      },
      {
       "q": "<p>Ranger dans l’ordre croissant : <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">2</span></span> et <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">6</span></span> et <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">3</span></span>.</p>",
       "r": [
        {
         "t": "liste",
         "v": [
          0.5,
          0.6666666666666666,
          0.8333333333333334
         ],
         "ordre": 1
        }
       ],
       "c": "En sixièmes : <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">6</span></span>, <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">6</span></span> et <span class=\"fr\"><span class=\"n\">4</span><span class=\"d\">6</span></span>. Donc <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">2</span></span> &lt; <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">3</span></span> &lt; <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">6</span></span>."
      },
      {
       "q": "<p>Écrire <span class=\"fr\"><span class=\"n\">23</span><span class=\"d\">6</span></span> sous la forme d’un entier plus une fraction inférieure à 1.</p>",
       "r": [
        {
         "l": "Entier",
         "t": "nombre",
         "v": 3
        },
        {
         "l": "Fraction",
         "t": "nombre",
         "v": 0.8333333333333334
        }
       ],
       "c": "23 = 6 × 3 + 5, donc <span class=\"fr\"><span class=\"n\">23</span><span class=\"d\">6</span></span> = 3 + <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">6</span></span>."
      },
      {
       "q": "<p>Une demi-droite est graduée de 0 à 2, chaque unité étant partagée en 5. À quelle graduation après 0 se trouve <span class=\"fr\"><span class=\"n\">7</span><span class=\"d\">5</span></span> ? Entre quels entiers ?</p>",
       "r": [
        {
         "l": "Numéro de la graduation",
         "t": "nombre",
         "v": 7
        },
        {
         "l": "Entier juste avant",
         "t": "nombre",
         "v": 1
        },
        {
         "l": "Entier juste après",
         "t": "nombre",
         "v": 2
        }
       ],
       "c": "À la 7ème graduation, entre 1 et 2."
      }
     ]
    },
    {
     "id": "6e-m5",
     "t": "5. Calculer avec les fractions et les pourcentages",
     "cours": "<ul><li><strong>Additionner ou soustraire :</strong> on met d’abord au même dénominateur, puis on calcule avec les numérateurs. Le dénominateur ne change pas.</li><li><strong>Multiplier par un entier :</strong> on multiplie le numérateur. Exemple : 4 × <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">7</span></span> = <span class=\"fr\"><span class=\"n\">8</span><span class=\"d\">7</span></span>.</li><li><strong>Fraction d’une quantité :</strong> on divise par le dénominateur, puis on multiplie par le numérateur. Exemple : <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span> de 20 = 20 ÷ 4 × 3 = 15.</li><li><strong>Pourcentage :</strong> p % signifie <span class=\"fr\"><span class=\"n\">p</span><span class=\"d\">100</span></span>. Pour prendre 30 % de 50, on calcule 50 × 30 ÷ 100 = 15.</li></ul><div class=\"defile\"><table><thead><tr><th>Pourcentage</th><th>Fraction</th><th>Calcul rapide</th></tr></thead><tbody><tr><td>50 %</td><td><span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">2</span></span></td><td>on divise par 2</td></tr><tr><td>25 %</td><td><span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">4</span></span></td><td>on divise par 4</td></tr><tr><td>75 %</td><td><span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span></td><td>on divise par 4, puis on multiplie par 3</td></tr><tr><td>10 %</td><td><span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">10</span></span></td><td>on divise par 10</td></tr><tr><td>20 %</td><td><span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">5</span></span></td><td>on divise par 5</td></tr></tbody></table></div><p class=\"exemple\"><strong>Exemple.</strong> <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">2</span></span> + <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">6</span></span> = <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">6</span></span> + <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">6</span></span> = <span class=\"fr\"><span class=\"n\">4</span><span class=\"d\">6</span></span> = <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">3</span></span>.</p><p class=\"piege\"><strong>Piège :</strong> <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">2</span></span> + <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">6</span></span> n’est pas égal à <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">8</span></span>. Les dénominateurs ne s’additionnent jamais.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Calculer <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">9</span></span> + <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">9</span></span>.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.7777777777777778
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">7</span><span class=\"d\">9</span></span>."
      },
      {
       "q": "<p>Calculer <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span> − <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">8</span></span>.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.625
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">6</span><span class=\"d\">8</span></span> − <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">8</span></span> = <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">8</span></span>."
      },
      {
       "q": "<p>Calculer <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">3</span></span> + <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">12</span></span>.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.75
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">4</span><span class=\"d\">12</span></span> + <span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">12</span></span> = <span class=\"fr\"><span class=\"n\">9</span><span class=\"d\">12</span></span> = <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span>."
      },
      {
       "q": "<p>Calculer 5 × <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">10</span></span> et simplifier.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 1.5,
         "irr": 1
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">15</span><span class=\"d\">10</span></span> = <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">2</span></span>, soit 1,5."
      },
      {
       "q": "<p>Calculer les <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">5</span></span> de 45.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 18
        }
       ],
       "c": "45 ÷ 5 = 9, puis 9 × 2 = 18."
      },
      {
       "q": "<p>Calculer 25 % de 84, puis 30 % de 70.</p>",
       "r": [
        {
         "l": "25 % de 84",
         "t": "nombre",
         "v": 21
        },
        {
         "l": "30 % de 70",
         "t": "nombre",
         "v": 21
        }
       ],
       "c": "84 ÷ 4 = 21. Puis 70 × 30 ÷ 100 = 21."
      },
      {
       "q": "<p>Un pull à 40 € est soldé avec 20 % de réduction. Quel est le nouveau prix ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 32,
         "u": "€"
        }
       ],
       "c": "Réduction : 40 ÷ 5 = 8 €. Nouveau prix : 32 €."
      },
      {
       "q": "<p>Dans un groupe de 30 personnes, 12 parlent espagnol. Quel pourcentage cela représente-t-il ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 40,
         "u": "%"
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">12</span><span class=\"d\">30</span></span> = <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">5</span></span> = <span class=\"fr\"><span class=\"n\">40</span><span class=\"d\">100</span></span>, donc 40 %."
      }
     ]
    },
    {
     "id": "6e-m6",
     "t": "6. Proportionnalité",
     "cours": "<p>Deux grandeurs sont <strong>proportionnelles</strong> quand l’une s’obtient en multipliant l’autre toujours par le même nombre.</p><p>Trois méthodes existent :</p><ul><li><strong>Retour à l’unité :</strong> on cherche la valeur pour 1.</li><li><strong>Multiplication :</strong> si une quantité est multipliée par 3, l’autre aussi.</li><li><strong>Addition :</strong> la valeur pour 7 est la valeur pour 5 plus la valeur pour 2.</li></ul><p><strong>Échelle.</strong> À l’échelle 1/1000, 1 cm sur le plan représente 1 000 cm en réalité, soit 10 m.</p><p class=\"exemple\"><strong>Exemple.</strong> 4 kg de pommes coûtent 10 €. Prix de 1 kg : 10 ÷ 4 = 2,50 €. Prix de 7 kg : 7 × 2,50 = 17,50 €.</p><p class=\"piege\"><strong>Piège :</strong> toutes les situations ne sont pas proportionnelles. À 10 ans et à 20 ans, une personne ne double pas de taille.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>3 baguettes coûtent 3,60 €. Combien coûtent 5 baguettes ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 6,
         "u": "€"
        }
       ],
       "c": "Une baguette : 1,20 €. Cinq baguettes : 6 €."
      },
      {
       "q": "<p>Une recette pour 4 personnes demande 300 g de farine. Quelle masse faut-il pour 6 personnes ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 450,
         "u": "g"
        }
       ],
       "c": "Une personne : 75 g. Six personnes : 450 g."
      },
      {
       "q": "<p>5 tickets de métro coûtent 6 € et 10 tickets coûtent 11 €. Le prix est-il proportionnel au nombre de tickets ?</p>",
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
       "c": "Non. Avec la proportionnalité, 10 tickets coûteraient 12 €."
      },
      {
       "q": "<p>2 kg coûtent 7 € et 3 kg coûtent 10,50 €. Sans chercher le prix de 1 kg, trouver le prix de 5 kg.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 17.5,
         "u": "€"
        }
       ],
       "c": "5 = 2 + 3, donc 7 + 10,50 = 17,50 €."
      },
      {
       "q": "<p>Une imprimante sort 45 pages en 3 minutes. Combien de pages sort-elle en 8 minutes au même rythme ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 120,
         "u": "pages"
        }
       ],
       "c": "45 ÷ 3 = 15 pages par minute, donc 15 × 8 = 120 pages."
      },
      {
       "q": "<p>Sur un plan à l’échelle 1/200, un mur mesure 6 cm. Quelle est sa longueur réelle en mètres ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 12,
         "u": "m"
        }
       ],
       "c": "6 × 200 = 1 200 cm, soit 12 m."
      },
      {
       "q": "<p>Sur une carte, 1 cm représente 5 km. Deux villes sont distantes de 32,5 km. Quelle distance les sépare sur la carte ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 6.5,
         "u": "cm"
        }
       ],
       "c": "32,5 ÷ 5 = 6,5 cm."
      },
      {
       "q": "<p>Une voiture consomme 6 L pour 100 km. Quelle quantité faut-il pour 250 km ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 15,
         "u": "L"
        }
       ],
       "c": "250 = 2,5 × 100, donc 6 × 2,5 = 15 L."
      }
     ]
    },
    {
     "id": "6e-m7",
     "t": "7. Longueurs et durées",
     "cours": "<p><strong>Longueurs :</strong> 1 km = 1 000 m, 1 m = 100 cm, 1 cm = 10 mm.</p><p><strong>Périmètre :</strong> longueur du tour d’une figure.</p><div class=\"defile\"><table><thead><tr><th>Figure</th><th>Périmètre</th></tr></thead><tbody><tr><td>Carré de côté c</td><td>4 × c</td></tr><tr><td>Rectangle de longueur L et de largeur l</td><td>2 × (L + l)</td></tr><tr><td>Cercle de rayon r</td><td>2 × π × r, avec π proche de 3,14</td></tr></tbody></table></div><p><strong>Durées :</strong> 1 h = 60 min, 1 min = 60 s. Les durées ne suivent pas le système décimal : 1,5 h = 1 h 30 min, car 0,5 h est la moitié de 60 min.</p><p class=\"exemple\"><strong>Exemple.</strong> De 9 h 45 à 11 h 20 : 15 min jusqu’à 10 h, puis 1 h 20 min. Durée totale : 1 h 35 min.</p><p class=\"piege\"><strong>Piège :</strong> 2,25 h ne fait pas 2 h 25 min, mais 2 h 15 min, car 0,25 × 60 = 15.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Convertir 3,2 km en mètres, puis 45 mm en centimètres.</p>",
       "r": [
        {
         "l": "3,2 km",
         "t": "nombre",
         "v": 3200,
         "u": "m"
        },
        {
         "l": "45 mm",
         "t": "nombre",
         "v": 4.5,
         "u": "cm"
        }
       ],
       "c": "3 200 m, puis 4,5 cm."
      },
      {
       "q": "<p>Calculer le périmètre d’un rectangle de 7,5 cm sur 4 cm.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 23,
         "u": "cm"
        }
       ],
       "c": "2 × (7,5 + 4) = 23 cm."
      },
      {
       "q": "<p>Un carré a un périmètre de 34 cm. Quelle est la longueur de son côté ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 8.5,
         "u": "cm"
        }
       ],
       "c": "34 ÷ 4 = 8,5 cm."
      },
      {
       "q": "<p>Calculer le périmètre d’un cercle de rayon 5 cm, avec π proche de 3,14.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 31.4,
         "u": "cm"
        }
       ],
       "c": "2 × 3,14 × 5 = 31,4 cm."
      },
      {
       "q": "<p>Convertir 2,4 h en heures et minutes, puis 200 min en heures et minutes.</p>",
       "r": [
        {
         "l": "2,4 h, heures",
         "t": "nombre",
         "v": 2,
         "u": "h"
        },
        {
         "l": "2,4 h, minutes",
         "t": "nombre",
         "v": 24,
         "u": "min"
        },
        {
         "l": "200 min, heures",
         "t": "nombre",
         "v": 3,
         "u": "h"
        },
        {
         "l": "200 min, minutes",
         "t": "nombre",
         "v": 20,
         "u": "min"
        }
       ],
       "c": "0,4 × 60 = 24, donc 2 h 24 min. Puis 200 = 3 × 60 + 20, donc 3 h 20 min."
      },
      {
       "q": "<p>Un train part à 13 h 48 et arrive à 16 h 05. Quelle est la durée du trajet ?</p>",
       "r": [
        {
         "l": "Heures",
         "t": "nombre",
         "v": 2,
         "u": "h"
        },
        {
         "l": "Minutes",
         "t": "nombre",
         "v": 17,
         "u": "min"
        }
       ],
       "c": "De 13 h 48 à 14 h : 12 min. De 14 h à 16 h 05 : 2 h 05 min. Total : 2 h 17 min."
      },
      {
       "q": "<p>Un film commence à 20 h 50 et dure 1 h 45 min. À quelle heure se termine-t-il ?</p>",
       "r": [
        {
         "l": "Heures",
         "t": "nombre",
         "v": 22,
         "u": "h"
        },
        {
         "l": "Minutes",
         "t": "nombre",
         "v": 35,
         "u": "min"
        }
       ],
       "c": "20 h 50 + 1 h = 21 h 50, puis 45 min de plus : 22 h 35."
      },
      {
       "q": "<p>Une figure est formée d’un carré de côté 6 cm et d’un demi-cercle extérieur dont le diamètre est un côté du carré. Calculer la longueur du tour, avec π proche de 3,14.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 27.42,
         "u": "cm"
        }
       ],
       "c": "Trois côtés du carré : 18 cm. Demi-cercle de rayon 3 cm : 3,14 × 3 = 9,42 cm. Tour : 27,42 cm."
      }
     ]
    },
    {
     "id": "6e-m8",
     "t": "8. Aires et volumes",
     "cours": "<p><strong>L’aire</strong> mesure la surface. L’unité cm² est l’aire d’un carré de 1 cm de côté.</p><ul><li>Carré de côté c : c × c.</li><li>Rectangle : longueur × largeur.</li><li>Figure composée : on la découpe en rectangles et on additionne les aires, ou on soustrait le morceau manquant.</li><li>Conversions : 1 m² = 100 dm² = 10 000 cm².</li></ul><p><strong>Le volume</strong> mesure l’espace occupé. L’unité cm³ est le volume d’un cube de 1 cm d’arête. Pour un pavé droit, on compte les petits cubes d’une couche, puis on multiplie par le nombre de couches.</p><p class=\"exemple\"><strong>Exemple.</strong> Un pavé contient des couches de 4 × 3 = 12 cubes de 1 cm³. Avec 5 couches, le volume est 12 × 5 = 60 cm³.</p><p class=\"piege\"><strong>Piège :</strong> 1 m² ne vaut pas 100 cm². Un carré de 100 cm sur 100 cm contient 10 000 carrés de 1 cm².</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Calculer l’aire d’un carré de côté 9 cm.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 81,
         "u": "cm²"
        }
       ],
       "c": "9 × 9 = 81 cm²."
      },
      {
       "q": "<p>Calculer l’aire d’un rectangle de 6,5 m sur 4 m.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 26,
         "u": "m²"
        }
       ],
       "c": "6,5 × 4 = 26 m²."
      },
      {
       "q": "<p>Convertir 3 m² en dm², puis 25 000 cm² en m².</p>",
       "r": [
        {
         "l": "3 m²",
         "t": "nombre",
         "v": 300,
         "u": "dm²"
        },
        {
         "l": "25 000 cm²",
         "t": "nombre",
         "v": 2.5,
         "u": "m²"
        }
       ],
       "c": "300 dm², puis 2,5 m²."
      },
      {
       "q": "<p>Un rectangle a une aire de 48 cm² et une largeur de 6 cm. Quelle est sa longueur ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 8,
         "u": "cm"
        }
       ],
       "c": "48 ÷ 6 = 8 cm."
      },
      {
       "q": "<p>Une pièce rectangulaire de 5 m sur 4 m contient un placard fermé de 1 m sur 2 m. Quelle est l’aire du sol restant ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 18,
         "u": "m²"
        }
       ],
       "c": "5 × 4 − 1 × 2 = 20 − 2 = 18 m²."
      },
      {
       "q": "<p>Un rectangle A mesure 8 cm sur 2 cm. Un rectangle B mesure 5 cm sur 5 cm. Comparer leurs périmètres, puis leurs aires.</p>",
       "r": [
        {
         "l": "Périmètre de A",
         "t": "nombre",
         "v": 20,
         "u": "cm"
        },
        {
         "l": "Périmètre de B",
         "t": "nombre",
         "v": 20,
         "u": "cm"
        },
        {
         "l": "Aire de A",
         "t": "nombre",
         "v": 16,
         "u": "cm²"
        },
        {
         "l": "Aire de B",
         "t": "nombre",
         "v": 25,
         "u": "cm²"
        }
       ],
       "c": "Périmètres : 20 cm pour les deux. Aires : 16 cm² pour A et 25 cm² pour B. Un même périmètre peut donner deux aires différentes."
      },
      {
       "q": "<p>Calculer le volume d’une boîte de 6 cm sur 4 cm sur 3 cm en comptant par couches.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 72,
         "u": "cm³"
        }
       ],
       "c": "Une couche : 6 × 4 = 24 cubes. Trois couches : 72 cm³."
      },
      {
       "q": "<p>Un sol de 12 m² est couvert avec des carreaux carrés de 20 cm de côté. Combien de carreaux faut-il ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 300,
         "u": "carreaux"
        }
       ],
       "c": "Un carreau : 20 × 20 = 400 cm². Sol : 120 000 cm². 120 000 ÷ 400 = 300 carreaux."
      }
     ]
    },
    {
     "id": "6e-m9",
     "t": "9. Angles et triangles",
     "cours": "<p>Un angle se mesure en degrés avec un rapporteur. Un angle plat mesure 180°.</p><div class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 520 130\" width=\"520\" height=\"130\" role=\"img\" aria-label=\"Angles aigu, droit et obtus\"><g font-family=\"Inter\" font-size=\"12\" fill=\"#1d2733\"><path d=\"M110 25L30 85H140\" fill=\"none\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><path d=\"M62 85A32 32 0 0 0 55.6 65.8\" fill=\"none\" stroke=\"#1f5fbf\" stroke-width=\"2\"/><text x=\"85\" y=\"108\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\" font-weight=\"600\">Aigu</text><text x=\"85\" y=\"123\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"10.5\">entre 0° et 90°</text><path d=\"M205 20V85H295\" fill=\"none\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><path d=\"M205 71H219V85\" fill=\"none\" stroke=\"#1f5fbf\" stroke-width=\"2\"/><text x=\"250\" y=\"108\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\" font-weight=\"600\">Droit</text><text x=\"250\" y=\"123\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"10.5\">exactement 90°</text><path d=\"M360 30L415 85H500\" fill=\"none\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><path d=\"M443 85A28 28 0 0 0 395.2 65.2\" fill=\"none\" stroke=\"#1f5fbf\" stroke-width=\"2\"/><text x=\"430\" y=\"108\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\" font-weight=\"600\">Obtus</text><text x=\"430\" y=\"123\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"10.5\">entre 90° et 180°</text></g></svg></div><ul><li><strong>Nom d’un angle :</strong> dans l’angle ABC, le sommet est la lettre du milieu, B.</li><li><strong>Bissectrice :</strong> demi-droite qui partage un angle en deux angles égaux.</li><li><strong>Somme des angles :</strong> les trois angles d’un triangle totalisent toujours 180°.</li></ul><div class=\"defile\"><table><thead><tr><th>Triangle</th><th>Côtés</th><th>Angles</th></tr></thead><tbody><tr><td>Isocèle</td><td>2 côtés égaux</td><td>2 angles égaux à la base</td></tr><tr><td>Équilatéral</td><td>3 côtés égaux</td><td>3 angles de 60°</td></tr><tr><td>Rectangle</td><td>pas de condition</td><td>1 angle droit</td></tr></tbody></table></div><p><strong>Construire un triangle avec ses 3 côtés :</strong> on trace un côté, puis deux arcs de compas depuis ses extrémités. Leur intersection est le troisième sommet.</p><p class=\"exemple\"><strong>Exemple.</strong> Un triangle a des angles de 50° et 60°. Le troisième mesure 180 − 50 − 60 = 70°.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Classer ces angles : 35°, 90°, 142°, 89°.</p>",
       "r": [
        {
         "l": "35°",
         "t": "choix",
         "c": [
          "aigu",
          "droit",
          "obtus"
         ],
         "v": 0
        },
        {
         "l": "90°",
         "t": "choix",
         "c": [
          "aigu",
          "droit",
          "obtus"
         ],
         "v": 1
        },
        {
         "l": "142°",
         "t": "choix",
         "c": [
          "aigu",
          "droit",
          "obtus"
         ],
         "v": 2
        },
        {
         "l": "89°",
         "t": "choix",
         "c": [
          "aigu",
          "droit",
          "obtus"
         ],
         "v": 0
        }
       ],
       "c": "Aigus : 35° et 89°. Droit : 90°. Obtus : 142°."
      },
      {
       "q": "<p>Quel est le sommet de l’angle MNP ?</p>",
       "r": [
        {
         "t": "texte",
         "v": [
          "N"
         ]
        }
       ],
       "c": "N."
      },
      {
       "q": "<p>Un angle de 76° est coupé par sa bissectrice. Combien mesure chaque moitié ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 38,
         "u": "°"
        }
       ],
       "c": "38°."
      },
      {
       "q": "<p>Un triangle a des angles de 48° et 95°. Calculer le troisième.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 37,
         "u": "°"
        }
       ],
       "c": "180 − 48 − 95 = 37°."
      },
      {
       "q": "<p>Un triangle rectangle a un angle de 34°. Calculer le dernier angle.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 56,
         "u": "°"
        }
       ],
       "c": "180 − 90 − 34 = 56°."
      },
      {
       "q": "<p>Un triangle isocèle a un angle au sommet principal de 40°. Calculer les deux autres.</p>",
       "r": [
        {
         "l": "Chacun des deux angles",
         "t": "nombre",
         "v": 70,
         "u": "°"
        }
       ],
       "c": "180 − 40 = 140°, puis 140 ÷ 2 = 70° chacun."
      },
      {
       "q": "<p>Un triangle peut-il avoir deux angles obtus ? Expliquer.</p>",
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
         "l": "Explication",
         "t": "libre"
        }
       ],
       "c": "Non. Deux angles obtus dépassent déjà 180° à eux seuls."
      },
      {
       "q": "<p>Construire sur papier un triangle ABC avec AB = 6 cm, AC = 5 cm et BC = 4 cm. Mesurer ensuite ses trois angles et vérifier leur somme.</p>",
       "r": [
        {
         "l": "Angle en A",
         "t": "nombre",
         "v": 41,
         "tol": 3,
         "u": "°"
        },
        {
         "l": "Angle en B",
         "t": "nombre",
         "v": 56,
         "tol": 3,
         "u": "°"
        },
        {
         "l": "Angle en C",
         "t": "nombre",
         "v": 83,
         "tol": 3,
         "u": "°"
        }
       ],
       "c": "On trace AB = 6 cm, un arc de centre A et de rayon 5 cm, puis un arc de centre B et de rayon 4 cm. Les mesures attendues sont proches de 41° en A, 56° en B et 83° en C. La somme mesurée doit être proche de 180°."
      }
     ]
    },
    {
     "id": "6e-m10",
     "t": "10. Cercle, médiatrice et symétrie",
     "cours": "<ul><li><strong>Cercle de centre O et de rayon r :</strong> tous les points situés à la distance r de O. Le diamètre vaut 2 × r. Une corde relie deux points du cercle.</li><li><strong>Disque :</strong> le cercle et tout son intérieur.</li><li><strong>Milieu d’un segment :</strong> point du segment situé à égale distance des extrémités.</li><li><strong>Médiatrice d’un segment :</strong> droite perpendiculaire au segment et passant par son milieu. Tous ses points sont à égale distance des deux extrémités.</li><li><strong>Symétrique d’un point A par rapport à une droite d :</strong> point A’ tel que d est la médiatrice du segment AA’. Si A est sur d, alors A’ est A.</li><li><strong>Propriété :</strong> la symétrie conserve les longueurs, les angles et les aires.</li></ul><div class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 180\" width=\"300\" height=\"180\" role=\"img\" aria-label=\"Symétrique d un point par rapport à une droite\"><g font-family=\"Inter\" font-size=\"12\" fill=\"#1d2733\"><line x1=\"150\" y1=\"10\" x2=\"150\" y2=\"150\" stroke=\"#1f5fbf\" stroke-width=\"1.8\"/><text x=\"160\" y=\"20\" text-anchor=\"start\" fill=\"#1f5fbf\" font-size=\"12\">d</text><line x1=\"60\" y1=\"80\" x2=\"240\" y2=\"80\" stroke=\"#66717f\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/><path d=\"M150 70H160V80\" fill=\"none\" stroke=\"#1f5fbf\" stroke-width=\"1.4\"/><circle cx=\"60\" cy=\"80\" r=\"2.6\" fill=\"#1d2733\"/><circle cx=\"240\" cy=\"80\" r=\"2.6\" fill=\"#1d2733\"/><text x=\"50\" y=\"74\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">A</text><text x=\"254\" y=\"74\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">A'</text><line x1=\"100\" y1=\"74\" x2=\"104\" y2=\"86\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><line x1=\"105\" y1=\"74\" x2=\"109\" y2=\"86\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><line x1=\"195\" y1=\"74\" x2=\"199\" y2=\"86\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"74\" x2=\"204\" y2=\"86\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><text x=\"150\" y=\"170\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"12\">d est la médiatrice de [AA']</text></g></svg></div><p><strong>Construire le symétrique de A :</strong> on choisit deux points de la droite d. Depuis chacun, on trace un arc qui passe par A. Les deux arcs se recoupent en A’, de l’autre côté.</p><p class=\"exemple\"><strong>Exemple.</strong> Le segment AB mesure 7 cm. Son symétrique A’B’ mesure aussi 7 cm.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Un cercle a un rayon de 4,5 cm. Quel est son diamètre ?</p>",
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
       "q": "<p>Un point M est à 3 cm du centre d’un cercle de rayon 4 cm. Est-il sur le cercle ? Dans le disque ?</p>",
       "r": [
        {
         "l": "Sur le cercle",
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 1
        },
        {
         "l": "Dans le disque",
         "t": "choix",
         "c": [
          "oui",
          "non"
         ],
         "v": 0
        }
       ],
       "c": "Pas sur le cercle, car 3 est différent de 4. Dans le disque, car 3 &lt; 4."
      },
      {
       "q": "<p>I est le milieu de AB et AI = 2,8 cm. Calculer AB.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 5.6,
         "u": "cm"
        }
       ],
       "c": "AB = 2 × 2,8 = 5,6 cm."
      },
      {
       "q": "<p>P est sur la médiatrice de RS et PR = 6 cm. Combien mesure PS ? Pourquoi ?</p>",
       "r": [
        {
         "l": "PS",
         "t": "nombre",
         "v": 6,
         "u": "cm"
        },
        {
         "l": "Pourquoi",
         "t": "libre"
        }
       ],
       "c": "PS = 6 cm, car tout point de la médiatrice est à égale distance de R et de S."
      },
      {
       "q": "<p>Un triangle de 24 cm² est transformé par symétrie. Quelle est l’aire de son image ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 24,
         "u": "cm²"
        }
       ],
       "c": "24 cm², car la symétrie conserve les aires."
      },
      {
       "q": "<p>A est à 3 cm de la droite d. Quelle est la distance entre A et son symétrique A’ ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 6,
         "u": "cm"
        }
       ],
       "c": "6 cm, soit 3 cm de chaque côté de d."
      },
      {
       "q": "<p>Combien d’axes de symétrie possède un carré ? Un rectangle non carré ? Un triangle équilatéral ?</p>",
       "r": [
        {
         "l": "Carré",
         "t": "nombre",
         "v": 4
        },
        {
         "l": "Rectangle non carré",
         "t": "nombre",
         "v": 2
        },
        {
         "l": "Triangle équilatéral",
         "t": "nombre",
         "v": 3
        }
       ],
       "c": "Carré : 4. Rectangle : 2. Triangle équilatéral : 3."
      },
      {
       "q": "<p>Deux villages sont distants de 8 km. Une antenne doit être à égale distance des deux. Où peut-elle être placée ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "N’importe où sur la médiatrice du segment qui relie les deux villages."
      }
     ]
    },
    {
     "id": "6e-m11",
     "t": "11. Données et probabilités",
     "cours": "<ul><li><strong>Tableau :</strong> il range des données. Le total permet de vérifier une lecture.</li><li><strong>Diagramme circulaire :</strong> l’angle est proportionnel à la part. La moitié donne 180°, le quart 90°.</li><li><strong>Probabilité :</strong> nombre compris entre 0 (impossible) et 1 (certain).</li><li><strong>Équiprobabilité :</strong> quand tous les résultats ont la même chance, la probabilité vaut le nombre de cas favorables divisé par le nombre total de cas.</li><li><strong>Expérience répétée :</strong> plus les essais sont nombreux, plus la fréquence observée tend à se rapprocher de la probabilité.</li></ul><p class=\"exemple\"><strong>Exemple.</strong> Avec un dé équilibré à 6 faces, obtenir un nombre pair correspond à 2, 4 ou 6. La probabilité est <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">6</span></span> = <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">2</span></span> = 50 %.</p>",
     "pre": "<p>Moyens de transport de 40 personnes :</p><div class=\"defile\"><table><thead><tr><th>Transport</th><th>Voiture</th><th>Bus</th><th>Vélo</th><th>À pied</th></tr></thead><tbody><tr><td>Nombre de personnes</td><td>16</td><td>10</td><td>6</td><td>?</td></tr></tbody></table></div>",
     "ex": [
      {
       "q": "<p>Combien de personnes viennent à pied ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 8,
         "u": "personnes"
        }
       ],
       "c": "40 − 16 − 10 − 6 = 8."
      },
      {
       "q": "<p>Quelle fraction vient en bus ? Donner aussi le pourcentage.</p>",
       "r": [
        {
         "l": "Fraction",
         "t": "nombre",
         "v": 0.25
        },
        {
         "l": "Pourcentage",
         "t": "nombre",
         "v": 25,
         "u": "%"
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">10</span><span class=\"d\">40</span></span> = <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">4</span></span>, soit 25 %."
      },
      {
       "q": "<p>Quel angle représente le bus dans un diagramme circulaire ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 90,
         "u": "°"
        }
       ],
       "c": "Un quart de 360°, soit 90°."
      },
      {
       "q": "<p>Quel pourcentage vient en voiture ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 40,
         "u": "%"
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">16</span><span class=\"d\">40</span></span> = <span class=\"fr\"><span class=\"n\">40</span><span class=\"d\">100</span></span>, soit 40 %."
      },
      {
       "q": "<p>Un sac contient 3 boules rouges et 7 boules bleues. Quelle est la probabilité de tirer une boule rouge ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.3
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">10</span></span>, soit 0,3 ou 30 %."
      },
      {
       "q": "<p>Avec un dé équilibré, quelle est la probabilité d’obtenir plus de 4 ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.3333333333333333
        }
       ],
       "c": "Les cas favorables sont 5 et 6 : <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">6</span></span> = <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">3</span></span>."
      },
      {
       "q": "<p>Une probabilité peut-elle valoir 1,2 ? Pourquoi ?</p>",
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
         "l": "Pourquoi",
         "t": "libre"
        }
       ],
       "c": "Non. Une probabilité ne dépasse jamais 1."
      },
      {
       "q": "<p>Une pièce équilibrée est lancée 10 fois et donne 7 fois pile. Est-ce une preuve que la pièce est truquée ?</p>",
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
       "c": "Non. Sur 10 lancers, un écart de ce type est courant. Il faudrait beaucoup plus d’essais."
      }
     ]
    },
    {
     "id": "6e-m12",
     "t": "12. Résoudre des problèmes",
     "cours": "<p>Quatre étapes servent pour tous les problèmes :</p><ol><li>On lit l’énoncé et on note ce qui est cherché.</li><li>On fait un schéma en barres, avec une barre par quantité.</li><li>On écrit les calculs.</li><li>On vérifie le résultat dans l’énoncé et on rédige une phrase avec l’unité.</li></ol><p class=\"exemple\"><strong>Exemple.</strong> Deux personnes ont 50 € à elles deux. La première a 8 € de plus que la seconde. Sans les 8 € en trop, les deux barres sont égales : 50 − 8 = 42, puis 42 ÷ 2 = 21. La seconde a 21 € et la première 29 €. Vérification : 21 + 29 = 50.</p><p><strong>Motif évolutif.</strong> Une suite de figures compte 4, 7, 10, 13 segments. Chaque étape en ajoute 3. À l’étape 10, il y a 4 + 9 × 3 = 31 segments.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Une corde de 36 m est coupée en deux morceaux. L’un est 3 fois plus long que l’autre. Quelles sont les longueurs ?</p>",
       "r": [
        {
         "l": "Petit morceau",
         "t": "nombre",
         "v": 9,
         "u": "m"
        },
        {
         "l": "Grand morceau",
         "t": "nombre",
         "v": 27,
         "u": "m"
        }
       ],
       "c": "Il y a 4 parts égales : 36 ÷ 4 = 9. Les morceaux mesurent 9 m et 27 m."
      },
      {
       "q": "<p>Trois repas identiques et une livraison à 4 € coûtent 28 €. Quel est le prix d’un repas ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 8,
         "u": "€"
        }
       ],
       "c": "28 − 4 = 24, puis 24 ÷ 3 = 8 €."
      },
      {
       "q": "<p>Deux nombres ont pour somme 90 et pour différence 14. Quels sont ces nombres ?</p>",
       "r": [
        {
         "t": "liste",
         "v": [
          38,
          52
         ]
        }
       ],
       "c": "90 − 14 = 76, puis 76 ÷ 2 = 38. Les nombres sont 38 et 52."
      },
      {
       "q": "<p>Un carrelage s’agrandit par étapes et compte 5, 9, 13, 17 carreaux. Combien en compte l’étape 5 ? Et l’étape 20 ?</p>",
       "r": [
        {
         "l": "Étape 5",
         "t": "nombre",
         "v": 21
        },
        {
         "l": "Étape 20",
         "t": "nombre",
         "v": 81
        }
       ],
       "c": "Étape 5 : 21. Étape 20 : 5 + 19 × 4 = 81."
      },
      {
       "q": "<p>Un réservoir est rempli aux <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">5</span></span> et contient 60 L. Quelle est sa contenance ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 150,
         "u": "L"
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">5</span></span> correspond à 60 ÷ 2 = 30 L. La contenance est 5 × 30 = 150 L."
      },
      {
       "q": "<p>Un terrain rectangulaire de 30 m sur 18 m est clôturé, avec un portail de 4 m sans clôture. La clôture coûte 12 € le mètre. Quel est le coût ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 1104,
         "u": "€"
        }
       ],
       "c": "Périmètre : 96 m. Clôture : 96 − 4 = 92 m. Coût : 92 × 12 = 1 104 €."
      },
      {
       "q": "<p>Une personne dépense <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">3</span></span> de 90 €, puis <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">4</span></span> du reste. Combien lui reste-t-il ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 45,
         "u": "€"
        }
       ],
       "c": "Après la première dépense : 90 − 30 = 60 €. Un quart de 60 vaut 15. Il reste 45 €."
      },
      {
       "q": "<p>Un robot de découpe avance de 3 cm, tourne d’un quart de tour à droite, puis répète ces instructions. Combien de répétitions faut-il pour dessiner un carré ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 4,
         "u": "répétitions"
        }
       ],
       "c": "Quatre fois au total, une pour chaque côté."
      }
     ]
    },
    {
     "id": "6e-m13",
     "t": "Évaluation finale de maths, sur 20",
     "cours": "",
     "pre": "<p>Cette évaluation se fait sans cours et sans calculatrice. Chaque question vaut 2 points. À partir de 16/20, le niveau 5ème peut commencer.</p>",
     "ex": [
      {
       "q": "<p>Ranger dans l’ordre croissant : 7,08 et 7,8 et 7,18 et 7,081.</p>",
       "r": [
        {
         "t": "liste",
         "v": [
          7.08,
          7.081,
          7.18,
          7.8
         ],
         "ordre": 1
        }
       ],
       "c": "7,08 &lt; 7,081 &lt; 7,18 &lt; 7,8. Chapitre 1."
      },
      {
       "q": "<p>Calculer 15,6 − 8,74, puis 3,5 × 2,4.</p>",
       "r": [
        {
         "l": "15,6 − 8,74",
         "t": "nombre",
         "v": 6.86
        },
        {
         "l": "3,5 × 2,4",
         "t": "nombre",
         "v": 8.4
        }
       ],
       "c": "6,86 et 8,4. Chapitre 2."
      },
      {
       "q": "<p>Donner le quotient et le reste de 305 divisé par 14.</p>",
       "r": [
        {
         "l": "Quotient",
         "t": "nombre",
         "v": 21
        },
        {
         "l": "Reste",
         "t": "nombre",
         "v": 11
        }
       ],
       "c": "305 = 14 × 21 + 11. Quotient 21, reste 11. Chapitre 3."
      },
      {
       "q": "<p>Calculer <span class=\"fr\"><span class=\"n\">2</span><span class=\"d\">3</span></span> + <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">12</span></span> et simplifier.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 0.75,
         "irr": 1
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">8</span><span class=\"d\">12</span></span> + <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">12</span></span> = <span class=\"fr\"><span class=\"n\">9</span><span class=\"d\">12</span></span> = <span class=\"fr\"><span class=\"n\">3</span><span class=\"d\">4</span></span>. Chapitre 5."
      },
      {
       "q": "<p>Calculer 15 % de 60.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 9
        }
       ],
       "c": "60 × 15 ÷ 100 = 9. Chapitre 5."
      },
      {
       "q": "<p>6 places de cinéma coûtent 51 €. Combien coûtent 10 places ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 85,
         "u": "€"
        }
       ],
       "c": "51 ÷ 6 = 8,50 €, donc 85 €. Chapitre 6."
      },
      {
       "q": "<p>Une séance dure de 14 h 35 à 17 h 10. Quelle est sa durée ?</p>",
       "r": [
        {
         "l": "Heures",
         "t": "nombre",
         "v": 2,
         "u": "h"
        },
        {
         "l": "Minutes",
         "t": "nombre",
         "v": 35,
         "u": "min"
        }
       ],
       "c": "2 h 35 min. Chapitre 7."
      },
      {
       "q": "<p>Un rectangle de 9 cm de long a un périmètre de 30 cm. Calculer sa largeur, puis son aire.</p>",
       "r": [
        {
         "l": "Largeur",
         "t": "nombre",
         "v": 6,
         "u": "cm"
        },
        {
         "l": "Aire",
         "t": "nombre",
         "v": 54,
         "u": "cm²"
        }
       ],
       "c": "Demi-périmètre : 15 cm, donc largeur 6 cm. Aire : 54 cm². Chapitres 7 et 8."
      },
      {
       "q": "<p>Un triangle isocèle a deux angles de 65° à la base. Calculer le troisième angle.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 50,
         "u": "°"
        }
       ],
       "c": "180 − 130 = 50°. Chapitre 9."
      },
      {
       "q": "<p>Un sac contient 4 jetons verts, 5 jaunes et 11 noirs. Quelle est la probabilité de tirer un jeton jaune, en pourcentage ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 25,
         "u": "%"
        }
       ],
       "c": "<span class=\"fr\"><span class=\"n\">5</span><span class=\"d\">20</span></span> = <span class=\"fr\"><span class=\"n\">1</span><span class=\"d\">4</span></span>, soit 25 %. Chapitre 11."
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
     "id": "6e-p1",
     "t": "1. États de la matière",
     "cours": "<p>La matière existe surtout sous trois états.</p><div class=\"defile\"><table><thead><tr><th>État</th><th>Forme</th><th>Volume</th><th>Exemple</th></tr></thead><tbody><tr><td>Solide</td><td>propre</td><td>propre</td><td>glaçon</td></tr><tr><td>Liquide</td><td>celle du récipient, surface plane au repos</td><td>propre</td><td>eau</td></tr><tr><td>Gaz</td><td>occupe tout l’espace offert</td><td>variable</td><td>vapeur d’eau, air</td></tr></tbody></table></div><p><strong>Changements d’état</strong></p><ul><li>Solide vers liquide : fusion.</li><li>Liquide vers solide : solidification.</li><li>Liquide vers gaz : vaporisation, par évaporation ou par ébullition.</li><li>Gaz vers liquide : liquéfaction, souvent appelée condensation.</li></ul><p>Pour un corps pur comme l’eau, la température reste constante pendant le changement d’état. Ce <strong>palier</strong> se situe à 0 °C pour la fusion et à 100 °C pour l’ébullition, à la pression normale.</p><p>La masse ne change pas pendant un changement d’état. Le volume, lui, peut changer : l’eau prend plus de place en gelant.</p><p class=\"exemple\"><strong>Exemple.</strong> 200 g d’eau gèlent entièrement dans une bouteille. La glace a une masse de 200 g, mais un volume plus grand. Une bouteille en verre pleine peut donc casser.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Donner l’état de ces matières à température ambiante : huile, fer, oxygène de l’air.</p>",
       "r": [
        {
         "l": "Huile",
         "t": "choix",
         "c": [
          "solide",
          "liquide",
          "gaz"
         ],
         "v": 1
        },
        {
         "l": "Fer",
         "t": "choix",
         "c": [
          "solide",
          "liquide",
          "gaz"
         ],
         "v": 0
        },
        {
         "l": "Oxygène de l’air",
         "t": "choix",
         "c": [
          "solide",
          "liquide",
          "gaz"
         ],
         "v": 2
        }
       ],
       "c": "Huile : liquide. Fer : solide. Oxygène : gaz."
      },
      {
       "q": "<p>Nommer le changement d’état : du beurre fond dans une poêle.</p>",
       "r": [
        {
         "t": "texte",
         "v": [
          "fusion"
         ]
        }
       ],
       "c": "Fusion."
      },
      {
       "q": "<p>Nommer le changement d’état : de la buée se forme sur un miroir.</p>",
       "r": [
        {
         "t": "texte",
         "v": [
          "liquéfaction",
          "condensation"
         ]
        }
       ],
       "c": "Liquéfaction : la vapeur d’eau de l’air devient liquide au contact du miroir froid."
      },
      {
       "q": "<p>De l’eau pure refroidit. Mesures : 6 °C, 3 °C, 0 °C, 0 °C, 0 °C, −2 °C. Que se passe-t-il pendant les trois mesures à 0 °C ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "L’eau se solidifie. La température reste à 0 °C tant qu’il reste du liquide."
      },
      {
       "q": "<p>Un glaçon de 30 g fond dans un verre vide. Quelle est la masse de l’eau obtenue ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 30,
         "u": "g"
        }
       ],
       "c": "30 g, car la masse se conserve."
      },
      {
       "q": "<p>Pourquoi une flaque disparaît-elle sans atteindre 100 °C ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "L’eau s’évapore en surface à toute température. L’ébullition n’est pas nécessaire."
      },
      {
       "q": "<p>Le sable prend la forme de son récipient. Est-ce un liquide ?</p>",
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
       "c": "Non. Chaque grain garde sa forme, et la surface d’un tas n’est pas plane au repos."
      }
     ]
    },
    {
     "id": "6e-p2",
     "t": "2. Masse et volume",
     "cours": "<ul><li><strong>La masse</strong> se mesure avec une balance. 1 kg = 1 000 g et 1 t = 1 000 kg.</li><li><strong>Le volume</strong> d’un liquide se mesure avec une éprouvette graduée. 1 L = 1 000 mL, 1 mL = 1 cm³ et 1 L = 1 dm³.</li><li><strong>Volume d’un solide par déplacement d’eau :</strong> on lit le niveau avant, on plonge l’objet, on lit le niveau après, puis on soustrait.</li><li><strong>Même matière :</strong> la masse est proportionnelle au volume. Deux fois plus de fer pèse deux fois plus lourd.</li><li><strong>Matières différentes :</strong> à volume égal, les masses diffèrent. 1 L d’eau pèse environ 1 kg, contre environ 0,9 kg pour 1 L d’huile.</li></ul><p><strong>Lire une éprouvette :</strong> on place l’œil au niveau de la surface et on lit le bas de la courbe formée par l’eau.</p><p class=\"exemple\"><strong>Exemple.</strong> L’eau passe de 50 mL à 62 mL quand un caillou est plongé. Volume du caillou : 62 − 50 = 12 mL, soit 12 cm³.</p><h4>Expérience à la maison</h4><p>On pèse un verre doseur vide, puis avec 100 mL d’eau, puis avec 200 mL. On soustrait la masse du verre. Les masses d’eau doivent être proches de 100 g et 200 g.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Convertir 2,3 kg en grammes, puis 750 mL en litres.</p>",
       "r": [
        {
         "l": "2,3 kg",
         "t": "nombre",
         "v": 2300,
         "u": "g"
        },
        {
         "l": "750 mL",
         "t": "nombre",
         "v": 0.75,
         "u": "L"
        }
       ],
       "c": "2 300 g, puis 0,75 L."
      },
      {
       "q": "<p>Convertir 1,5 L en cm³.</p>",
       "r": [
        {
         "t": "nombre",
         "v": 1500,
         "u": "cm³"
        }
       ],
       "c": "1 500 cm³."
      },
      {
       "q": "<p>Une clé fait monter l’eau de 40 mL à 47 mL. Quel est son volume ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 7,
         "u": "cm³"
        }
       ],
       "c": "47 − 40 = 7 mL, soit 7 cm³."
      },
      {
       "q": "<p>10 cm³ d’aluminium pèsent 27 g. Quelle est la masse de 50 cm³ d’aluminium ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 135,
         "u": "g"
        }
       ],
       "c": "50 = 5 × 10, donc 5 × 27 = 135 g."
      },
      {
       "q": "<p>Quelle est la masse approximative de 3 L d’huile ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 2.7,
         "u": "kg"
        }
       ],
       "c": "3 × 0,9 = 2,7 kg environ."
      },
      {
       "q": "<p>Un récipient vide pèse 180 g. Rempli d’eau, il pèse 680 g. Quel volume d’eau contient-il ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 500,
         "u": "mL"
        }
       ],
       "c": "680 − 180 = 500 g d’eau, soit environ 500 mL."
      },
      {
       "q": "<p>Trois blocs ont le même volume de 10 cm³. Leurs masses sont 27 g, 79 g et 7 g. Lequel est en fer, sachant que 1 cm³ de fer pèse environ 7,9 g ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "celui de 27 g",
          "celui de 79 g",
          "celui de 7 g"
         ],
         "v": 1
        }
       ],
       "c": "10 × 7,9 = 79 g. Le bloc en fer est celui de 79 g."
      }
     ]
    },
    {
     "id": "6e-p3",
     "t": "3. Mélanges et solutions",
     "cours": "<ul><li><strong>Mélange hétérogène :</strong> plusieurs constituants sont visibles à l’œil nu. Exemple : eau et sable.</li><li><strong>Mélange homogène :</strong> les constituants ne se distinguent pas. Exemple : eau sucrée.</li><li><strong>Dissolution :</strong> un solide (le soluté) se disperse dans un liquide (le solvant). Il ne disparaît pas et la masse totale se conserve.</li><li><strong>Saturation :</strong> au-delà d’une certaine masse, le solide ne se dissout plus. Avec deux fois plus d’eau, la masse maximale dissoute double.</li><li><strong>Liquides miscibles :</strong> ils se mélangent, comme l’eau et le sirop. L’eau et l’huile ne sont pas miscibles, et l’huile reste au-dessus car elle est moins lourde à volume égal.</li><li><strong>L’air</strong> est un mélange de gaz : environ 78 % de diazote, 21 % de dioxygène et 1 % d’autres gaz.</li></ul><div class=\"defile\"><table><thead><tr><th>Séparation</th><th>Utilité</th></tr></thead><tbody><tr><td>Décantation</td><td>elle laisse un solide se déposer, ou deux liquides se séparer</td></tr><tr><td>Filtration</td><td>elle retient un solide non dissous</td></tr><tr><td>Évaporation</td><td>elle permet de récupérer un solide dissous, comme le sel</td></tr></tbody></table></div><p class=\"exemple\"><strong>Exemple.</strong> 10 g de sel dissous dans 200 g d’eau donnent 210 g d’eau salée.</p><h4>Expérience à la maison</h4><p>On dissout du sel de cuisine dans un verre d’eau, cuillère après cuillère, jusqu’à voir un dépôt. L’eau est alors saturée. On laisse ensuite un peu de cette eau dans une assiette : des cristaux apparaissent après évaporation.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Classer en homogène ou hétérogène : eau et huile, eau et sel dissous, soupe de légumes avec morceaux.</p>",
       "r": [
        {
         "l": "Eau et huile",
         "t": "choix",
         "c": [
          "homogène",
          "hétérogène"
         ],
         "v": 1
        },
        {
         "l": "Eau et sel dissous",
         "t": "choix",
         "c": [
          "homogène",
          "hétérogène"
         ],
         "v": 0
        },
        {
         "l": "Soupe avec morceaux",
         "t": "choix",
         "c": [
          "homogène",
          "hétérogène"
         ],
         "v": 1
        }
       ],
       "c": "Eau et huile : hétérogène. Eau et sel dissous : homogène. Soupe avec morceaux : hétérogène."
      },
      {
       "q": "<p>15 g de sucre se dissolvent dans 250 g d’eau. Quelle est la masse de la solution ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 265,
         "u": "g"
        }
       ],
       "c": "265 g."
      },
      {
       "q": "<p>Environ 36 g de sel au maximum se dissolvent dans 100 mL d’eau à 20 °C. Quelle masse maximale se dissout dans 500 mL ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 180,
         "u": "g"
        }
       ],
       "c": "500 mL = 5 × 100 mL, donc 5 × 36 = 180 g."
      },
      {
       "q": "<p>Que voit-on si 50 g de sel sont versés dans 100 mL d’eau à 20 °C ?</p>",
       "r": [
        {
         "l": "Masse de sel qui reste au fond",
         "t": "nombre",
         "v": 14,
         "u": "g"
        },
        {
         "l": "Description",
         "t": "libre"
        }
       ],
       "c": "L’eau est saturée. Environ 50 − 36 = 14 g de sel restent au fond."
      },
      {
       "q": "<p>Comment séparer du sable, du sel et de l’eau pour récupérer les deux solides ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "On filtre pour récupérer le sable. On laisse ensuite l’eau salée s’évaporer pour récupérer le sel."
      },
      {
       "q": "<p>« Le sucre a disparu dans le thé. » Corriger cette phrase.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Le sucre s’est dissous. Il est toujours présent, comme le montrent le goût et la masse."
      },
      {
       "q": "<p>Quel volume de dioxygène contient environ 200 L d’air ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 42,
         "u": "L"
        }
       ],
       "c": "21 % de 200 = 42 L."
      }
     ]
    },
    {
     "id": "6e-p4",
     "t": "4. Mouvements",
     "cours": "<p>Un mouvement se décrit toujours <strong>par rapport à un observateur ou à un objet de référence</strong>. Une personne assise dans un train est immobile par rapport au train, mais en mouvement par rapport au quai.</p><ul><li><strong>Trajectoire :</strong> ensemble des positions occupées. Elle peut être une ligne droite (rectiligne), un cercle (circulaire) ou une courbe quelconque.</li><li><strong>Vitesse constante :</strong> l’objet parcourt des distances égales pendant des durées égales.</li><li><strong>Vitesse qui augmente :</strong> les distances parcourues pendant des durées égales sont de plus en plus grandes.</li><li><strong>Comparer deux vitesses :</strong> pour une même durée, l’objet le plus rapide va le plus loin. Pour une même distance, il met le moins de temps.</li></ul><p><strong>La Terre</strong> tourne sur elle-même en environ 24 h, d’où le jour et la nuit. Elle fait le tour du Soleil en environ 365 jours et un quart. L’inclinaison de son axe explique les saisons.</p><p class=\"exemple\"><strong>Exemple.</strong> Une bille est photographiée à intervalles réguliers. Ses positions sont 0 cm, 2 cm, 6 cm et 12 cm. Les écarts valent 2, 4 et 6 cm : la vitesse augmente.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Donner la trajectoire d’une nacelle de grande roue, puis d’un ascenseur, par rapport au sol.</p>",
       "r": [
        {
         "l": "Nacelle",
         "t": "choix",
         "c": [
          "rectiligne",
          "circulaire"
         ],
         "v": 1
        },
        {
         "l": "Ascenseur",
         "t": "choix",
         "c": [
          "rectiligne",
          "circulaire"
         ],
         "v": 0
        }
       ],
       "c": "Nacelle : circulaire. Ascenseur : rectiligne."
      },
      {
       "q": "<p>Une valise est posée dans un bus qui roule. Est-elle en mouvement par rapport au bus ? Par rapport à la route ?</p>",
       "r": [
        {
         "l": "Par rapport au bus",
         "t": "choix",
         "c": [
          "en mouvement",
          "immobile"
         ],
         "v": 1
        },
        {
         "l": "Par rapport à la route",
         "t": "choix",
         "c": [
          "en mouvement",
          "immobile"
         ],
         "v": 0
        }
       ],
       "c": "Immobile par rapport au bus. En mouvement par rapport à la route."
      },
      {
       "q": "<p>Positions à intervalles réguliers : 0, 5, 10, 15, 20 cm. Que dire de la vitesse ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "elle augmente",
          "elle diminue",
          "elle est constante"
         ],
         "v": 2
        }
       ],
       "c": "Elle est constante, car tous les écarts valent 5 cm."
      },
      {
       "q": "<p>Positions à intervalles réguliers : 0, 9, 16, 21, 24 cm. Que dire de la vitesse ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "elle augmente",
          "elle diminue",
          "elle est constante"
         ],
         "v": 1
        }
       ],
       "c": "Elle diminue, car les écarts valent 9, 7, 5 puis 3 cm."
      },
      {
       "q": "<p>En 10 s, A parcourt 60 m et B parcourt 45 m. Qui est le plus rapide ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "A",
          "B"
         ],
         "v": 0
        }
       ],
       "c": "A, qui parcourt une plus grande distance pendant la même durée."
      },
      {
       "q": "<p>Sur 100 m, C met 14 s et D met 17 s. Qui est le plus rapide ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "C",
          "D"
         ],
         "v": 0
        }
       ],
       "c": "C, qui met moins de temps sur la même distance."
      },
      {
       "q": "<p>Les saisons viennent-elles de la distance entre la Terre et le Soleil ?</p>",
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
         "l": "Explication",
         "t": "libre"
        }
       ],
       "c": "Non. Elles viennent de l’inclinaison de l’axe de la Terre. Quand c’est l’été en France, c’est l’hiver en Australie, à la même distance du Soleil."
      }
     ]
    },
    {
     "id": "6e-p5",
     "t": "5. Circuits électriques",
     "cours": "<p>Un circuit fonctionne s’il forme une <strong>boucle fermée</strong> avec un générateur et un récepteur.</p><div class=\"fig\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 180\" width=\"420\" height=\"180\" role=\"img\" aria-label=\"Circuit à une boucle avec pile, lampe et interrupteur\"><g font-family=\"Inter\" font-size=\"12\" fill=\"#1d2733\"><path d=\"M80 30H340V150H80Z\" fill=\"none\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><rect x=\"205\" y=\"27\" width=\"10\" height=\"6\" fill=\"#fff\"/><line x1=\"205\" y1=\"16\" x2=\"205\" y2=\"44\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><line x1=\"215\" y1=\"22\" x2=\"215\" y2=\"38\" stroke=\"#1d2733\" stroke-width=\"3.5\"/><text x=\"195\" y=\"24\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">+</text><text x=\"226\" y=\"24\" text-anchor=\"middle\" fill=\"#1d2733\" font-size=\"12\">−</text><circle cx=\"340\" cy=\"90\" r=\"14\" fill=\"#fff\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><path d=\"M330 80L350 100M350 80L330 100\" fill=\"none\" stroke=\"#1d2733\" stroke-width=\"1.4\"/><circle cx=\"188\" cy=\"150\" r=\"3\" fill=\"#1d2733\"/><circle cx=\"232\" cy=\"150\" r=\"3\" fill=\"#1d2733\"/><line x1=\"188\" y1=\"150\" x2=\"232\" y2=\"150\" stroke=\"#1d2733\" stroke-width=\"2\"/><text x=\"210\" y=\"62\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"12\">pile</text><text x=\"362\" y=\"94\" text-anchor=\"start\" fill=\"#66717f\" font-size=\"12\">lampe</text><text x=\"210\" y=\"172\" text-anchor=\"middle\" fill=\"#66717f\" font-size=\"12\">interrupteur fermé</text></g></svg></div><ul><li><strong>Générateur :</strong> fournit l’énergie électrique, comme une pile.</li><li><strong>Récepteur :</strong> convertit cette énergie, comme une lampe ou un moteur.</li><li><strong>Interrupteur ouvert :</strong> la boucle est coupée, rien ne fonctionne. <strong>Interrupteur fermé :</strong> le courant circule.</li><li><strong>Conducteurs :</strong> métaux et graphite. <strong>Isolants :</strong> plastique, verre, bois sec, air.</li><li><strong>Ordre des composants :</strong> dans une boucle unique, changer leur ordre ne change pas le fonctionnement.</li><li><strong>Le courant ne s’use pas :</strong> il est le même avant et après la lampe. C’est la réserve d’énergie de la pile qui diminue.</li></ul><p class=\"piege\"><strong>Sécurité :</strong> on ne fait jamais d’expérience avec une prise murale. Le courant du secteur peut tuer. On utilise uniquement des piles, et on ne relie jamais directement leurs deux bornes par un fil, car ce court-circuit chauffe et peut provoquer un incendie.</p><p class=\"exemple\"><strong>Exemple.</strong> Une lampe placée après l’interrupteur brille autant que si elle est placée avant.</p>",
     "pre": "",
     "ex": [
      {
       "q": "<p>Classer en conducteur ou isolant : clou en fer, règle en plastique, feuille d’aluminium, verre.</p>",
       "r": [
        {
         "l": "Clou en fer",
         "t": "choix",
         "c": [
          "conducteur",
          "isolant"
         ],
         "v": 0
        },
        {
         "l": "Règle en plastique",
         "t": "choix",
         "c": [
          "conducteur",
          "isolant"
         ],
         "v": 1
        },
        {
         "l": "Feuille d’aluminium",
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
        }
       ],
       "c": "Conducteurs : clou en fer et feuille d’aluminium. Isolants : règle en plastique et verre."
      },
      {
       "q": "<p>Un circuit contient une pile, une lampe et un interrupteur ouvert. La lampe brille-t-elle ? Pourquoi ?</p>",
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
         "l": "Pourquoi",
         "t": "libre"
        }
       ],
       "c": "Non, car la boucle est ouverte."
      },
      {
       "q": "<p>Dessiner le schéma normalisé d’une pile, de deux lampes et d’un interrupteur fermé dans une seule boucle.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Un rectangle de fils avec le symbole de la pile, deux cercles barrés d’une croix et un interrupteur fermé.",
       "d": 1
      },
      {
       "q": "<p>Dans ce circuit à deux lampes, une lampe grille et coupe le passage. Que fait l’autre ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "elle brille encore",
          "elle s’éteint",
          "elle brille plus fort"
         ],
         "v": 1
        }
       ],
       "c": "Elle s’éteint aussi, car la boucle unique est coupée."
      },
      {
       "q": "<p>« La première lampe consomme du courant, la seconde en reçoit donc moins. » Cette phrase est-elle juste ?</p>",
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
         "l": "Explication",
         "t": "libre"
        }
       ],
       "c": "Non. Le courant est le même dans toute la boucle."
      },
      {
       "q": "<p>En quoi un moteur convertit-il surtout l’énergie électrique ? Et une lampe ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Moteur : en énergie de mouvement. Lampe : en lumière. Les deux produisent aussi de la chaleur."
      },
      {
       "q": "<p>Pourquoi les fils électriques sont-ils entourés de plastique ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Le plastique est isolant. Il évite l’électrocution et les courts-circuits."
      }
     ]
    },
    {
     "id": "6e-p6",
     "t": "Évaluation finale de physique-chimie, sur 20",
     "cours": "",
     "pre": "<p>Chaque question vaut 2 points. À partir de 16/20, le niveau 5ème peut commencer.</p>",
     "ex": [
      {
       "q": "<p>Nommer le passage de l’état liquide à l’état solide.</p>",
       "r": [
        {
         "t": "texte",
         "v": [
          "solidification"
         ]
        }
       ],
       "c": "Solidification. Chapitre 1."
      },
      {
       "q": "<p>Pendant la fusion de la glace pure, comment évolue la température ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "elle augmente",
          "elle diminue",
          "elle reste constante"
         ],
         "v": 2
        }
       ],
       "c": "Elle reste constante à 0 °C. Chapitre 1."
      },
      {
       "q": "<p>Convertir 0,35 L en mL, puis en cm³.</p>",
       "r": [
        {
         "l": "En mL",
         "t": "nombre",
         "v": 350,
         "u": "mL"
        },
        {
         "l": "En cm³",
         "t": "nombre",
         "v": 350,
         "u": "cm³"
        }
       ],
       "c": "350 mL, soit 350 cm³. Chapitre 2."
      },
      {
       "q": "<p>Une pierre fait monter l’eau de 65 mL à 92 mL. Quel est son volume ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 27,
         "u": "cm³"
        }
       ],
       "c": "27 mL, soit 27 cm³. Chapitre 2."
      },
      {
       "q": "<p>20 cm³ d’un métal pèsent 54 g. Quelle est la masse de 60 cm³ de ce métal ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 162,
         "u": "g"
        }
       ],
       "c": "3 × 54 = 162 g. Chapitre 2."
      },
      {
       "q": "<p>8 g de sel sont dissous dans 150 g d’eau. Quelle est la masse de la solution ?</p>",
       "r": [
        {
         "t": "nombre",
         "v": 158,
         "u": "g"
        }
       ],
       "c": "158 g. Chapitre 3."
      },
      {
       "q": "<p>Quelle technique sépare l’eau et le sable en retenant le sable ?</p>",
       "r": [
        {
         "t": "texte",
         "v": [
          "filtration",
          "filtrage"
         ]
        }
       ],
       "c": "La filtration. Chapitre 3."
      },
      {
       "q": "<p>Positions à intervalles réguliers : 0, 3, 8, 15 cm. La vitesse est-elle constante ?</p>",
       "r": [
        {
         "t": "choix",
         "c": [
          "oui",
          "non, elle augmente",
          "non, elle diminue"
         ],
         "v": 1
        }
       ],
       "c": "Non, elle augmente : les écarts valent 3, 5 puis 7 cm. Chapitre 4."
      },
      {
       "q": "<p>Pourquoi une lampe s’éteint-elle quand l’interrupteur est ouvert ?</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "La boucle est coupée et le courant ne circule plus. Chapitre 5."
      },
      {
       "q": "<p>Citer deux conducteurs et deux isolants.</p>",
       "r": [
        {
         "t": "libre"
        }
       ],
       "c": "Par exemple fer et cuivre, puis plastique et verre. Chapitre 5."
      }
     ],
     "ctl": 1
    }
   ]
  }
 ]
});
