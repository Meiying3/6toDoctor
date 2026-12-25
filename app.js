// Affiche l'accueil, les niveaux et les chapitres. Les contenus viennent de niveaux/*.js.
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const NIV = window.NIVEAUX, main = $('#contenu'), fil = $('#fil');
  const CHAP = new Map();
  for (const n of NIV) for (const m of n.mat) m.ch.forEach((c, i) => CHAP.set(c.id, { c, n, m, i }));
  const suite = [...CHAP.keys()];

  // Progression, gardée dans ce navigateur. e[id][numéro] = { r: réponses, s: 'ok' | 'ko', vu: correction affichée }
  const CLE = 'formation-college-v1';
  let etat = { e: {}, dernier: null, ctl: {} };
  try { etat = { ...etat, ...JSON.parse(localStorage.getItem(CLE) || '{}') }; } catch { /* stockage indisponible */ }
  const garde = () => { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch { /* stockage indisponible */ } };
  const rep = (id, n) => ((etat.e[id] ??= {})[n] ??= { r: [] });
  const lu = (id, n) => etat.e[id]?.[n];
  const justes = c => c.ex.filter((_, i) => lu(c.id, i)?.s === 'ok').length;
  const faits = c => c.ex.filter((_, i) => lu(c.id, i)?.s).length;
  const chaps = n => n.mat.flatMap(m => m.ch);
  const somme = (l, f) => l.reduce((a, x) => a + f(x), 0);
  const pluriel = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`;

  const jauge = (j, t) => `<span class="jauge" aria-hidden="true"><i style="width:${100 * j / t}%"></i></span>`;

  // Thèmes affichés sur l'accueil. Un niveau sans thèmes affiche son nombre de chapitres.
  const THEMES = {
    '6e': { Maths: 'Décimaux, fractions, proportionnalité, aires et angles', 'Physique-chimie': 'États de la matière, mélanges, mouvements, circuits' },
    '5e': { Maths: 'Nombres relatifs, calcul littéral, triangles, volumes', 'Physique-chimie': 'pH, masse volumique, vitesse, énergie, lumière et son' },
    '4e': { Maths: 'Puissances, équations, Pythagore, statistiques', 'Physique-chimie': 'Atomes et molécules, combustions, forces, puissance électrique' },
    '3e': { Maths: 'Fonctions, Thalès, trigonométrie, probabilités, Python', 'Physique-chimie': 'Ions, gravitation, énergie mécanique, lois de l’électricité' },
  };
  const FIGURE = `<svg class="figure" viewBox="20 30 1180 320" preserveAspectRatio="xMinYMid slice" role="img" aria-label="Cercle trigonométrique et courbe du sinus : la hauteur du point sur le cercle donne la hauteur de la courbe">
