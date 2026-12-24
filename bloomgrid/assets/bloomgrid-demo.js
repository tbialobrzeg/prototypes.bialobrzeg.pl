/* Bloomgrid r12 — component.rule-demo: pokaz zasady wzorem samouczka Konewki (Tomasz 2026-12-23): mała plansza w kwiatach krainy, ręka sadzi,
   rabata zakwita, zasada działa, podpis mówi co się dzieje. Plansza to component.board z polami spoza małego kształtu jako void; ruchy zasad to BG.fx.
   Rzędy i kolumny skryptów liczone od 0 w małym kształcie; litery: p s l d b kwiaty, x brak pola, . puste. */
(function () {
  'use strict';
  var h = BG.h, R = window.BGRules, COL = { p: 'poppy', s: 'sun', l: 'leaf', d: 'drop', b: 'berry' };
  var HAND = '<svg viewBox="0 0 40 48" aria-hidden="true"><path d="M14 4c2.2 0 4 1.8 4 4v14l2-.3V18c0-2 1.6-3.4 3.5-3.4S27 16 27 18v4.5l1.2-.2c1.9-.3 3.8 1 3.8 3v1.2c1.9-.2 3.6 1.2 3.6 3.1V36c0 6-4.6 10-10.6 10h-4.4c-3.4 0-6.4-1.8-8-4.7L5 31.5c-1-1.8-.4-4 1.4-5 1.6-.9 3.6-.5 4.7.9l.9 1.2V8c0-2.2 1.8-4 4-4z" fill="#FFE3C8" stroke="#6B3E1E" stroke-width="2.2" stroke-linejoin="round"/></svg>';

  /* Skrypt pokazu: at — lewy górny róg małego kształtu na planszy 8×8, rows — plansza startowa, steps — kolejne kroki.
     say: podpis; plant: ręka kładzie sadzonkę (cells, color; slide: o ile rzędów zjeżdża); clear: zakwita rząd; swirl, fall, spread, ring: ruch zasady; rest: postój. */
  BG.RULE_DEMOS = {
    swirl: { crop: [1, 3], land: 'spring', at: [1, 1], wheel: true, rows: ['.....', '.p.s.', 'll.bd', 'd..p.', '.....'], steps: [
      { say: 'demo_swirl_1' }, { plant: [[2, 2]], color: 'p' }, { clear: 2 }, { say: 'demo_swirl_2' }, { swirl: [[1, 1], [1, 3], [3, 0], [3, 3]] }, { rest: 1200 }, { say: 'demo_swirl_3' }] },
    fall: { crop: [2, 4], land: 'spring', at: [1, 1], rows: ['.....', '.....', '.pd.s', 'b..l.', 'ss.pd'], steps: [
      { say: 'demo_fall_1' }, { plant: [[4, 2]], color: 'l' }, { clear: 4 }, { say: 'demo_fall_2' }, { fall: 1 }, { rest: 700 }, { say: 'demo_fall_3' }, { clear: 4 }] },
    spread: { crop: [1, 3], land: 'summer', at: [1, 1], rows: ['.....', 'sp.pd', '.....', 'lb.sd', '.....'], steps: [
      { say: 'demo_spread_1' }, { plant: [[3, 2]], color: 'l' }, { clear: 3 }, { say: 'demo_spread_2' }, { spread: { to: [1, 2], from: [[1, 1], [1, 3]], color: 'p' } }, { rest: 700 }, { say: 'demo_spread_3' }, { clear: 1 }] },
    ring: { crop: [1, 4], land: 'summer', at: [1, 1], rows: ['......', 'dsbs.p', '.pxx..', '..xx.l', '.d..b.', 'll.sdp'], steps: [
      { say: 'demo_ring_1' }, { plant: [[5, 2]], color: 'b' }, { clear: 5 }, { say: 'demo_ring_2' }, { ring: 1 }, { rest: 700 }, { say: 'demo_ring_3' }, { clear: 1 }] },
    harvest: { crop: [1, 3], land: 'autumn', at: [1, 1], rows: ['p.d.b', '.lps.', 'sd.bp', '.bdl.', 'l.s.p'], steps: [
      { say: 'demo_harvest_1' }, { plant: [[2, 2]], color: 's' }, { cross: [2, 2] }, { say: 'demo_harvest_2' }, { harvest: [2, 2] }, { rest: 900 }, { say: 'demo_harvest_3' }] },
    slide: { crop: [2, 4], land: 'winter', at: [1, 1], direction: 'down', rows: ['.....', 'dp.sb', '.....', '.....', 'l..bs'], steps: [
      { say: 'demo_slide_1' }, { plant: [[1, 2]], color: 'l' }, { clear: 1 }, { rest: 500 }, { say: 'demo_slide_2' }, { plant: [[1, 1], [1, 2]], color: 'p', slide: 3 }, { rest: 500 }, { say: 'demo_slide_3' }, { clear: 4 }] }
  };
  /* Pomysły do wyboru (Tomasz 2026-12-24 „pokaz przyklady na stronie zanim zdecyduje jak te obecne”): tylko strona pokazy.html, bez klatek statycznych. */
  BG.IDEA_DEMOS = {
    bees: { idea: true, land: 'autumn', at: [1, 1], rows: ['.p..b', 's....', 'pp.pl', '...p.', 'pl..d'], sprite: null, steps: [
      { say: 'demo_bees_1' }, { plant: [[2, 2]], color: 'p' }, { clear: 2 }, { say: 'demo_bees_2' }, { bees: [[0, 1], [3, 3], [4, 0]], from: [2, 2] }, { burst: [[0, 1], [3, 3], [4, 0]] }, { rest: 700 }, { say: 'demo_bees_3' }] },
    hedgehog: { idea: true, land: 'autumn', at: [1, 1], rows: ['.s..l', 'pdb.s', '...d.', 'bl.sd', '.p...'], sprite: { img: 'hedgehog', at: [1, -0.75], size: 1.15 }, steps: [
      { say: 'demo_hedgehog_1' }, { plant: [[3, 2]], color: 'p' }, { clear: 3 }, { say: 'demo_hedgehog_2' }, { walk: [[1, 0], [1, 1], [1, 2]] }, { rest: 300 }, { say: 'demo_hedgehog_3' }, { move: [2, -0.75], ms: 900 }, { rest: 500 }] },
    rake: { idea: true, land: 'autumn', at: [1, 1], rows: ['.....', '..p.b', 'sl.bd', '.d..s', '.....'], sprite: { img: 'rake', at: [2, 5.6], size: 2.4, hidden: true }, steps: [
      { say: 'demo_rake_1' }, { plant: [[2, 2]], color: 'l' }, { clear: 2 }, { say: 'demo_rake_2' }, { rake: [1, 3] }, { rest: 800 }, { say: 'demo_rake_3' }, { rest: 600 }] },
    sunray: { idea: true, land: 'winter', at: [1, 1], rows: ['l...p', 'd..b.', 'ps.ld', '.b..s', '.....'], beam: 1, sprite: { img: 'sun', at: [1, -0.95], size: 1.1 }, steps: [
      { say: 'demo_sunray_1' }, { plant: [[4, 2], [4, 3]], color: 's' }, { beam: 2 }, { rest: 500 }, { say: 'demo_sunray_2' }, { plant: [[2, 2]], color: 'p' }, { clear: 2 }, { say: 'demo_sunray_3' }, { burst: [[1, 0], [1, 3], [3, 1], [3, 4]] }, { rest: 700 }] },
    bullfinch: { idea: true, land: 'winter', at: [1, 1], rows: ['..l..', 'bd.s.', 'sp.bd', 'l.b.p', 'd....'], sprite: { img: 'bullfinch', at: [2, 1], size: 1.05, lift: 0.3 }, steps: [
      { say: 'demo_bullfinch_1' }, { rest: 500 }, { plant: [[2, 2]], color: 'l' }, { clear: 2, hop: true }, { say: 'demo_bullfinch_2' }, { burst: [[1, 0], [1, 1], [3, 0], [3, 2]] }, { rest: 500 }, { say: 'demo_bullfinch_3' }, { move: [1, 3], ms: 900 }, { rest: 500 }] },
    snowball: { idea: true, land: 'winter', at: [1, 1], rows: ['.s..l', 'p....', '..b..', '....d', 'bs.lp'], steps: [
      { say: 'demo_snowball_1' }, { plant: [[4, 2]], color: 'd' }, { clear: 4 }, { say: 'demo_snowball_2' }, { turn: 1 }, { rest: 900 }, { say: 'demo_snowball_3' }, { rest: 600 }] }
  };
  BG.IDEA_TEXTS = {
    novelty_bees_name: 'Pszczoły', demo_bees_1: 'Zamykasz linię, w której są cztery takie same kwiaty.', demo_bees_2: 'Pszczoły lecą do wszystkich takich samych kwiatów w ogrodzie.', demo_bees_3: 'One też zakwitają.',
    novelty_hedgehog_name: 'Jeż', demo_hedgehog_1: 'Jeż stoi przy jednym rzędzie. Ty zamykasz dowolną linię.', demo_hedgehog_2: 'Jeż zbiera trzy kwiaty ze swojego rzędu.', demo_hedgehog_3: 'Potem przechodzi do następnego rzędu.',
    novelty_rake_name: 'Grabie', demo_rake_1: 'Zamykasz rząd i rabata zakwita.', demo_rake_2: 'Grabie zsuwają kwiaty z rzędów obok do brzegu.', demo_rake_3: 'Znikają luki i robi się miejsce na duże sadzonki.',
    novelty_sunray_name: 'Promień słońca', demo_sunray_1: 'Słońce oświetla jeden rząd. Po każdym ruchu schodzi niżej.', demo_sunray_2: 'Zamknij rząd, na który właśnie świeci.', demo_sunray_3: 'Zakwitają też kwiaty w rzędach obok.',
    novelty_bullfinch_name: 'Gil', demo_bullfinch_1: 'Gil siedzi na jednym kwiecie.', demo_bullfinch_2: 'Gdy ten kwiat zakwitnie, zakwitają też wszystkie dookoła niego.', demo_bullfinch_3: 'Potem gil przelatuje na inny kwiat.',
    novelty_snowball_name: 'Śnieżna kula', demo_snowball_1: 'Zamykasz linię i rabata zakwita.', demo_snowball_2: 'Cały ogród obraca się o ćwierć obrotu.', demo_snowball_3: 'Kwiaty z rzędów trafiają do kolumn.'
  };
  var IDEA_ICON = { bees: 'idea-bee', hedgehog: 'idea-hedgehog', rake: 'idea-rake', sunray: 'idea-sun', bullfinch: 'idea-bullfinch', snowball: 'cell-ice' };

  /* crop — rzędy pokazane w klatkach „Przed” i „Po” (ograniczenie ruchu): tylko tam, gdzie działa zasada, więc kwiaty są duże. */
  /* Mała plansza: component.board przycięta do kształtu; idx(r, c) — indeks pola na planszy 8×8. */
  function miniBoard(d, S, cell, crop, name) {
    var top = crop ? crop[0] : 0, last = crop ? crop[1] : d.rows.length - 1, high = last - top + 1;
    var n = d.rows.length, gap = 3, geo = { cell: cell, gap: gap, pad: 6, boardW: 8 * cell + 9 * gap + 12 };
    var board = BG.board({ geo: geo, S: S, elementPrefix: 'element.game.rule-demo.' + (name ? name + '.' : ''), elementId: 'element.game.rule-demo.' + (name || 'board') });
    var idx = function (r, c) { return (r + d.at[0]) * 8 + c + d.at[1]; }, start = [], i;
    for (i = 0; i < 64; i++) start.push('void');
    d.rows.forEach(function (row, r) { row.split('').forEach(function (ch, c) { start[idx(r, c)] = ch === 'x' || r < top || r > last ? 'void' : COL[ch] || null; }); });
    BG.shapeLayer(board, start);
    var rules = [];
    if (d.direction) rules.push({ kind: 'slide', direction: d.direction });
    if (d.rows.some(function (r) { return r.indexOf('x') >= 0; })) rules.push({ kind: 'ring' });
    board.el.setAttribute('data-rules', rules.map(function (r) { return r.kind; }).join(' '));
    if (rules.some(function (r) { return r.kind === 'ring'; })) BG.ruleLayer(board, { rules: rules, board: ['........', '........', '........', '...xx...', '...xx...', '........', '........', '........'] });
    var pitch = cell + gap, m = 19, size = n * pitch - gap + 2 * m, tall = high * pitch - gap + 2 * m, first = board.cellBox(idx(top, 0));
    board.el.style.position = 'absolute'; board.el.style.left = m - first.x + 'px'; board.el.style.top = m - first.y + 'px'; board.el.style.margin = '0';
    var box = h('div', { 'class': 'bg-demo-board', style: { width: size + 'px', height: tall + 'px' } }, board.el);
    if (d.direction) for (i = 0; i < n; i++) box.append(h('span', { 'class': 'bg-current is-ice bg-demo-arrow', style: { left: m + i * pitch + cell / 2 + 'px', top: tall + 9 + 'px', '--a': '90deg', '--sz': '20px' } }));
    return { box: box, board: board, start: start, idx: idx, n: n, pitch: pitch, m: m, cell: cell };
  }

  BG.demoLabel = function (S, k) { return BG.fmt(S.demo_how, { r: S['novelty_' + k + '_name'] }); };
  /* Wiersz „Jak działa …” w panelu pauzy: po jednym przycisku na zasadę poziomu. */
  BG.demoLinks = function (S, rules, onRule) {
    return h('div', { 'class': 'bg-demo-links', 'data-element-id': 'element.game.pause.rules' }, rules.map(function (k) {
      return h('button', { type: 'button', 'class': 'bg-rule-watch is-link', 'data-element-id': 'element.game.pause.rule-' + k, 'data-interaction-id': 'interaction.game.rule-demo.open', 'data-action': 'tap', 'data-expected-effect': 'otwiera pokaz zasady (element.game.rule-demo); po zamknięciu wraca panel pauzy', onclick: function () { onRule(k); } },
        h('span', { 'class': 'bg-goalcard-newimg', 'aria-hidden': 'true', html: BG.NOVELTY_ART[k] }), h('span', {}, BG.demoLabel(S, k)), h('i', { 'class': 'bg-rule-play', 'aria-hidden': 'true' })); }));
  };

  /* o: { S, host, rule, cell, still, pose, pose — stała klatka początku pokazu (capture); land — kwiaty krainy poziomu (domyślnie kraina zasady); back — otwarty z karty albo pauzy; closeLabel (domyślnie „Graj”; „Dalej” przed następnym pokazem, „Wróć” z karty i z pauzy), onClose }. still — ograniczenie ruchu: dwie klatki „Przed” i „Po” z ostatnim podpisem zasady. */
  BG.ruleDemo = function (o) {
    var d = BG.RULE_DEMOS[o.rule] || BG.IDEA_DEMOS[o.rule], land = o.land || d.land, S = o.S, T = S, timers = [], M = BG.MOTION, st, busy = 0;
    var still = !d.idea && (o.still || BG.fx.reduced()), cell = o.cell || size();
    /* Pole planszy pokazu: najwyżej 46 px (6 rzędów 40), mniej w niskim oknie i przy dwóch klatkach, żeby karta mieściła się bez przewijania. */
    function size() {
      var n = d.rows.length, rows = still ? d.crop[1] - d.crop[0] + 1 : n, H = o.host.clientHeight || parseFloat(o.host.style.height), W = o.host.clientWidth || parseFloat(o.host.style.width) /* capture: ekran jeszcze poza dokumentem */, wide = !!o.host.closest('.bg-wide'), flat = W > H && !wide, max = (n > 5 ? 40 : 46) + (wide ? 8 : 0);
      var extra = 35 + 3 * rows + (d.wheel ? 44 : 0) + (d.direction ? 24 : 0) + (still && flat ? 26 : 0), high = flat ? H - 64 : H - (still ? (H < 600 ? 315 : wide ? 310 : 255) : 290);
      if (still && !flat) high = (high - (d.wheel ? 44 : 0) - 26) / 2 + (d.wheel ? 44 : 0); /* klatki jedna pod drugą */
      var fit = still && flat ? (420 - 40) / 2 - 35 - 3 * n : Math.min(W - 32, wide ? 460 : 380) - 44 - 35 - 3 * n - (still ? 116 : 0);
      return Math.max(18, Math.min(max, Math.floor((high - extra) / rows), Math.floor(fit / n)));
    }
    var caption = h('p', { 'class': 'bg-tut-caption', 'aria-live': 'polite', 'data-element-id': 'element.game.rule-demo.caption' });
    var stage = h('div', { 'class': 'bg-tut-stage bg-demo-stage', 'data-land': land });
    var mini = miniBoard(d, S, cell, still ? d.crop : null), board = mini.board, hand = h('div', { 'class': 'bg-tut-hand bg-demo-hand', html: HAND }), held = h('div', { 'class': 'bg-demo-held' });
    var wheel = d.wheel ? h('div', { 'class': 'bg-demo-wheel', 'aria-hidden': 'true' }, ['poppy', 'sun', 'leaf', 'drop', 'berry', 'poppy'].map(function (c, i) { return [i ? h('i', {}) : null, h('span', { 'class': 'bg-cell', 'data-variant': 'filled', 'data-color': c })]; })) : null;
    var again = BG.button({ elementId: 'element.game.rule-demo.replay', variant: 'secondary', label: S.tut_again, interactionId: 'interaction.game.rule-demo.replay', action: 'tap', expected: 'odtwarza pokaz od początku', onClick: function () { run(); } });
    var play = BG.button({ elementId: 'element.game.rule-demo.play', variant: 'primary', label: o.closeLabel || S.tut_play, interactionId: 'interaction.game.rule-demo.play', action: 'tap / Escape', expected: 'zamyka pokaz; gra trwa', onClick: function () { close(); } });
    var title = h('span', { 'class': 'bg-demo-title' }, h('span', { 'class': 'bg-demo-icon', 'data-land': land, 'aria-hidden': 'true', html: d.idea ? '<img src="assets/img/' + IDEA_ICON[o.rule] + '.webp" alt="" style="object-fit:contain">' : BG.NOVELTY_ART[o.rule] }), S['novelty_' + o.rule + '_name']);
    var overlay = BG.panel({ elementId: 'element.game.rule-demo', componentId: 'component.rule-demo', variant: o.rule, title: title, cls: 'bg-tut bg-demo', row: true, body: [caption, stage], actions: still ? [play] : [again, play] });
    var btns = overlay.querySelector('.bg-actions');
    if (o.back) btns.classList.add('is-back'); /* otwarty przez gracza: „Wróć” w pełni widoczne od początku */
    stage.append(h('div', { 'class': 'bg-demo-col' }, mini.box, wheel));

    /* Postać pomysłu (jeż, grabie, słońce, gil) i smuga słońca. */
    var sprite = d.sprite ? h('img', { 'class': 'bg-demo-sprite', src: 'assets/img/idea-' + d.sprite.img + '.webp', alt: '', style: { width: mini.cell * d.sprite.size + 'px' } }) : null;
    var beam = d.beam !== undefined ? h('div', { 'class': 'bg-demo-beam', style: { left: mini.m + 'px', width: mini.n * mini.pitch - 3 + 'px', height: mini.cell + 'px' } }) : null;
    function spriteTo(r, c, ms) { var z = pos(r, c), k = mini.cell * (d.sprite.size - 1) / 2; sprite.style.transition = 'transform ' + (ms || 0) + 'ms cubic-bezier(.45,0,.3,1),opacity .3s'; put(sprite, z.x - k, z.y - k - mini.cell * (d.sprite.lift || 0)); }
    function beamTo(r, ms) { beam.style.transition = 'transform ' + ms + 'ms ease-in-out'; put(beam, 0, pos(r, 0).y); }
    function flower(v, a, z, ms, cls) { var b = board.cellBox(a), q = board.cellBox(z), e = h('div', { 'class': 'bg-cell fx-tile ' + (cls || ''), 'data-variant': 'filled', 'data-color': v, style: { left: b.x + 'px', top: b.y + 'px', width: b.s + 'px', height: b.s + 'px', '--cell': b.s + 'px', transition: 'transform ' + ms + 'ms cubic-bezier(.45,0,.3,1)' } });
      board.fx.append(e); void e.offsetWidth; e.style.transform = 'translate(' + (q.x - b.x) + 'px,' + (q.y - b.y) + 'px)'; at(ms + 40, function () { e.remove(); }); }
    /* Wszystkie kwiaty przechodzą naraz na nowe pola: to(i) → pole docelowe. */
    function shift(cells, to, ms, next) { var was = st.slice(), mv = cells.filter(function (i) { return was[i] && to(i) !== i; }), under;
      mv.forEach(function (i) { st[i] = null; }); under = st.slice(); mv.forEach(function (i) { st[to(i)] = was[i]; }); board.render(under, {});
      mv.forEach(function (i) { flower(was[i], i, to(i), ms); }); at(ms, function () { board.render(st, {}); }); at(ms + 60, next); }

    function at(ms, f) { timers.push(setTimeout(f, ms)); }
    function cellsOf(row) { var a = []; for (var c = 0; c < mini.n; c++) { var i = mini.idx(row, c); if (st[i] !== 'void') a.push(i); } return a; }
    function around(p) { var a = []; for (var y = -1; y < 2; y++) for (var x = -1; x < 2; x++) if (x || y) a.push(mini.idx(p[0] + y, p[1] + x)); return a; }
    function pos(r, c) { return { x: mini.m + c * mini.pitch, y: mini.m + r * mini.pitch }; }
    function put(el, x, y) { el.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px)'; }

    /* Ręka niesie sadzonkę spod planszy na pole, puszcza i odchodzi. */
    function plant(s, next) {
      var r0 = s.plant[0][0], c0 = s.plant[0][1], home = pos(mini.n + 0.55, 1.6), to = pos(r0, c0), w = s.plant.length;
      held.replaceChildren.apply(held, s.plant.map(function (p) { var e = h('div', { 'class': 'bg-cell', 'data-variant': 'filled', 'data-color': COL[s.color] }); e.style.cssText = 'position:absolute;width:' + mini.cell + 'px;height:' + mini.cell + 'px;--cell:' + mini.cell + 'px;left:' + (p[1] - c0) * mini.pitch + 'px;top:' + (p[0] - r0) * mini.pitch + 'px'; return e; }));
      held.style.transition = hand.style.transition = 'none'; put(held, home.x, home.y); put(hand, home.x + mini.cell * w * 0.5, home.y + mini.cell * 0.55);
      void held.offsetWidth; held.style.transition = hand.style.transition = ''; held.classList.add('is-on'); hand.classList.remove('is-away');
      at(450, function () { put(held, to.x, to.y); put(hand, to.x + mini.cell * w * 0.5, to.y + mini.cell * 0.55); });
      at(1500, function () {
        var ids = s.plant.map(function (p) { return mini.idx(p[0], p[1]); }), end = s.plant.map(function (p) { return mini.idx(p[0] + (s.slide || 0), p[1]); }), c = COL[s.color];
        held.classList.remove('is-on'); hand.classList.add('is-away');
        end.forEach(function (i) { st[i] = c; }); board.render(st, {});
        var wait = 0;
        if (s.slide) wait = BG.fx.slide(board, end, { from: { r: r0, c: c0 }, to: { r: r0 + s.slide, c: c0 } }, function () { return c; }, false, []);
        else { BG.fx.plantGrow(board, ids, function () { return c; }, {}); wait = M.growPlant; }
        at(wait + 250, next);
      });
    }
    var ACT = {
      say: function (s, next) { caption.textContent = T[s.say]; at(1400, next); },
      rest: function (s, next) { at(s.rest, next); },
      plant: plant,
      clear: function (s, next) {
        var ids = cellsOf(s.clear), was = st.slice(); ids.forEach(function (i) { st[i] = null; });
        BG.fx.plantGrowEnd(board, ids); board.render(st, {}); BG.fx.bloom(board, ids, function (i) { return was[i]; }, false, 650);
        if (s.hop) { sprite.style.transition = 'transform .35s ease-out,opacity .3s'; var z = pos(d.sprite.at[0], d.sprite.at[1]); put(sprite, z.x, z.y - mini.cell * 0.85); }
        at(650 + 450, next);
      },
      burst: function (s, next) { var was = st.slice(), ids = s.burst.map(function (p) { return mini.idx(p[0], p[1]); }); ids.forEach(function (i) { st[i] = null; }); board.render(st, {}); BG.fx.bloom(board, ids, function (i) { return was[i]; }, false, 750); at(900, next); },
      bees: function (s, next) {
        var f = pos(s.from[0], s.from[1]), z = mini.cell * 0.95;
        s.bees.forEach(function (p, n) { var q = pos(p[0], p[1]), bee = h('img', { 'class': 'bg-demo-bee', src: 'assets/img/idea-bee.webp', alt: '', style: { width: z + 'px', '--flip': q.x < f.x ? -1 : 1 } }), w = h('div', { 'class': 'bg-demo-fly' }, bee);
          mini.box.append(w); put(w, f.x, f.y - 6); void w.offsetWidth; w.classList.add('is-on'); at(350 + n * 160, function () { put(w, q.x + mini.cell * 0.1, q.y - mini.cell * 0.35); }); at(2500, function () { w.classList.remove('is-on'); }); at(2900, function () { w.remove(); }); });
        at(1900 + s.bees.length * 160, next);
      },
      walk: function (s, next) {
        var k = 0; (function step() { if (k >= s.walk.length) { spriteTo(s.walk[0][0], -0.75, 1100); at(1100, next); return; }
          var p = s.walk[k++], i = mini.idx(p[0], p[1]); spriteTo(p[0], p[1] - 0.15, 560); at(560, function () { var v = st[i]; st[i] = null; board.render(st, {}); BG.fx.bloom(board, [i], function () { return v; }, false, 450); at(260, step); }); })();
      },
      move: function (s, next) { sprite.style.opacity = 1; spriteTo(s.move[0], s.move[1], s.ms); at(s.ms, next); },
      beam: function (s, next) { beamTo(s.beam, 900); spriteTo(s.beam, d.sprite.at[1], 900); at(950, next); },
      rake: function (s, next) {
        var to = {}, all = []; s.rake.forEach(function (r) { var c0 = 0; for (var c = 0; c < mini.n; c++) { var i = mini.idx(r, c); if (st[i]) { to[i] = mini.idx(r, c0++); all.push(i); } } });
        sprite.style.opacity = 1; spriteTo(2, 4.4, 0); void sprite.offsetWidth; at(500, function () { spriteTo(2, 0.2, 1100); shift(all, function (i) { return to[i]; }, 1100, function () { sprite.style.opacity = 0; at(300, next); }); });
      },
      turn: function (s, next) {
        var all = [], back = {}; for (var r = 0; r < mini.n; r++) for (var c = 0; c < mini.n; c++) { var i = mini.idx(r, c); all.push(i); back[i] = mini.idx(c, mini.n - 1 - r); }
        /* Obraca się cała plansza, a potem kwiaty stoją prosto na nowych polach. */
        var was = st.slice(), nx = st.slice(); all.forEach(function (i) { nx[back[i]] = was[i]; }); st = nx;
        mini.box.classList.add('is-turning'); at(1500, function () { mini.box.classList.remove('is-turning'); board.render(st, {}); all.forEach(function (i) { if (st[i]) BG.fx.play(board.cells[i], 'fx-land', 160); }); at(150, next); });
      },
      cross: function (s, next) {
        var was = st.slice(), ids = cellsOf(s.cross[0]); for (var r = 0; r < mini.n; r++) { var i = mini.idx(r, s.cross[1]); if (ids.indexOf(i) < 0) ids.push(i); }
        ids.forEach(function (i) { st[i] = null; }); BG.fx.plantGrowEnd(board, ids); board.render(st, {}); BG.fx.bloom(board, ids, function (i) { return was[i]; }, false, 650); at(1100, next);
      },
      harvest: function (s, next) {
        var before = st.slice(), c = mini.idx(s.harvest[0], s.harvest[1]), hit = around(s.harvest).filter(function (i) { return before[i]; }); hit.forEach(function (i) { st[i] = null; });
        BG.fx.ruleSteps(board, [{ kind: 'harvest', at: [c], before: before, after: st.slice(), cleared: hit, crumbled: [], cracked: [], greened: [] }], false, function () { at(0, next); });
      },
      swirl: function (s, next) {
        var ch = s.swirl.map(function (p) { var i = mini.idx(p[0], p[1]); return { i: i, from: st[i], to: R.wheelNext(st[i]) }; }); ch.forEach(function (c) { st[c.i] = c.to; });
        BG.fx.rule(board, { swirl: ch }, false, function () { at(0, next); }, st.slice());
      },
      fall: function (s, next) {
        var before = st.slice(), moves = [];
        for (var c = 0; c < mini.n; c++) for (var r = mini.n - 1, to = r; r >= 0; r--) { var i = mini.idx(r, c), z = mini.idx(to, c); if (st[i]) { if (z !== i) { moves.push({ from: i, to: z, v: st[i], rows: to - r }); st[z] = st[i]; st[i] = null; } to--; } }
        BG.fx.ruleSteps(board, [{ kind: 'fall', before: before, after: st.slice(), moves: moves }], false, function () { at(0, next); });
      },
      spread: function (s, next) {
        var before = st.slice(), i = mini.idx(s.spread.to[0], s.spread.to[1]); st[i] = COL[s.spread.color];
        BG.fx.ruleSteps(board, [{ kind: 'spread', before: before, after: st.slice(), seeds: [{ i: i, v: st[i], from: s.spread.from.map(function (p) { return mini.idx(p[0], p[1]); }) }] }], false, function () { at(0, next); });
      },
      ring: function (s, next) {
        var before = st.slice(), moves = []; R.RING.forEach(function (i, n) { st[R.RING[(n + 1) % 12]] = before[i]; if (before[i]) moves.push({ from: i, to: R.RING[(n + 1) % 12], v: before[i] }); });
        BG.fx.ruleSteps(board, [{ kind: 'ring', before: before, after: st.slice(), moves: moves }], false, function () { at(0, next); });
      }
    };
    function reset() {
      busy++; timers.forEach(clearTimeout); timers = []; board.fx.replaceChildren(); st = mini.start.slice(); board.cells.forEach(function (c) { c.classList.remove('is-growing'); c.style.visibility = ''; });
      if (sprite) { spriteTo(d.sprite.at[0], d.sprite.at[1], 0); sprite.style.opacity = d.sprite.hidden ? 0 : 1; }
      if (beam) beamTo(d.beam, 0);
      mini.box.classList.remove('is-turning'); mini.box.querySelectorAll('.bg-demo-fly').forEach(function (e) { e.remove(); });
      board.render(st, {}); held.classList.remove('is-on'); hand.classList.add('is-away'); btns.classList.remove('is-on'); overlay.removeAttribute('data-done');
    }
    function run() {
      reset(); var k = 0, mine = busy;
      (function next() {
        if (mine !== busy) return;
        if (k >= d.steps.length) { btns.classList.add('is-on'); overlay.setAttribute('data-done', 'true'); return; }
        var s = d.steps[k++], name = Object.keys(ACT).filter(function (a) { return s[a] !== undefined; })[0]; ACT[name](s, next);
      })();
    }
    function close() { busy++; timers.forEach(clearTimeout); overlay.remove(); if (o.onClose) o.onClose(); }
    overlay.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.preventDefault(); close(); } });
    o.host.append(overlay);
    if (still) stillFrames();
    else if (o.pose) { reset(); caption.textContent = T[d.steps[0].say]; } /* capture: plansza startowa i pierwszy podpis, bez ruchu */
    else { if (beam) mini.box.append(beam); if (sprite) mini.box.append(sprite); mini.box.append(held, hand); BG.fx.play(overlay.querySelector('.bg-card'), 'fx-panel', 250); run(); }

    /* Klatka „Przed”: rabata zakwitła, zasada jeszcze nie zadziałała; „Po”: skutek zasady. Dla Ślizgu: miejsce położenia i miejsce końcowe. */
    function stillFrames() {
      var pre = mini.start.slice(), idx = mini.idx, second = miniBoard(d, S, cell, d.crop, 'board-after'), post, i;
      if (o.rule === 'slide') { post = pre.slice(); d.steps.forEach(function (s) { if (s.slide) s.plant.forEach(function (p) { pre[idx(d.crop[0], p[1])] = COL[s.color]; post[idx(p[0] + s.slide, p[1])] = COL[s.color]; }); }); }
      else {
        st = pre;
        var x = d.steps.filter(function (s) { return s.cross; })[0], row = x ? x.cross[0] : d.steps.filter(function (s) { return s.clear !== undefined; })[0].clear;
        cellsOf(row).forEach(function (j) { pre[j] = null; }); if (x) for (i = d.crop[0]; i <= d.crop[1]; i++) pre[idx(i, x.cross[1])] = null;
        post = pre.slice();
        d.steps.forEach(function (s) {
          if (s.swirl) s.swirl.forEach(function (p) { post[idx(p[0], p[1])] = R.wheelNext(post[idx(p[0], p[1])]); });
          if (s.spread) post[idx(s.spread.to[0], s.spread.to[1])] = COL[s.spread.color];
          if (s.harvest) around(s.harvest).forEach(function (j) { post[j] = null; });
          if (s.ring) R.RING.forEach(function (j, n) { post[R.RING[(n + 1) % 12]] = pre[j]; });
          if (s.fall) for (var c = 0; c < mini.n; c++) for (var r = mini.n - 1, to = r; r >= 0; r--) { var a = idx(r, c), z = idx(to, c); if (post[a] && post[a] !== 'void') { if (z !== a) { post[z] = post[a]; post[a] = null; } to--; } }
        });
      }
      board.render(pre, {}); second.board.render(post, {});
      stage.classList.add('is-frames');
      stage.replaceChildren(h('div', { 'class': 'bg-demo-frames' }, h('figure', {}, mini.box, h('figcaption', {}, T.demo_frame_before)), h('i', { 'class': 'bg-demo-next', 'aria-hidden': 'true' }), h('figure', {}, second.box, h('figcaption', {}, T.demo_frame_after))));
      if (wheel) stage.append(wheel);
      caption.textContent = T['demo_' + o.rule + '_still']; btns.classList.add('is-on'); overlay.setAttribute('data-done', 'true');
    }
    return { el: overlay, close: close, replay: run };
  };
})();
