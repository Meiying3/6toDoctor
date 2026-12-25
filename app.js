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

  function accueil() {
    const d = etat.dernier && CHAP.get(etat.dernier);
    const premier = CHAP.get(suite[0]);
    const cible = d || premier;
    fil.innerHTML = '<a href="#accueil" aria-current="page">Formation collège</a>';
    main.innerHTML = `<section class="page-garde"><div class="large">
      <h1>De la ${NIV[0].n} à la ${NIV.at(-1).n}</h1>
      <p class="intro">Maths et physique-chimie. Lire le cours, répondre aux questions, puis comparer avec la correction.</p>
      <p><a class="bouton" href="#${cible.c.id}">${d ? 'Reprendre' : 'Commencer'} : ${cible.n.n}, ${cible.c.t}</a></p>
      <ul class="cahiers">${NIV.map(n => { const t = somme(chaps(n), c => c.ex.length), j = somme(chaps(n), justes);
        return `<li><a class="cahier n${n.id}" href="#${n.id}"><span class="etiquette"><b>${n.n}</b><span>Maths<br>Physique-chimie</span></span>
        <span class="bas">${jauge(j, t)}${pluriel(j, 'réponse')} ${j > 1 ? 'justes' : 'juste'} sur ${t}</span></a></li>`; }).join('')}</ul></div></section>
      <section class="large mode"><h2>Méthode pour chaque chapitre</h2><ol>
      <li><b>Cours.</b> Lire la leçon et refaire l’exemple sans regarder.</li>
      <li><b>Question et réponse.</b> Écrire la réponse, puis vérifier. Un nouvel essai est possible avant de voir la correction.</li>
      <li><b>Correction.</b> Lire la démarche, même quand la réponse est juste. Reprendre plus tard les questions à revoir.</li>
      <li><b>Contrôle.</b> Chaque matière se termine par un contrôle noté sur 20, corrigé en une seule fois.</li></ol>
      <p class="note">Les réponses sont enregistrées dans ce navigateur, sur cet appareil uniquement.</p></section>`;
  }

  function niveau(n) {
    fil.innerHTML = `<a href="#accueil">Formation collège</a><a href="#${n.id}" aria-current="page">${n.n}</a>`;
    main.innerHTML = `<section class="tete n${n.id}"><div class="large"><h1>Niveau ${n.n}</h1></div></section>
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
    fil.innerHTML = `<a href="#accueil">Formation collège</a><a href="#${n.id}">${n.n}</a><span aria-current="page">${m.n}</span>`;
    const p = suite.indexOf(c.id), av = suite[p - 1], ap = suite[p + 1];
    const lien = (k, s) => { const x = k && CHAP.get(k); return x ? `<a class="${s}" href="#${k}"><small>${s === 'avant' ? 'Précédent' : 'Suivant'}${x.n !== n ? `, ${x.n.n}` : ''}</small>${x.c.t}</a>` : '<span></span>'; };
    main.innerHTML = `<section class="tete n${n.id}"><div class="large"><p>${n.n}, ${m.n}</p><h1>${c.t}</h1></div></section>
      <div class="large chap">
      ${c.ctl ? '' : `<article class="cours"><h2>Cours</h2>${c.cours}</article>`}
      <section class="exos"><div class="tetex"><h2>${c.ctl ? 'Questions' : 'Questions et réponses'}</h2><p id="score" class="score" role="status"></p></div>
      ${c.pre}
      <details class="aide"><summary>Comment écrire les symboles</summary><p>Fraction : 3/4. Puissance : x^2 ou 10^-3. Multiplication : *. Notation scientifique : 6,2 × 10^5 ou 6,2*10^5. Virgule ou point pour les décimaux. L’unité affichée à côté de la case n’est pas à recopier.</p></details>
      <ol class="liste">${c.ex.map((e, k) => `<li class="exo" data-n="${k}"><div class="num" aria-hidden="true">${k + 1}</div><div class="corps"><div class="question">${e.q}</div>
        ${e.d ? '<p class="note">Figure à tracer sur papier, puis à comparer avec la correction.</p>' : ''}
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
      attente ? b('juste', 'Ma réponse est juste') + b('revoir', 'À revoir')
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
    fin.innerHTML = c.ctl ? (fait ? b('recommencer', 'Refaire le contrôle', 'second') : b('corriger', 'Terminer et corriger', 'bouton'))
      : f === t ? `<p class="fini">${j / t >= 0.75 ? 'Chapitre acquis. Passer au suivant.' : 'Relire le cours, puis refaire les questions à revoir.'}</p>` + b('recommencer', 'Recommencer le chapitre', 'second') : '';
  }

  function route(premier) {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h === 'contenu') return;
    const n = NIV.find(x => x.id === h), c = CHAP.get(h);
    c ? chapitre(c) : n ? niveau(n) : accueil();
    document.title = c ? `${$('h1').textContent} (${c.n.n})` : n ? `Niveau ${n.n}` : 'Formation collège';
    if (premier !== true) { scrollTo(0, 0); main.focus({ preventScroll: true }); }
  }
  addEventListener('hashchange', route);
  route(true);
}
