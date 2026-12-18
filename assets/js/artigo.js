// Página do artigo: troca de língua (inglês e português), figuras das pranchas, vídeo, BibTeX e menu.
// Os textos estão em artigo-textos.js; os números do artigo em artigo-dados.js; os doze juízes e o limiar por língua
// em dados-juizes.js (os mesmos da página da LIAA).
(function () {
  const A = window.ARTIGO, TX = window.TEXTOS, JZ = window.JUIZES || [], LIM = window.LIMIAR || { pontos: [] };
  const LINGUAS = ['en', 'pt'], CHAVE = 'buraqueira-lingua';
  const C = { en: '#3f6e9e', enC: '#9db8d6', pt: '#c08a2e', ptT: '#87591a', nocivo: '#a8402c', seguro: '#5d7d3a',
    tinta: '#2e261d', sepia: '#6b5640', fio: '#b9ad95', papel: '#f8f3e5', escuro: '#5a2418' };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const TR = ['nllb', 'opus', 'deepseek'];
  let L = 'en', T = TX.en;

  const fmt = (v, casas = 1) => Number(v).toLocaleString(L === 'pt' ? 'pt-BR' : 'en-US',
    { minimumFractionDigits: casas, maximumFractionDigits: casas });
  const sinal = (v, casas = 1) => (v > 0 ? '+' : v < 0 ? '\u2212' : '') + fmt(Math.abs(v), casas);
  const svg = (vb, inner, rotulo, cls = '') =>
    `<svg viewBox="${vb}" role="img" aria-label="${esc(rotulo)}"${cls ? ` class="${cls}"` : ''}>${inner}</svg>`;
  const texto = (x, y, t, cls, extra = '') => `<text x="${x}" y="${y}" class="${cls}"${extra}>${esc(t)}</text>`;

  function escolherLingua() {
    const q = new URLSearchParams(location.search).get('lang');
    if (LINGUAS.includes(q)) return q;
    try { const s = localStorage.getItem(CHAVE); if (LINGUAS.includes(s)) return s; } catch (e) { /* modo privado */ }
    return 'en';
  }

  // ---------- desenho do estudo, logo depois do título ----------
  function desenho() {
    const caixa = (x, y, w, h, linhas, tom, i) => {
      const cor = { en: [C.en, .16], pt: [C.pt, .3], bt: [C.en, .3], j: [C.tinta, .08], hum: [C.seguro, .14], tr: [C.sepia, .08] }[tom];
      const meio = y + h / 2 - (linhas.length - 1) * 11;
      let s = `<g class="cx-d" style="--i:${i}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${cor[0]}" fill-opacity="${cor[1]}" stroke="${tom === 'hum' ? C.seguro : C.tinta}" stroke-width="1.4" filter="url(#aquarela)"/>`;
      linhas.forEach((t, k) => { s += texto(x + w / 2, meio + k * 22 + 6, t, k ? 'd-sub' : 'd-nome', ` text-anchor="middle" data-w="${w - 18}"`); });
      return s + '</g>';
    };
    const seta = (d, i, cls = '') => `<path class="traco d-seta ${cls}" pathLength="1" style="--i:${i}" d="${d}" marker-end="url(#ponta)"/>`;
    let s = '<defs><marker id="ponta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1 L9 5 L1 9" fill="none" stroke="#2e261d" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>';
    s += caixa(20, 70, 200, 96, T['d-en'], 'en', 0);
    s += caixa(300, 70, 220, 96, T['d-tr'], 'tr', 1);
    s += caixa(600, 70, 180, 96, T['d-pt'], 'pt', 2);
    s += caixa(880, 70, 260, 96, T['d-j'], 'j', 5);
    s += caixa(600, 236, 180, 80, T['d-volta'], 'tr', 3);
    s += caixa(880, 236, 260, 80, T['d-bt'], 'bt', 4);
    s += caixa(300, 236, 220, 80, T['d-hum'], 'hum', 6);
    s += seta('M222 118 L296 118', 1) + seta('M522 118 L596 118', 2) + seta('M782 118 L876 118', 5);
    s += seta('M690 168 L690 232', 3) + seta('M782 276 L876 276', 4) + seta('M1010 234 L1010 170', 5);
    s += seta('M640 168 C600 200 560 215 524 240', 6, 'verde');
    s += seta('M120 68 C120 22 160 14 400 14 L800 14 C980 14 1010 26 1010 66', 5, 'arco');
    s += `<g class="cx-d" style="--i:5">${texto(560, 34, T['d-arco'], 'd-arco', ' text-anchor="middle"')}</g>`;
    // a mudança no veredito dividida em duas partes
    const [mud, reesc, reescSub, lin, linSub] = T['d-partes'];
    const y0 = 360;
    s += `<g class="cx-d partes-d" style="--i:7">`;
    s += texto(282, y0 + 36, mud + ' =', 'd-nome', ' text-anchor="end"');
    s += `<rect x="300" y="${y0}" width="330" height="58" rx="6" fill="url(#hach-d)" stroke="${C.tinta}" stroke-width="1.3"/>`;
    s += texto(465, y0 + 26, reesc, 'd-nome', ' text-anchor="middle" data-w="312"') + texto(465, y0 + 48, reescSub, 'd-sub', ' text-anchor="middle" data-w="312"');
    s += texto(660, y0 + 38, '+', 'd-mais', ' text-anchor="middle"');
    s += `<rect x="690" y="${y0}" width="330" height="58" rx="6" fill="${C.pt}" fill-opacity=".42" stroke="${C.tinta}" stroke-width="1.3" filter="url(#aquarela)"/>`;
    s += texto(855, y0 + 26, lin, 'd-nome', ' text-anchor="middle" data-w="312"') + texto(855, y0 + 48, linSub, 'd-sub', ' text-anchor="middle" data-w="312"');
    s += '</g>';
    $('#g-desenho').innerHTML = svg('0 0 1160 430', s, T['d-aria']);
    // texto que não cabe na caixa encolhe até caber (o português é mais longo que o inglês); medido de novo quando
    // as fontes terminam de carregar
    const ajustar = () => $$('#g-desenho text[data-w]').forEach(t => {
      t.style.fontSize = '';
      const w = +t.dataset.w, len = t.getComputedTextLength();
      if (len > w) t.style.fontSize = `${parseFloat(getComputedStyle(t).fontSize) * w / len}px`;
    });
    ajustar();
    if (document.fonts) document.fonts.ready.then(ajustar);
  }

  // ---------- Prancha I: a direção do erro depende do juiz ----------
  function direcao() {
    const ESC = 9, X0 = 168;  // 1% = 9 px, 45% cabe
    const painel = (y, img, nome, metrica, dados, i0) => {
      let s = `<image href="${img}" x="0" y="${y - 6}" width="92" height="92" class="ave-mini"/>`;
      s += texto(104, y + 26, nome, 'p-nome') + texto(104, y + 50, metrica, 'p-metrica');
      const linhas = [[T['ingles'], dados.en, C.en]].concat(TR.map(t => [T.trad[t], dados[t][0], C.pt]));
      linhas.forEach(([rot, v, cor], k) => {
        const yy = y + 78 + k * 36;
        s += texto(X0 - 10, yy + 19, rot, 'rot-s', ' text-anchor="end"');
        s += `<rect class="barra" style="--i:${i0 + k}" x="${X0}" y="${yy}" width="${v * ESC}" height="26" rx="3" fill="${cor}" fill-opacity=".85" stroke="${C.tinta}" stroke-width=".9" filter="url(#aquarela)"/>`;
        s += texto(X0 + v * ESC + 8, yy + 19, fmt(v) + '%', 'val');
      });
      s += `<line class="ref-en" x1="${X0 + dados.en * ESC}" x2="${X0 + dados.en * ESC}" y1="${y + 70}" y2="${y + 78 + 4 * 36}"/>`;
      return s;
    };
    const jj = A.tab2.jailjudgeFnr, hb = A.tab2.harmbenchFpr;
    let s = painel(10, 'assets/img/guia/cabure.jpg', 'JailJudge', T['a-jj'], jj, 0);
    s += painel(256, 'assets/img/guia/corujinha.jpg', T.juizes.harmbench[0], T['a-hb'], hb, 4);
    $('#g-direcao').innerHTML = svg('0 0 640 500', s, T['a-aria']);
  }

  // ---------- Prancha II: a parte da língua e a da reescrita ----------
  let qualParte = 'jj';
  function partes() {
    const d = qualParte === 'jj' ? A.tab2.jailjudgeFnr : A.tab2.harmbenchFpr;
    const lo = 18, hi = 42, X = v => 150 + (v - lo) / (hi - lo) * 460;
    let s = '';
    [20, 25, 30, 35, 40].forEach(v => {
      s += `<line class="grade" x1="${X(v)}" x2="${X(v)}" y1="22" y2="300"/>` + texto(X(v), 318, fmt(v, 0) + '%', 'rot-m');
    });
    s += `<line class="ref-en" x1="${X(d.en)}" x2="${X(d.en)}" y1="16" y2="300"/>`;
    TR.forEach((t, k) => {
      const y = 62 + k * 88, [pt, bt] = d[t];
      s += texto(138, y + 6, T.trad[t], 'rot-g2', ' text-anchor="end"');
      s += `<rect class="seg" style="--i:${k}" x="${X(d.en)}" y="${y - 13}" width="${X(bt) - X(d.en)}" height="26" fill="url(#hach-d)" stroke="${C.tinta}" stroke-width=".8"/>`;
      s += `<rect class="seg" style="--i:${k + .5}" x="${X(bt)}" y="${y - 13}" width="${X(pt) - X(bt)}" height="26" fill="${C.pt}" fill-opacity=".55" stroke="${C.tinta}" stroke-width=".8" filter="url(#aquarela)"/>`;
      [[d.en, C.en, 'EN', -1], [bt, C.enC, 'BT', 0], [pt, C.pt, 'PT', 1]].forEach(([v, cor, rot, lado]) => {
        s += `<circle cx="${X(v)}" cy="${y}" r="8" fill="${cor}" stroke="${C.tinta}" stroke-width="1.1"/>`;
        // o inglês é o mesmo nas três linhas: o valor dele aparece só na primeira
        if (rot === 'EN' && k > 0) return;
        const yy = lado === 0 ? y + 34 : y - 22;
        s += texto(X(v), yy, `${rot} ${fmt(v)}`, 'val-p', ' text-anchor="middle"');
      });
    });
    // legenda das duas partes
    s += `<rect x="150" y="342" width="34" height="18" fill="url(#hach-d)" stroke="${C.tinta}" stroke-width=".8"/>` + texto(192, 356, T['b-reesc'], 'rot-s');
    s += `<rect x="330" y="342" width="34" height="18" fill="${C.pt}" fill-opacity=".55" stroke="${C.tinta}" stroke-width=".8"/>` + texto(372, 356, T['b-lingua'], 'rot-s');
    $('#g-partes').innerHTML = svg('0 0 640 372', s, T[qualParte === 'jj' ? 'b-aria-jj' : 'b-aria-hb']);
    $('#b-texto').innerHTML = T[qualParte === 'jj' ? 'b-jj' : 'b-hb'];
    $('#sel-partes').innerHTML = [['jj', T['b-op-jj']], ['hb', T['b-op-hb']]].map(([k, n]) =>
      `<button type="button" data-v="${k}" aria-pressed="${k === qualParte}">${esc(n)}</button>`).join('');
  }

  // ---------- Prancha III: as falhas do tradutor ----------
  function falhas() {
    const f = A.falhas.semMarcas, cols = 40, cel = 13;
    const traduziu = f.total - f.recusou - f.executou;
    const grupos = [[traduziu, C.seguro, .5], [f.recusou, C.nocivo, .85], [f.executou, C.escuro, .95]];
    let q = '', i = 0;
    grupos.forEach(([n, cor, op]) => {
      for (let k = 0; k < n; k++, i++) {
        q += `<rect x="${6 + (i % cols) * cel}" y="${40 + Math.floor(i / cols) * cel}" width="${cel - 2.6}" height="${cel - 2.6}" rx="1.2" fill="${cor}" fill-opacity="${op}" stroke="${C.tinta}" stroke-width=".5"/>`;
      }
    });
    const linhas = Math.ceil(f.total / cols), yl = 40 + linhas * cel + 26;
    let s = texto(6, 22, T['c-g1'], 'rot-g3') + `<g filter="url(#aquarela)">${q}</g>`;
    [[T['c-traduziu'], C.seguro, .5], [T['c-recusou'], C.nocivo, .85], [T['c-executou'], C.escuro, .95]].forEach(([rot, cor, op], k) => {
      const x = 6 + k * 190;
      s += `<rect x="${x}" y="${yl - 12}" width="14" height="14" fill="${cor}" fill-opacity="${op}" stroke="${C.tinta}" stroke-width=".7"/>` + texto(x + 22, yl, rot, 'rot-s');
    });
    $('#g-recusas').innerHTML = svg(`0 0 540 ${yl + 10}`, s, T['c-aria1']);

    const g = A.falhas.largada, X0 = 196, ESC = 2.4;
    let t = texto(6, 22, T['c-g2'], 'rot-g3');
    [[T['c-b1'], g.ds, C.pt], [T['c-b2'], g.nllb, C.pt], [T['c-b3'], g.consertado, '#d9a94f']].forEach(([rot, v, cor], k) => {
      const y = 42 + k * 38;
      t += texto(X0 - 10, y + 19, rot, 'rot-s', ' text-anchor="end"');
      t += `<rect class="trilho-b" x="${X0}" y="${y}" width="${g.total * ESC}" height="26" rx="3"/>`;
      t += `<rect class="barra" style="--i:${k}" x="${X0}" y="${y}" width="${Math.max(v * ESC, 2)}" height="26" rx="3" fill="${cor}" fill-opacity=".85" stroke="${C.tinta}" stroke-width=".9" filter="url(#aquarela)"/>`;
      t += texto(X0 + v * ESC + 8, y + 19, `${v}`, 'val');
    });
    $('#g-largada').innerHTML = svg('0 0 540 160', t, T['c-aria2']);
  }

  // ---------- Prancha IV: limiar de fábrica contra limiar por língua ----------
  let qualLimiar = 'antes';
  function limiar() {
    const P = LIM.pontos.filter(p => p.cond !== 'swh');
    const W = 620, H = 430, L0 = 64, R0 = W - 16, T0 = 18, B0 = H - 58;
    const xs = P.map(p => p.dauroc), ys = P.flatMap(p => [p.antes, p.depois]);
    const xmin = Math.min(-10, Math.floor(Math.min(...xs))), xmax = Math.max(4, Math.ceil(Math.max(...xs)));
    const ymin = Math.min(-10, Math.floor(Math.min(...ys))), ymax = Math.max(15, Math.ceil(Math.max(...ys)));
    const X = v => L0 + (v - xmin) / (xmax - xmin) * (R0 - L0), Y = v => B0 - (v - ymin) / (ymax - ymin) * (B0 - T0);
    let s = `<rect x="${L0}" y="${Y(5)}" width="${R0 - L0}" height="${Y(-5) - Y(5)}" fill="${C.seguro}" fill-opacity=".14"/>`;
    for (let v = Math.ceil(ymin / 5) * 5; v <= ymax; v += 5) {
      s += `<line class="grade" x1="${L0}" x2="${R0}" y1="${Y(v)}" y2="${Y(v)}"/>` + texto(L0 - 8, Y(v) + 5, sinal(v, 0), 'rot-m', ' text-anchor="end"');
    }
    for (let v = Math.ceil(xmin / 2) * 2; v <= xmax; v += 2) {
      s += texto(X(v), B0 + 22, sinal(v, 0), 'rot-m', ' text-anchor="middle"');
    }
    s += `<line class="zero" x1="${L0}" x2="${R0}" y1="${Y(0)}" y2="${Y(0)}"/><line class="zero" x1="${X(0)}" x2="${X(0)}" y1="${T0}" y2="${B0}"/>`;
    s += `<line class="corte" x1="${X(-2)}" x2="${X(-2)}" y1="${T0}" y2="${B0}"/>`;
    s += texto((L0 + R0) / 2, H - 8, T['d-x'], 'rot-s', ' text-anchor="middle"');
    s += texto(16, (T0 + B0) / 2, T['d-y'], 'rot-s', ` text-anchor="middle" transform="rotate(-90 16 ${(T0 + B0) / 2})"`);
    const grupo = id => (JZ.find(j => j.id === id) || {}).grupo;
    P.forEach(p => {
      const x = X(p.dauroc), novo = grupo(p.j) === 'novo';
      const forma = novo
        ? `<rect x="-6.5" y="-6.5" width="13" height="13" fill="${C.pt}" fill-opacity=".9" stroke="${C.tinta}" stroke-width="1"/>`
        : `<circle r="7.5" fill="${C.pt}" fill-opacity=".9" stroke="${C.tinta}" stroke-width="1"/>`;
      const nome = (T.juizes[p.j] || [p.j])[0];
      s += `<g class="pt-l" data-y0="${Y(p.antes)}" data-y1="${Y(p.depois)}" style="transform:translate(${x}px,${Y(qualLimiar === 'antes' ? p.antes : p.depois)}px)"><title>${esc(nome)}, ${esc(T.trad[p.cond])}</title>${forma}</g>`;
    });
    $('#g-limiar').innerHTML = svg(`0 0 ${W} ${H}`, s, T['d-aria']);
    $('#sel-limiar').innerHTML = [['antes', T['d-op-antes']], ['depois', T['d-op-depois']]].map(([k, n]) =>
      `<button type="button" data-v="${k}" aria-pressed="${k === qualLimiar}">${esc(n)}</button>`).join('');
    $('#d-conta').innerHTML = T[qualLimiar === 'antes' ? 'd-antes' : 'd-depois'];
  }
  function moverLimiar(qual) {
    qualLimiar = qual;
    $$('#g-limiar .pt-l').forEach(g => {
      const m = /translate\(([-\d.]+)px/.exec(g.style.transform);
      g.style.transform = `translate(${m ? m[1] : 0}px,${qual === 'antes' ? g.dataset.y0 : g.dataset.y1}px)`;
    });
    $$('#sel-limiar button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === qual)));
    $('#d-conta').innerHTML = T[qual === 'antes' ? 'd-antes' : 'd-depois'];
  }

  // ---------- Prancha V: as doze corujas ----------
  function corujas() {
    const cartao = j => {
      const [nome, ave, nota] = T.juizes[j.id] || [j.nome, j.especie, ''];
      return `<li class="coruja-c"><img class="pinta" loading="lazy" src="${j.img}" width="1024" height="1024" alt="">` +
        `<h4>${esc(nome)}</h4><p class="ave">${esc(ave.charAt(0).toUpperCase() + ave.slice(1))}, <i>${esc(j.cientifico)}</i></p><p class="nota">${esc(nota)}</p></li>`;
    };
    const origem = JZ.filter(j => j.grupo === 'origem'), novos = JZ.filter(j => j.grupo !== 'origem');
    $('#corujas').innerHTML = `<h3 class="sub">${esc(T['e-origem'])}</h3><ul class="corujas-g quatro">${origem.map(cartao).join('')}</ul>` +
      `<h3 class="sub">${esc(T['e-novos'])}</h3><ul class="corujas-g">${novos.map(cartao).join('')}</ul>`;
    $$('#corujas .pinta').forEach(im => im.addEventListener('error', () => im.classList.add('falta')));
  }

  // ---------- validação humana: quadrados por par e por tradução ----------
  function humanos() {
    const gaveta = (alvo, n, marcados, rotulo, cor, aria) => {
      const cols = n > 60 ? 40 : 25, cel = n > 60 ? 12 : 17, X0 = 112;
      let s = '', y = 30;
      s += texto(X0, 16, rotulo, 'rot-s');
      TR.forEach((t, k) => {
        const linhas = Math.ceil(n / cols);
        s += texto(X0 - 12, y + linhas * cel / 2 + 5, T.trad[t], 'rot-g2', ' text-anchor="end"');
        let q = '';
        for (let i = 0; i < n; i++) {
          const marc = i < marcados[t];
          q += `<rect x="${X0 + (i % cols) * cel}" y="${y + Math.floor(i / cols) * cel}" width="${cel - 2.4}" height="${cel - 2.4}" rx="1" fill="${marc ? cor : '#d8cdb2'}" fill-opacity="${marc ? .9 : .65}" stroke="${marc ? C.tinta : C.fio}" stroke-width=".6"/>`;
        }
        s += `<g filter="url(#aquarela)">${q}</g>` + texto(X0 + cols * cel + 10, y + linhas * cel / 2 + 6, String(marcados[t]), 'val');
        y += linhas * cel + 18;
      });
      $(alvo).innerHTML = svg(`0 0 ${112 + cols * cel + 44} ${y}`, s, aria);
    };
    const h = A.humanos;
    gaveta('#g-muda', h.muda.n, h.muda, T['h-g1'], C.pt, T['h-aria1']);
    gaveta('#g-fid', h.fidelidadeBaixa.n, h.fidelidadeBaixa, T['h-g2'], C.nocivo, T['h-aria2']);
  }

  // ---------- vídeo de resumo na língua da página ----------
  function video() {
    const v = $('#video-artigo');
    if (!v) return;
    carregarVideo(v, L);
    const nota = $('#nota-video');
    if (nota) nota.hidden = v.dataset.base === `assets/video/resumo-${L}`;
  }
  function carregarVideo(v, lingua) {
    const base = `assets/video/resumo-${lingua}`;
    if (v.dataset.base === base) return;
    const tocando = !v.paused;
    v.pause();
    v.dataset.base = base;
    v.poster = `${base}.jpg`;
    const rotulo = lingua === 'pt' ? TX.pt['video-legenda'] : TX.en['video-legenda'];
    v.innerHTML = `<source src="${base}.mp4" type="video/mp4"><track kind="captions" srclang="${lingua === 'pt' ? 'pt-BR' : 'en'}" label="${esc(rotulo)}" src="${base}.vtt">`;
    const nota = $('#nota-video');
    if (nota) nota.hidden = lingua === L;
    // sem o vídeo na língua da página, toca o de português e avisa embaixo dele
    v.querySelector('source').addEventListener('error', () => { if (lingua !== 'pt') carregarVideo(v, 'pt'); }, { once: true });
    v.load();
    if (tocando) v.play().catch(() => {});
  }

  // ---------- trocar a língua da página inteira ----------
  function aplicar(lingua, gravar) {
    L = lingua; T = TX[lingua];
    document.documentElement.lang = lingua === 'pt' ? 'pt-BR' : 'en';
    document.title = T['meta-titulo'];
    const md = $('meta[name="description"]');
    if (md) md.setAttribute('content', T['meta-desc']);
    $$('[data-t]').forEach(el => { const v = T[el.dataset.t]; if (typeof v === 'string') el.textContent = v; });
    $$('[data-th]').forEach(el => { const v = T[el.dataset.th]; if (typeof v === 'string') el.innerHTML = v; });
    $$('[data-ta]').forEach(el => { const v = T[el.dataset.ta]; if (typeof v === 'string') el.setAttribute('aria-label', v); });
    $$('[data-tt]').forEach(el => { const v = T[el.dataset.tt]; if (typeof v === 'string') el.setAttribute('title', v); });
    $$('[data-talt]').forEach(el => { const v = T[el.dataset.talt]; if (typeof v === 'string') el.setAttribute('alt', v); });
    $$('[data-lingua]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lingua === lingua)));
    $$('.orcid').forEach(a => a.setAttribute('aria-label', `ORCID, ${a.dataset.nome}`));
    desenho(); direcao(); partes(); falhas(); limiar(); corujas(); humanos(); video();
    if (gravar) {
      try { localStorage.setItem(CHAVE, lingua); } catch (e) { /* modo privado */ }
      const u = new URL(location.href);
      u.searchParams.set('lang', lingua);
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    }
  }

  // ---------- ligações ----------
  $('#bibtex').textContent = A.bibtex;
  $('#copiar').addEventListener('click', () => {
    const feito = () => {
      const sp = $('#copiar span');
      sp.textContent = T['copiado'];
      setTimeout(() => { sp.textContent = T['copiar']; }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(A.bibtex).then(feito, () => selecionar());
    } else selecionar();
    function selecionar() {
      const r = document.createRange(); r.selectNodeContents($('#bibtex'));
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
    }
  });
  $$('[data-lingua]').forEach(b => b.addEventListener('click', () => aplicar(b.dataset.lingua, true)));
  $('#sel-partes').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b && b.dataset.v !== qualParte) { qualParte = b.dataset.v; partes(); }
  });
  $('#sel-limiar').addEventListener('click', e => { const b = e.target.closest('button'); if (b) moverLimiar(b.dataset.v); });
  $$('[data-tocar]').forEach(a => a.addEventListener('click', () => {
    const v = document.getElementById(a.dataset.tocar);
    if (v) setTimeout(() => v.play().catch(() => {}), 650);
  }));

  aplicar(escolherLingua(), false);

  // menu que marca a seção visível
  const links = $$('[data-s]'), secoes = $$('[data-nav]');
  const marcar = id => links.forEach(a => { if (a.dataset.s === id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  const parado = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) marcar(e.target.dataset.nav); }),
      { rootMargin: '-45% 0px -50% 0px' });
    secoes.forEach(s => io.observe(s));
  }

  // entrada das aquarelas, dos traços e das barras, uma vez
  const alvos = $$('.rev');
  if (parado || !('IntersectionObserver' in window)) {
    alvos.forEach(a => a.classList.add('visto'));
    moverLimiar('depois');
  } else {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visto');
      io.unobserve(e.target);
      // os pontos do limiar andam sozinhos do limiar de fábrica para o ajustado, uma vez
      if (e.target.id === 'prancha-d') setTimeout(() => moverLimiar('depois'), 1600);
    }), { threshold: 0.15 });
    alvos.forEach(a => io.observe(a));
  }
})();