<g fill="none" stroke="currentColor" stroke-width="1.5"><path opacity=".45" d="M20 190H1200M170 40V340M360 40V340"/><circle cx="170" cy="190" r="130"/><path d="M170 190L253.6 90.4"/><path d="M204 190A34 34 0 0 0 191.9 164.0"/><path stroke-dasharray="5 5" opacity=".8" d="M253.6 90.4H440.3"/></g>
<polyline class="courbe" points="360.0,190.0 364.6,183.5 369.2,177.0 373.8,170.6 378.4,164.2 383.0,157.8 387.6,151.6 392.2,145.4 396.8,139.4 401.4,133.5 406.0,127.7 410.6,122.1 415.2,116.6 419.8,111.3 424.4,106.3 429.0,101.4 433.6,96.7 438.2,92.3 442.8,88.2 447.4,84.3 452.0,80.6 456.6,77.2 461.2,74.1 465.8,71.3 470.4,68.8 475.0,66.6 479.6,64.7 484.2,63.2 488.8,61.9 493.4,60.9 498.0,60.3 502.6,60.0 507.2,60.1 511.8,60.4 516.4,61.1 521.0,62.1 525.6,63.4 530.2,65.0 534.8,67.0 539.4,69.2 544.0,71.8 548.6,74.6 553.2,77.8 557.8,81.2 562.4,84.9 567.0,88.9 571.6,93.1 576.2,97.5 580.8,102.2 585.4,107.1 590.0,112.2 594.6,117.5 599.2,123.0 603.8,128.6 608.4,134.4 613.0,140.4 617.6,146.5 622.2,152.6 626.8,158.9 631.4,165.2 636.0,171.7 640.6,178.1 645.2,184.6 649.8,191.1 654.4,197.6 659.0,204.1 663.6,210.5 668.2,216.9 672.8,223.2 677.4,229.5 682.0,235.6 686.6,241.6 691.2,247.5 695.8,253.3 700.4,258.9 705.0,264.3 709.6,269.5 714.2,274.6 718.8,279.4 723.4,284.0 728.0,288.4 732.6,292.5 737.2,296.4 741.8,300.0 746.4,303.3 751.0,306.3 755.6,309.1 760.2,311.6 764.8,313.7 769.4,315.6 774.0,317.1 778.6,318.3 783.2,319.2 787.8,319.7 792.4,320.0 797.0,319.9 801.6,319.5 806.2,318.8 810.8,317.7 815.4,316.3 820.0,314.7 824.6,312.7 829.2,310.4 833.8,307.7 838.4,304.8 843.0,301.7 847.6,298.2 852.2,294.5 856.8,290.5 861.4,286.2 866.0,281.7 870.6,277.0 875.2,272.1 879.8,266.9 884.4,261.6 889.0,256.1 893.6,250.4 898.2,244.6 902.8,238.6 907.4,232.5 912.0,226.3 916.6,220.0 921.2,213.7 925.8,207.3 930.4,200.8 935.0,194.3 939.6,187.8 944.2,181.3 948.8,174.8 953.4,168.4 958.0,162.0 962.6,155.7 967.2,149.5 971.8,143.4 976.4,137.4 981.0,131.5 985.6,125.8 990.2,120.2 994.8,114.8 999.4,109.6 1004.0,104.6 1008.6,99.8 1013.2,95.2 1017.8,90.9 1022.4,86.8 1027.0,83.0 1031.6,79.4 1036.2,76.2 1040.8,73.2 1045.4,70.5 1050.0,68.1 1054.6,66.0 1059.2,64.2 1063.8,62.7 1068.4,61.5 1073.0,60.7 1077.6,60.2 1082.2,60.0 1086.8,60.1 1091.4,60.6 1096.0,61.4 1100.6,62.5 1105.2,63.9 1109.8,65.7 1114.4,67.7 1119.0,70.1 1123.6,72.7 1128.2,75.7 1132.8,78.9 1137.4,82.4 1142.0,86.2 1146.6,90.2 1151.2,94.5 1155.8,99.1 1160.4,103.8 1165.0,108.8 1169.6,114.0 1174.2,119.3 1178.8,124.9 1183.4,130.6 1188.0,136.4 1192.6,142.4 1197.2,148.5 1201.8,154.7 1206.4,161.0 1211.0,167.4 1215.6,173.8"/><g class="hauteur"><path d="M253.6 190V90.4M440.3 190V90.4"/><circle cx="253.6" cy="90.4" r="6"/><circle cx="440.3" cy="90.4" r="6"/></g>
<g fill="currentColor" font-size="21"><text x="212" y="177">α</text><text x="453.3" y="152">sin α</text><text x="657.0" y="172">180°</text><text x="946.1" y="217">360°</text></g></svg>`;

  function accueil() {
    const d = etat.dernier && CHAP.get(etat.dernier);
    const premier = CHAP.get(suite[0]);
    const cible = d || premier;
    fil.innerHTML = '<a href="#accueil" aria-current="page">6toDoctor</a>';
    main.innerHTML = `<section class="ouverture"><div class="large"><h1>Reprendre les maths et la physique-chimie depuis les bases</h1>
      <p class="intro">Un parcours pour adultes, du programme de ${NIV[0].n} à celui de ${NIV.at(-1).n}. Chaque chapitre donne l’essentiel du cours, des questions et leur correction.</p>
      <p><a class="bouton clair" href="#${cible.c.id}">${d ? 'Reprendre' : 'Commencer'} : ${cible.n.n}, ${cible.c.t}</a></p></div>${FIGURE}</section>
      <section class="large"><h2>Programme</h2><ul class="parcours">${NIV.map(n => { const t = somme(chaps(n), c => c.ex.length), j = somme(chaps(n), justes);
        return `<li><a href="#${n.id}"><b>${n.n}</b><span class="themes">${n.mat.map(m => `<span><strong>${m.n}</strong> ${THEMES[n.id]?.[m.n] || pluriel(m.ch.length, 'chapitre')}</span>`).join('')}</span>
        <span class="avance">${j} sur ${t}${jauge(j, t)}</span></a></li>`; }).join('')}</ul></section>
      <section class="large mode"><h2>Méthode</h2><ol>
      <li><b>On lit le cours</b> et on refait l’exemple sans regarder la solution.</li>
      <li><b>On répond aux questions.</b> En cas d’erreur, un nouvel essai est possible avant d’ouvrir la correction.</li>
      <li><b>On étudie la correction</b>, même quand la réponse est juste, pour comparer les démarches.</li>
      <li><b>On valide le niveau</b> avec une évaluation finale notée sur 20 dans chaque matière.</li></ol>
      <p class="note">Les réponses sont enregistrées dans ce navigateur, sur cet appareil uniquement.</p></section>`;
  }

  function niveau(n) {
    fil.innerHTML = `<a href="#accueil">6toDoctor</a><a href="#${n.id}" aria-current="page">${n.n}</a>`;
    main.innerHTML = `<section class="tete"><div class="large"><h1>Niveau ${n.n}</h1></div></section>
      <div class="large matieres">${n.mat.map(m => `<section><h2>${m.n}</h2><ul class="sommaire">${m.ch.map(c => {
        const j = justes(c), f = faits(c), note = c.ctl && etat.ctl[c.id];
        return `<li><a href="#${c.id}" class="${c.ctl ? 'controle' : ''}"><span>${c.t}</span><span class="score">${c.ctl ? (note ? `${2 * j}/20` : 'À faire') : `${j}/${c.ex.length}`}</span>${jauge(j, c.ex.length)}
        ${f > j && (!c.ctl || note) ? `<small>${pluriel(f - j, 'question')} à revoir</small>` : ''}</a></li>`; }).join('')}</ul></section>`).join('')}</div>`;
  }

  function champ(f, id, val, seul) {
    const lab = f.l || (f.t === 'libre' ? (seul ? 'Réponse' : 'Explication') : 'Réponse');
    const v = val ?? '';
    if (f.t === 'choix') return `<fieldset class="champ"><legend>${lab}</legend><div class="choix">${f.c.map((c, i) => `<label><input type="radio" name="${id}" id="${id}-${i}" value="${i}" ${String(v) === String(i) ? 'checked' : ''}><span>${c}</span></label>`).join('')}</div></fieldset>`;
    const aide = { liste: f.ordre ? 'Nombres dans l’ordre, séparés par un espace' : 'Nombres séparés par un espace' }[f.t];
    const corps = f.t === 'libre' ? `<textarea id="${id}" rows="3"></textarea>`
      : `<span class="saisie"><input id="${id}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" class="${f.t}" ${aide ? `aria-describedby="${id}-a"` : ''}>${f.u ? `<span class="unite">${f.u}</span>` : ''}</span>`;
    return `<div class="champ"><label for="${id}">${lab}</label>${corps}${aide ? `<small id="${id}-a">${aide}</small>` : ''}</div>`;
  }

  function chapitre({ c, n, m, i }) {
    etat.dernier = c.id; garde();
    fil.innerHTML = `<a href="#accueil">6toDoctor</a><a href="#${n.id}">${n.n}</a><span aria-current="page">${m.n}</span>`;
    const p = suite.indexOf(c.id), av = suite[p - 1], ap = suite[p + 1];
    const lien = (k, s) => { const x = k && CHAP.get(k); return x ? `<a class="${s}" href="#${k}"><small>${s === 'avant' ? 'Précédent' : 'Suivant'}${x.n !== n ? `, ${x.n.n}` : ''}</small>${x.c.t}</a>` : '<span></span>'; };
    main.innerHTML = `<section class="tete"><div class="large"><p>${n.n}, ${m.n}</p><h1>${c.t}</h1></div></section>
      <div class="large chap">
      ${c.ctl ? '' : `<article class="cours"><h2>Cours</h2>${c.cours}</article>`}
      <section class="exos"><div class="tetex"><h2>${c.ctl ? 'Questions' : 'Questions et réponses'}</h2><p id="score" class="score" role="status"></p></div>
      ${c.pre}
      <details class="aide"><summary>Écriture des symboles</summary><p>Fraction : 3/4. Puissance : x^2 ou 10^-3. Multiplication : *. Notation scientifique : 6,2 × 10^5 ou 6,2*10^5. Virgule ou point pour les décimaux. L’unité affichée à côté de la case ne se recopie pas.</p></details>
      <ol class="liste">${c.ex.map((e, k) => `<li class="exo" data-n="${k}"><div class="num" aria-hidden="true">${k + 1}</div><div class="corps"><div class="question">${e.q}</div>
        ${e.d ? '<p class="note">La figure se trace sur papier, puis se compare avec la correction.</p>' : ''}
        <form novalidate>${e.r.map((f, q) => champ(f, `${c.id}-${k}-${q}`, lu(c.id, k)?.r[q], e.r.length === 1)).join('')}<div class="actions"></div><div class="retour" role="status"></div></form><div class="correction" hidden></div></div></li>`).join('')}</ol>
      <div id="fin"></div></section>
      <nav class="suite" aria-label="Chapitres">${lien(av, 'avant')}${lien(ap, 'apres')}</nav></div>`;
    $$('.exo').forEach(li => {
      const k = +li.dataset.n, e = c.ex[k];
      e.r.forEach((f, q) => { if (f.t !== 'choix') $(`[id="${c.id}-${k}-${q}"]`).value = lu(c.id, k)?.r[q] ?? ''; });
      $('form', li).addEventListener('input', ev => { const q = +(ev.target.name || ev.target.id).split('-')[3]; rep(c.id, k).r[q] = ev.target.value; garde(); });
      $('form', li).addEventListener('submit', ev => { ev.preventDefault(); if (!c.ctl) verifier(c, k, li); });
      li.addEventListener('click', ev => { const a = ev.target.closest('button')?.dataset.a; if (a) agir(a, c, k, li); });
      peindre(c, k, li);
    });
    $('#fin').addEventListener('click', ev => { const a = ev.target.closest('button')?.dataset.a; if (a) finir(a, c); });
    bilan(c);
  }

  // Dessine boutons, verdict et correction d'une question selon son état.
  function peindre(c, k, li, msgs) {
    const e = c.ex[k], s = lu(c.id, k) || {}, corrige = c.ctl ? etat.ctl[c.id] : s.vu;
    const libre = e.r.some(f => f.t === 'libre'), auto = e.r.some(f => f.t !== 'libre');
    li.classList.toggle('ok', !!corrige && s.s === 'ok' || s.s === 'ok' && !c.ctl);
    li.classList.toggle('ko', s.s === 'ko' && (!c.ctl || !!corrige));
    $$('form input, form textarea', li).forEach(x => { x.type === 'radio' ? x.disabled = !!corrige : x.readOnly = !!corrige; });
    const b = (a, t, cl = 'second') => `<button type="${a === 'verifier' ? 'submit' : 'button'}" ${a === 'verifier' ? '' : `data-a="${a}"`} class="${cl}">${t}</button>`;
    const act = $('.actions', li), ret = $('.retour', li), cor = $('.correction', li);
    act.innerHTML = c.ctl || corrige ? '' : (auto ? b('verifier', 'Vérifier', 'bouton') + b('voir', 'Voir la correction') : b('voir', 'Voir la correction', 'bouton'));
    const lignes = (msgs || []).map((m, q) => m && m.etat !== 'libre' ? `<li class="${m.etat}">${e.r.length > 1 ? `${e.r[q].l || 'Réponse'} : ` : ''}${m.msg || { ok: 'juste', ko: 'à corriger', vide: 'réponse manquante' }[m.etat]}</li>` : '').join('');
    ret.innerHTML = lignes && !(corrige && s.s === 'ok') ? `<ul>${lignes}</ul>` : '';
    cor.hidden = !corrige;
    if (!corrige) { cor.innerHTML = ''; return; }
    const attente = !s.s;
    cor.innerHTML = `<p class="verdict">${attente ? 'Réponse à comparer' : s.s === 'ok' ? 'Réponse juste' : 'À revoir'}</p><p>${e.c}</p><div class="actions">${
      attente ? b('juste', 'La réponse est juste') + b('revoir', 'À revoir')
        : (s.s === 'ko' ? b('juste', 'Compter comme juste') : libre ? b('revoir', 'Marquer à revoir') : '') + (c.ctl ? '' : b('refaire', 'Refaire la question'))}</div>`;
  }

  const tester = (e, s) => e.r.map((f, q) => (f.t === 'libre' ? { etat: 'libre' } : verifie(f, s.r[q])));

  function verifier(c, k, li) {
    const e = c.ex[k], s = rep(c.id, k), res = tester(e, s), auto = res.filter(r => r.etat !== 'libre');
    if (auto.every(r => r.etat === 'ok')) {
      s.vu = 1; s.s = auto.length === e.r.length ? 'ok' : undefined;
    } else if (auto.some(r => r.etat === 'ko')) s.s = 'ko';
    garde(); peindre(c, k, li, res); bilan(c);
    if (s.vu) $('.correction', li).scrollIntoView({ block: 'nearest' });
  }

  function agir(a, c, k, li) {
    const s = rep(c.id, k), e = c.ex[k];
    let res;
    if (a === 'voir') {
      s.vu = 1; res = tester(e, s);
      const auto = res.filter(r => r.etat !== 'libre');
      s.s = auto.length && !auto.every(r => r.etat === 'ok') ? 'ko' : auto.length === e.r.length ? 'ok' : undefined;
      if (auto.every(r => r.etat === 'vide')) res = null;
    }
    if (a === 'juste') s.s = 'ok';
    if (a === 'revoir') s.s = 'ko';
    if (a === 'refaire') { etat.e[c.id][k] = { r: [] }; $('form', li).reset(); $$('form input[type=text], form textarea', li).forEach(x => { x.value = ''; }); $$('form input[type=radio]', li).forEach(x => { x.checked = false; }); }
    garde(); peindre(c, k, li, res); bilan(c);
    if (a === 'refaire') $('input, textarea', li).focus(); else $('.correction button', li)?.focus({ preventScroll: true });
  }

  function finir(a, c) {
    if (a === 'corriger') {
      c.ex.forEach((e, k) => { const s = rep(c.id, k), res = tester(e, s), auto = res.filter(r => r.etat !== 'libre');
        const vide = !s.r.some(x => String(x ?? '').trim());
        s.s = vide || auto.some(r => r.etat !== 'ok') ? 'ko' : auto.length === e.r.length ? 'ok' : undefined; });
      etat.ctl[c.id] = 1;
    } else { delete etat.e[c.id]; delete etat.ctl[c.id]; }
    garde(); chapitre(CHAP.get(c.id));
    if (a === 'corriger') $$('.exo').forEach(li => { const k = +li.dataset.n; if (lu(c.id, k).s === 'ko' && lu(c.id, k).r.length) peindre(c, k, li, tester(c.ex[k], lu(c.id, k))); });
    (a === 'corriger' ? $('.tetex') : main).scrollIntoView();
  }

  function bilan(c) {
    const j = justes(c), f = faits(c), t = c.ex.length, fin = $('#fin'), fait = c.ctl && etat.ctl[c.id];
    $('#score').innerHTML = c.ctl ? (fait ? `Note : ${2 * j}/20${f < t ? `, ${pluriel(t - f, 'réponse')} à comparer` : ''}` : 'Correction à la fin') : `${j}/${t} justes`;
    const b = (a, x, cl) => `<button type="button" data-a="${a}" class="${cl}">${x}</button>`;
    fin.innerHTML = c.ctl ? (fait ? b('recommencer', 'Refaire l’évaluation', 'second') : b('corriger', 'Terminer et corriger', 'bouton'))
      : f === t ? `<p class="fini">${j / t >= 0.75 ? 'Le chapitre est acquis. On peut passer au suivant.' : 'On relit le cours, puis on refait les questions à revoir.'}</p>` + b('recommencer', 'Recommencer le chapitre', 'second') : '';
  }

  function route(premier) {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h === 'contenu') return;
    const n = NIV.find(x => x.id === h), c = CHAP.get(h);
    c ? chapitre(c) : n ? niveau(n) : accueil();
    document.title = c ? `${$('h1').textContent} (${c.n.n})` : n ? `Niveau ${n.n}` : '6toDoctor';
    if (premier !== true) { scrollTo(0, 0); main.focus({ preventScroll: true }); }
  }
  addEventListener('hashchange', route);
  route(true);
}
