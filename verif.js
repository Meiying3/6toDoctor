// Compare une réponse saisie à la réponse attendue.
// Chaque fonction renvoie { etat: 'ok' | 'ko' | 'forme' | 'vide', msg }.
// « forme » signale une réponse à réécrire (unité en trop, fraction non simplifiée, etc.).
(function (racine) {
  const EXP = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9, '⁻': '-', '⁺': '' };
  const ok = { etat: 'ok' }, ko = { etat: 'ko' }, vide = { etat: 'vide' };
  const forme = msg => ({ etat: 'forme', msg });
  const sansAccent = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));

  // Uniformise les signes : moins, virgule, exposants, multiplication.
  function propre(s) {
    return s.replace(/[−–—]/g, '-').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, m => '^' + [...m].map(c => EXP[c]).join(''))
      .replace(/[₀-₉]/g, c => c.charCodeAt(0) - 0x2080).replace(/[×·]/g, '*').replace(/÷/g, '/')
      .replace(/(\d),(\d)/g, '$1.$2').replace(/[’]/g, "'").trim();
  }

  // Petit calculateur : nombres, lettres, + - * / ^, parenthèses, racine, pi.
  function calcule(texte, vars) {
    const s = texte.toLowerCase().replace(/racine|sqrt/g, '√').replace(/pi/g, 'π').replace(/\s/g, '');
    let i = 0;
    const somme = () => { let v = produit(); while (s[i] === '+' || s[i] === '-') v = s[i++] === '+' ? v + produit() : v - produit(); return v; };
    const produit = () => {
      let v = signe();
      for (;;) {
        if (s[i] === '*') { i++; v *= signe(); } else if (s[i] === '/') { i++; v /= signe(); } else if (i < s.length && /[\d.a-z(√π]/.test(s[i])) v *= puissance(); else return v;
      }
    };
    const signe = () => (s[i] === '-' ? (i++, -signe()) : s[i] === '+' ? (i++, signe()) : puissance());
    const puissance = () => { const b = atome(); if (s[i] === '^') { i++; return b ** signe(); } return b; };
    const atome = () => {
      if (s[i] === '(') { i++; const v = somme(); if (s[i++] !== ')') throw Error('parenthèse'); return v; }
      if (s[i] === '√') { i++; return Math.sqrt(atome()); }
      if (s[i] === 'π') { i++; return Math.PI; }
      const m = /^\d*\.?\d+/.exec(s.slice(i));
      if (m) { i += m[0].length; return +m[0]; }
      if (vars && s[i] in vars) return vars[s[i++]];
      throw Error('caractère');
    };
    const v = somme();
    if (i < s.length || Number.isNaN(v)) throw Error('fin');
    return v;
  }

  // Lit un nombre, une fraction ou une écriture avec une puissance de 10.
  function lisNombre(s) {
    s = s.replace(/\s/g, '').replace(/^\((.*)\)$/, '$1');
    let m;
    if ((m = /^([+-]?(?:\d+\.?\d*|\.\d+))$/.exec(s))) return { v: +m[1], type: 'decimal' };
    if ((m = /^([+-]?)\(?([+-]?[\d.]+)\)?\/\(?([+-]?[\d.]+)\)?$/.exec(s)) && +m[3]) return { v: (m[1] === '-' ? -1 : 1) * m[2] / m[3], type: 'fraction', n: +m[2], d: +m[3] };
    if ((m = /^([+-]?[\d.]+)(?:[*x]10\^\(?([+-]?\d+)\)?|e([+-]?\d+))$/i.exec(s))) { const e = +(m[2] ?? m[3]); return { v: +(m[1] + 'e' + e), type: 'sci', a: +m[1], e }; }
    if ((m = /^10\^\(?([+-]?\d+)\)?$/.exec(s))) return { v: +('1e' + +m[1]), type: 'sci', a: 1, e: +m[1] };
    return null;
  }
  const proche = (a, b, tol) => Math.abs(a - b) <= (tol || 1e-9 * Math.max(1, Math.abs(b)));

  // Retire « x = » au début et l'unité attendue à la fin.
  function sansUnite(brut, unite) {
    let s = propre(brut).replace(/^[a-z]\w*(\([^)]*\))?\s*=\s*/i, '').replace(/[.;]$/, '');
    if (/^[^a-zµ°€%Ω]*$/i.test(s)) return s;
    const m = /^(.*10\^\(?[+-]?\d+\)?)\s*([a-zµ°€%Ω].*)$/i.exec(s) || /^(.*?[\d)])\s*([a-zàâéèêîôûœµ°€%Ω].*)$/i.exec(s);
    if (!m || /^(e[+-]?\d|x\s*10)/i.test(m[2])) return s;
    const u = t => sansAccent(propre(t).toLowerCase()).replace(/[\^\s]/g, '').replace(/s$/, '');
    return unite && u(m[2]) === u(unite) ? m[1] : null;
  }

  function nombre(brut, f) {
    const s = sansUnite(brut, f.u);
    if (s === null) return forme(f.u ? `Seul le nombre est attendu, l’unité est affichée à côté.` : 'Seul le nombre est attendu.');
    const n = lisNombre(s);
    if (!n) return forme('Un seul nombre est attendu, par exemple 12,5 ou 3/4.');
    if (f.sci) {
      const juste = n.type === 'sci' && n.e === f.e && proche(n.a, f.a, f.tol);
      if (juste) return ok;
      return proche(n.v, f.a * 10 ** f.e, (f.tol || 1e-9) * 10 ** f.e) ? forme('La valeur est bonne. La notation scientifique est attendue, par exemple 6,2 × 10^5.') : ko;
    }
    if (!proche(n.v, f.v, f.tol)) {
      const infini = !f.tol && !Number.isInteger(+(f.v * 1e6).toFixed(6));
      return infini && n.type === 'decimal' && Math.abs(n.v - f.v) < 0.006 ? forme('La valeur est arrondie. La valeur exacte est attendue, avec une fraction.') : ko;
    }
    if (f.dec && n.type === 'fraction') return forme('La valeur est bonne. Un nombre décimal est attendu.');
    if (f.irr && n.type === 'fraction' && (pgcd(n.n, n.d) !== 1 || n.d === 1)) return forme('La valeur est bonne, mais la fraction se simplifie encore.');
    return ok;
  }

  function liste(brut, f) {
    // Avec des entiers, la virgule sert de séparateur.
    if (f.v.every(Number.isInteger)) brut = brut.replace(/,/g, ' ');
    const s = propre(brut).replace(/^\{|\}$/g, '');
    const parts = s.split(/\s*(?:[;<>&]|,|\bet\b|\bou\b|\bpuis\b)\s*|\s+/).filter(Boolean).map(lisNombre);
    if (parts.some(p => !p)) return forme('Les nombres se séparent par un espace ou par un point-virgule.');
    const a = parts.map(p => p.v), b = f.v.slice();
    if (!f.ordre) { a.sort((x, y) => x - y); b.sort((x, y) => x - y); }
    return a.length === b.length && a.every((x, i) => proche(x, b[i])) ? ok : ko;
  }

  function texte(brut, f) {
    const net = t => sansAccent(propre(t).toLowerCase()).replace(/[.!?]+$/, '').replace(/^(c'est |il s'agit )?(du |de la |de l'|des |une |un |le |la |les |l'|d'une |d'un )?(point |sommet |vecteur (?!nul))?/, '').replace(/[\s'-]/g, '');
    const s = net(brut);
    return f.v.some(v => { const a = net(v); return s === a || (a.length > 4 && s.includes(a) && !/\bpas\b|\bnon\b(?! misc)/i.test(brut)); }) ? ok : ko;
  }

  // Nombre de termes hors parenthèses : distingue forme développée et forme factorisée.
  function termes(t) {
    const s = propre(t).replace(/\s/g, ''); let p = 0, n = 1;
    for (let i = 0; i < s.length; i++) { if (s[i] === '(') p++; else if (s[i] === ')') p--; else if (!p && i && /[+-]/.test(s[i]) && !/[*/^+-]/.test(s[i - 1])) n++; }
    return n;
  }
  function litteral(brut, f) {
    const s = propre(brut).replace(/^[a-z]\w*(\([^)]*\))?\s*=\s*/i, '');
    const lettres = [...new Set(f.v.replace(/[^a-z]/g, ''))];
    try {
      for (const t of [1.37, -2.61, 0.53, 4.19]) {
        const vars = {}; lettres.forEach((l, i) => { vars[l] = t + i * 1.7; });
        if (!proche(calcule(s, vars), calcule(f.v, vars), 1e-7 * Math.max(1, Math.abs(calcule(f.v, vars))))) return ko;
      }
    } catch { return forme('Écriture non reconnue. Exemple : 3x^2 − 5x + 1.'); }
    if (f.libre) return ok;
    const factorise = f.v.includes('(');
    if (termes(s) !== termes(f.v) || (!factorise && /\(/.test(s))) return forme(factorise ? 'La valeur est bonne, mais un produit est attendu.' : 'La valeur est bonne, mais l’expression n’est pas développée et réduite.');
    return ok;
  }

  function verifie(f, rep) {
    if (f.t === 'choix') return rep === undefined || rep === '' ? vide : +rep === f.v ? ok : ko;
    if (!rep || !String(rep).trim()) return vide;
    return { nombre, liste, texte, litteral }[f.t](String(rep), f);
  }
  racine.verifie = verifie;
  if (typeof module !== 'undefined') module.exports = { verifie };
})(typeof window !== 'undefined' ? window : globalThis);
