/* Bloomgrid r12 — component.rule-demo: pokaz zasady wzorem samouczka Konewki (Tomasz 2026-12-23): mała plansza w kwiatach krainy, ręka sadzi,
   rabata zakwita, zasada działa, podpis mówi co się dzieje. Plansza to component.board z polami spoza małego kształtu jako void; ruchy zasad to BG.fx.
   Rzędy i kolumny skryptów liczone od 0 w małym kształcie; litery: p s l d b kwiaty, x brak pola, . puste. */
(function () {
  'use strict';
  var h = BG.h, R = window.BGRules, COL = { p: 'poppy', s: 'sun', l: 'leaf', d: 'drop', b: 'berry' };
  var HAND = '<svg viewBox="0 0 40 48" aria-hidden="true"><path d="M14 4c2.2 0 4 1.8 4 4v14l2-.3V18c0-2 1.6-3.4 3.5-3.4S27 16 27 18v4.5l1.2-.2c1.9-.3 3.8 1 3.8 3v1.2c1.9-.2 3.6 1.2 3.6 3.1V36c0 6-4.6 10-10.6 10h-4.4c-3.4 0-6.4-1.8-8-4.7L5 31.5c-1-1.8-.4-4 1.4-5 1.6-.9 3.6-.5 4.7.9l.9 1.2V8c0-2.2 1.8-4 4-4z" fill="#FFE3C8" stroke="#6B3E1E" stroke-width="2.2" stroke-linejoin="round"/></svg>';

  /* Skrypt pokazu: at — lewy górny róg małego kształtu na planszy 8×8, rows — plansza startowa, steps — kolejne kroki.
     say: podpis; plant: ręka kładzie sadzonkę (cells, color; slide: o ile rzędów zjeżdża); clear: zakwita rząd; swirl, fall, spread, ring, bees: ruch zasady; rule: zasada policzona regułą gry (BGRules.applyRules) po zakwitnięciu rzędu row; hog — rząd Jeża na starcie; rest: postój. */
  BG.RULE_DEMOS = {
    swirl: { crop: [1, 3], land: 'spring', at: [1, 1], wheel: true, rows: ['.....', '.p.s.', 'll.bd', 'b..d.', '.....'], steps: [ /* r14.1: mak obok rabaty to kwiat celu poziomu 11 i zostaje, jagoda zmienia się w mak */
      { say: 'demo_swirl_1' }, { plant: [[2, 2]], color: 'p' }, { clear: 2 }, { say: 'demo_swirl_2' }, { swirl: [[1, 3], [3, 0], [3, 3]] }, { rest: 1200 }, { say: 'demo_swirl_3' }] },
    fall: { crop: [2, 4], land: 'spring', at: [1, 1], rows: ['.....', '.....', '.pd.s', 'b..l.', 'ss.pd'], steps: [
      { say: 'demo_fall_1' }, { plant: [[4, 2]], color: 'l' }, { clear: 4 }, { say: 'demo_fall_2' }, { fall: 1 }, { rest: 700 }, { say: 'demo_fall_3' }, { clear: 4 }] },
    spread: { crop: [1, 3], land: 'summer', at: [1, 1], rows: ['.....', 'sp.pd', '.....', 'lb.sd', '.....'], steps: [
      { say: 'demo_spread_1' }, { plant: [[3, 2]], color: 'l' }, { clear: 3 }, { say: 'demo_spread_2' }, { spread: { to: [1, 2], from: [[1, 1], [1, 3]], color: 'p' } }, { rest: 700 }, { say: 'demo_spread_3' }, { clear: 1 }] },
    ring: { crop: [1, 4], land: 'summer', at: [1, 1], rows: ['......', 'dsbs.p', '.pxx..', '..xx.l', '.d..b.', 'll.sdp'], steps: [
      { say: 'demo_ring_1' }, { plant: [[5, 2]], color: 'b' }, { clear: 5 }, { say: 'demo_ring_2' }, { ring: 1 }, { rest: 700 }, { say: 'demo_ring_3' }, { clear: 1 }] },
    bees: { crop: [1, 3], land: 'summer', at: [1, 1], rows: ['..d.b', '.d..s', 'dd.dl', 's..d.', 'dl..p'], steps: [
      { say: 'demo_bees_1' }, { plant: [[2, 2]], color: 'd' }, { clear: 2 }, { say: 'demo_bees_2' }, { bees: { color: 'd', row: 2, from: [0, 1, 2, 3] } }, { rest: 700 }, { say: 'demo_bees_3' }] },
    harvest: { crop: [1, 3], land: 'autumn', at: [1, 1], rows: ['p.d.b', '.lps.', 'sd.bp', '.bdl.', 'l.s.p'], steps: [
      { say: 'demo_harvest_1' }, { plant: [[2, 2]], color: 's' }, { cross: [2, 2] }, { say: 'demo_harvest_2' }, { harvest: [2, 2] }, { rest: 900 }, { say: 'demo_harvest_3' }] },
    hedgehog: { crop: [1, 3], land: 'autumn', at: [1, 1], hog: 1, rows: ['.s..l', 'pdb.s', '...d.', 'bl.sd', '.p...'], steps: [
      { say: 'demo_hedgehog_1' }, { plant: [[3, 2]], color: 'p' }, { clear: 3 }, { say: 'demo_hedgehog_2' }, { rule: 'hedgehog', row: 3 }, { rest: 500 }, { say: 'demo_hedgehog_3' }, { rest: 600 }] },
    rake: { crop: [1, 3], land: 'autumn', at: [1, 1], rows: ['.....', '..p.b', 'sl.bd', '.d..s', '.....'], steps: [
      { say: 'demo_rake_1' }, { plant: [[2, 2]], color: 'l' }, { clear: 2 }, { say: 'demo_rake_2' }, { rule: 'rake', row: 2 }, { rest: 800 }, { say: 'demo_rake_3' }, { rest: 600 }] },
    slide: { crop: [2, 4], land: 'winter', at: [1, 1], direction: 'down', rows: ['.....', 'dp.sb', '.....', '.....', 'l..bs'], steps: [
      { say: 'demo_slide_1' }, { plant: [[1, 2]], color: 'l' }, { clear: 1 }, { rest: 500 }, { say: 'demo_slide_2' }, { plant: [[1, 1], [1, 2]], color: 'p', slide: 3 }, { rest: 500 }, { say: 'demo_slide_3' }, { clear: 4 }] },
    /* r36: psocący kot. soil — suche rzędy na starcie; cat: 'wake' — kot budzi się i siada przy najpełniejszym rzędzie. */
    cat: { crop: [2, 3], land: 'spring', at: [1, 1], cat: true, soil: [1, 4], rows: ['d...b', '.....', 'ps.l.', '.....', 'bd.sl'], steps: [
      { say: 'demo_cat_1' }, { plant: [[4, 2]], color: 'p' }, { clear: 4 }, { say: 'demo_cat_2' }, { wake: 1 }, { rest: 1100 }, { say: 'demo_cat_3' }, { plant: [[0, 1], [0, 2], [0, 3]], color: 's' }, { clear: 0 }, { rule: 'cat', row: 0 }, { rest: 2600 }] },
    /* r14: zima. gil — pole Gila na starcie, sun — oświetlony rząd, globe — kula stoi na ramie; light: światło schodzi po posadzonej sadzonce; turn: obrót. */
    globe: { crop: [0, 4], land: 'winter', at: [1, 1], globe: true, rows: ['.s..l', 'p....', '..b..', '....d', 'bs.lp'], steps: [
      { say: 'demo_globe_1' }, { plant: [[4, 2]], color: 'd' }, { clear: 4 }, { say: 'demo_globe_2' }, { turn: 1 }, { rest: 900 }, { say: 'demo_globe_3' }, { rest: 600 }] },
    bullfinch: { crop: [1, 3], land: 'winter', at: [1, 1], gil: [2, 1], rows: ['..l..', 'bd.s.', 'sp.bd', 'l.b.p', 'd....'], steps: [
      { say: 'demo_bullfinch_1' }, { plant: [[2, 2]], color: 'l' }, { clear: 2 }, { say: 'demo_bullfinch_2' }, { rule: 'bullfinch', row: 2, hold: 1 }, { rest: 500 }, { say: 'demo_bullfinch_3' }, { fly: 1 }, { rest: 600 }] },
    sunray: { crop: [1, 3], land: 'winter', at: [1, 1], sun: 1, rows: ['l...p', 'd..b.', 'ps.ld', '.b..s', '.....'], steps: [
      { say: 'demo_sunray_1' }, { plant: [[4, 2], [4, 3]], color: 's' }, { light: 1 }, { rest: 500 }, { say: 'demo_sunray_2' }, { plant: [[2, 2]], color: 'p' }, { clear: 2 }, { say: 'demo_sunray_3' }, { rule: 'sunray', row: 2 }, { rest: 500 }, { light: 1 }, { rest: 700 }] }
  };
  /* crop — rzędy pokazane w klatkach „Przed” i „Po” (ograniczenie ruchu): tylko tam, gdzie działa zasada, więc kwiaty są duże. */
  /* Mała plansza: component.board przycięta do kształtu; idx(r, c) — indeks pola na planszy 8×8. */
  function miniBoard(d, S, cell, crop, name, base) {
    base = base || 'element.game.rule-demo.';
    var top = crop ? crop[0] : 0, last = crop ? crop[1] : d.rows.length - 1, high = last - top + 1;
    var n = d.rows.length, gap = 3, geo = { cell: cell, gap: gap, pad: 6, boardW: 8 * cell + 9 * gap + 12 };
    var board = BG.board({ geo: geo, S: S, elementPrefix: base + (name ? name + '.' : ''), elementId: base + (name || 'board') });
    var idx = function (r, c) { return (r + d.at[0]) * 8 + c + d.at[1]; }, start = [], i;
    for (i = 0; i < 64; i++) start.push('void');
    d.rows.forEach(function (row, r) { row.split('').forEach(function (ch, c) { start[idx(r, c)] = ch === 'x' || r < top || r > last ? 'void' : COL[ch] || null; }); });
    BG.shapeLayer(board, start);
    var rules = [];
    if (d.direction) rules.push({ kind: 'slide', direction: d.direction });
    if (d.rows.some(function (r) { return r.indexOf('x') >= 0; })) rules.push({ kind: 'ring' });
    ['sun', 'globe', 'gil'].forEach(function (k) { if (d[k] !== undefined) rules.push({ kind: { sun: 'sunray', globe: 'globe', gil: 'bullfinch' }[k] }); });
    board.el.setAttribute('data-rules', rules.map(function (r) { return r.kind; }).join(' '));
    if (rules.some(function (r) { return r.kind === 'ring'; })) BG.ruleLayer(board, { rules: rules, board: ['........', '........', '........', '...xx...', '...xx...', '........', '........', '........'] });
    if (d.hog !== undefined) BG.hedgehogMark(board, d.at[0] + d.hog, Math.round(cell * 1.1), base + (name ? name + '.' : '') + 'hedgehog'); /* ten sam Jeż co na planszy gry */
    var pre = base + (name ? name + '.' : ''); /* r14: te same znaki co na planszy gry */
    board.render(start, {});
    if (d.sun !== undefined) BG.sunrayMark(board, d.at[0] + d.sun, Math.round(cell * 1.15), pre + 'sunray');
    if (d.gil) BG.bullfinchMark(board, idx(d.gil[0], d.gil[1]), 0, pre + 'bullfinch');
    var lid = d.globe || d.cat ? BG.demoLid(cell) : 0;
    if (d.globe) { var gl = BG.globeMark(board, lid + 6, pre + 'globe'), gb = board.cellBox(idx(0, n - 1)); gl.el.style.left = gb.x + gb.s - (lid + 6) * 1.1 + 'px'; gl.el.style.top = gb.y - lid - 12 + 'px'; }
    if (d.soil) { board.soil0 = start.map(function (v) { return v === 'void' ? null : 'grass'; }); d.soil.forEach(function (r) { for (var c = 0; c < n; c++) board.soil0[idx(r, c)] = 'soil'; }); board.soil = board.soil0.slice(); board.groundRef = function () { return board.soil; }; board.render(start, {}); }
    if (d.cat) { var cb = board.cellBox(idx(top, n - 1)); BG.catRule(board, true, { size: lid + 4, id: pre + 'cat', home: { x: cb.x + cb.s - (lid + 4) * 1.05, y: cb.y - lid - 10, d: lid + 4 }, board: start }); }
    var pitch = cell + gap, m = 19, size = n * pitch - gap + 2 * m, tall = high * pitch - gap + 2 * m + lid, first = board.cellBox(idx(top, 0));
    board.el.style.position = 'absolute'; board.el.style.left = m - first.x + 'px'; board.el.style.top = m + lid - first.y + 'px'; board.el.style.margin = '0';
    var box = h('div', { 'class': 'bg-demo-board', style: { width: size + 'px', height: tall + 'px' } }, board.el);
    if (d.direction) for (i = 0; i < n; i++) box.append(h('span', { 'class': 'bg-current is-ice bg-demo-arrow', style: { left: m + i * pitch + cell / 2 + 'px', top: tall + 9 + 'px', '--a': '90deg', '--sz': '20px' } }));
    return { box: box, board: board, start: start, idx: idx, n: n, pitch: pitch, m: m, lid: lid, cell: cell };
  }

  /* component.game-explanation (r17): objaśnienie całej gry — nie zasady poziomu. Ten sam silnik, plansza, ręka i rozkwit co w pokazach zasad: najpierw
     zakwita rząd, potem kolumna, oba w różnych kolorach; numerowane kroki podświetlają się w rytm, pokaz trwa w pętli. Przyciski działają od razu. */
  BG.GAME_DEMO = { crop: [0, 4], land: 'spring', at: [1, 1], rows: ['l.s..', '..p.d', '.d..s', 'p.lsd', 'b.d.l'], steps: [
    { step: 0 }, { plant: [[3, 1], [4, 1]], color: 'l' }, { step: 1 }, { rest: 500 }, { clear: 3 }, { rest: 900 },
    { plant: [[2, 2], [3, 2]], color: 'b' }, { rest: 500 }, { cross: [null, 2] }, { rest: 900 },
    { step: 2 }, { rest: 2200 }] };

  /* r14: miejsce na kulę nad małą planszą. */
  BG.demoLid = function (cell) { return Math.max(28, Math.min(68, Math.round(cell * 1.5))); };

  /* Zasady z nazwą w liczbie mnogiej: „Jak działają Pszczoły”, „How Bees work”, „Jak działają Grabie”, „How Rakes work”. */
  BG.PLURAL_RULES = { bees: true, rake: true };
  BG.demoLabel = function (S, k) { return BG.fmt(BG.PLURAL_RULES[k] ? S.demo_how_many : S.demo_how, { r: S['novelty_' + k + '_name'] }); };
  /* component.rule-sign (r14.3) — stały znak zasady podczas gry: malowany obrazek z karty celu i krótki napis; przy dwóch zasadach dwa obrazki bez napisu.
     Stuknięcie otwiera pokaz zasady (component.rule-demo). Gdy zasada działa (zdarzenie bg-rule), jej obrazek krótko podskakuje; przy ograniczeniu ruchu tylko jaśnieje. */
  BG.ruleSign = function (o) {
    var kinds = o.rules.filter(function (k) { return o.S['sign_' + k]; });
    if (!kinds.length) return null;
    var p = 'element.game.rule-sign', btns = {};
    var el = h('div', { 'class': 'bg-rule-sign' + (kinds.length > 1 ? ' is-two' : ''), 'data-component-id': 'component.rule-sign', 'data-element-id': p }, kinds.map(function (k) {
      return btns[k] = h('button', { type: 'button', 'class': 'bg-rule-signbtn', 'data-element-id': p + '.rule-' + k, 'aria-label': BG.demoLabel(o.S, k), 'data-interaction-id': 'interaction.game.rule-demo.open', 'data-action': 'tap',
        'data-expected-effect': 'otwiera pokaz zasady (element.game.rule-demo); po zamknięciu wraca gra', onclick: function () { o.onRule(k); } },
        h('span', { 'class': 'bg-rule-signart', 'aria-hidden': 'true' }, h('span', { 'class': 'bg-goalcard-newimg', html: BG.NOVELTY_ART[k] }), h('i', { 'class': 'bg-rule-play' })),
        kinds.length > 1 ? null : h('span', { 'class': 'bg-rule-signtext', 'aria-hidden': 'true' }, o.S['sign_' + k]));
    }));
    document.addEventListener('bg-rule', function cue(e) {
      if (!el.isConnected) { document.removeEventListener('bg-rule', cue); return; }
      if (btns[e.detail]) BG.fx.play(btns[e.detail], BG.fx.reduced() ? 'fx-sign-glow' : 'fx-sign-hop', 600);
    });
    return el;
  };
  /* o: { S, host, rule, cell, still, pose, pose — stała klatka początku pokazu (capture); land — kwiaty krainy poziomu (domyślnie kraina zasady); back — otwarty z karty albo znaku zasady; closeLabel (domyślnie „Graj”; „Dalej” przed następnym pokazem, „Wróć” z karty i ze znaku), onClose }. still — ograniczenie ruchu: dwie klatki „Przed” i „Po” z ostatnim podpisem zasady. */
  BG.ruleDemo = function (o) {
    var ex = !!o.explain, d = ex ? BG.GAME_DEMO : BG.RULE_DEMOS[o.rule], pid = ex ? 'element.home.explanation' : 'element.game.rule-demo', iid = pid.replace('element', 'interaction'), land = o.land || d.land, S = o.S, T = S, timers = [], M = BG.MOTION, st, busy = 0;
    var still = o.still || BG.fx.reduced(), cell = o.cell || size();
    /* Pole planszy pokazu: najwyżej 46 px (6 rzędów 40), mniej w niskim oknie i przy dwóch klatkach, żeby karta mieściła się bez przewijania. */
    function size() {
      var n = d.rows.length, rows = still && !ex ? d.crop[1] - d.crop[0] + 1 : n, H = o.host.clientHeight || parseFloat(o.host.style.height), W = o.host.clientWidth || parseFloat(o.host.style.width) /* capture: ekran jeszcze poza dokumentem */, wide = !!o.host.closest('.bg-wide'), flat = W > H && !wide, max = (n > 5 ? 40 : 46) + (wide ? 8 : 0);
      if (ex) return Math.max(18, Math.min(wide ? H < 760 ? 38 : 50 : 36, Math.floor(((flat ? H - 96 : H - (H < 600 ? W < 360 ? 398 : 376 : W < 380 ? 472 : 440)) - 53) / n), Math.floor(flat ? 34 : 60)));
      var extra = 35 + 3 * rows + (d.wheel ? 44 : 0) + (d.direction ? 24 : 0) + (d.globe || d.cat ? 68 : 0) + (still && flat ? 26 : 0), high = flat ? H - 64 : H - (still ? (H < 600 ? 315 : wide ? 310 : 255) : 290);
      if (still && !flat) high = (high - (d.wheel ? 44 : 0) - 26) / 2 + (d.wheel ? 44 : 0); /* klatki jedna pod drugą */
      if (d.globe && still && !flat && H < 600) return 16; /* r14: niski telefon — dwie pełne plansze kuli stoją obok siebie (is-side) */
      var fit = still && flat ? (420 - 40) / 2 - 35 - 3 * n : Math.min(W - 32, wide ? 460 : 380) - 44 - 35 - 3 * n - (still ? 116 : 0);
      return Math.max(18, Math.min(max, Math.floor((high - extra) / rows), Math.floor(fit / n)));
    }
    var caption = h('p', { 'class': 'bg-tut-caption', 'aria-live': 'polite', 'data-element-id': 'element.game.rule-demo.caption' });
    var stage = h('div', { 'class': 'bg-tut-stage bg-demo-stage', 'data-land': land });
    var mini = miniBoard(d, S, cell, still && !ex ? d.crop : null, null, pid + '.'), board = mini.board, hand = h('div', { 'class': 'bg-tut-hand bg-demo-hand', html: HAND }), held = h('div', { 'class': 'bg-demo-held' });
    var wheel = d.wheel ? h('div', { 'class': 'bg-demo-wheel', 'aria-hidden': 'true' }, ['poppy', 'sun', 'leaf', 'drop', 'berry', 'poppy'].map(function (c, i) { return [i ? h('i', {}) : null, h('span', { 'class': 'bg-cell', 'data-variant': 'filled', 'data-color': c })]; })) : null;
    var again = BG.button({ elementId: 'element.game.rule-demo.replay', variant: 'secondary', label: S.tut_again, interactionId: 'interaction.game.rule-demo.replay', action: 'tap', expected: 'odtwarza pokaz od początku', onClick: function () { run(); } });
    var play = BG.button({ elementId: 'element.game.rule-demo.play', variant: 'primary', label: o.closeLabel || S.tut_play, interactionId: 'interaction.game.rule-demo.play', action: 'tap / Escape', expected: 'zamyka pokaz; gra trwa', onClick: function () { close(); } });
    var title = h('span', { 'class': 'bg-demo-title' }, h('span', { 'class': 'bg-demo-icon', 'data-land': land, 'aria-hidden': 'true', html: BG.NOVELTY_ART[o.rule] }), S['novelty_' + o.rule + '_name']);
    var overlay = BG.panel({ elementId: 'element.game.rule-demo', componentId: 'component.rule-demo', variant: o.rule, title: title, cls: 'bg-tut bg-demo', row: true, body: [caption, stage], actions: still ? [play] : [again, play] });
    var replay, steps = ex ? [1, 2, 3].map(function (n) { return h('li', { 'data-element-id': pid + '.step-' + n }, S['explain_step_' + n]); }) : [];
    if (ex) { play = BG.button({ elementId: pid + '.close', variant: 'primary', label: o.closeLabel, interactionId: iid + '.close', action: 'tap / Escape', expected: o.expected, onClick: function () { close(); } });
      
      overlay = BG.panel({ elementId: pid, componentId: 'component.game-explanation', variant: o.variant, title: S.explain_title, describedBy: pid + '.text', cls: 'bg-tut bg-demo bg-explain',
        body: [h('p', { id: pid + '.text', 'class': 'bg-explain-text', 'data-element-id': pid + '.text' }, S.explain_text), stage, h('ol', { 'class': 'bg-explain-steps' }, steps)], actions: [play] }); explainPages(); }
    var btns = overlay.querySelector('.bg-actions');
    if (ex) btns.classList.add('is-on');
    if (o.back) btns.classList.add('is-back'); /* otwarty przez gracza: „Wróć” w pełni widoczne od początku */
    stage.prepend(h('div', { 'class': 'bg-demo-col', 'aria-hidden': ex ? 'true' : null }, mini.box, wheel));

    /* r22: objaśnienie ma dwie strony — pokaz z krokami i „Po drodze spotkasz” (cztery obrazki, nie przyciski). Ten sam przycisk: „Dalej”, potem „Ruszamy!” albo „Wracam”. */
    function explainPages() {
      var card = overlay.querySelector('.bg-card'), h2 = card.querySelector('h2'), label = o.closeLabel, page = 1;
      replay = h('button', { type: 'button', 'class': 'bg-explain-replay', 'data-element-id': pid + '.replay', 'data-interaction-id': iid + '.replay', 'data-action': 'tap', 'data-expected-effect': 'odtwarza pokaz od początku', onclick: function () { run(); } }, S.tut_again);
      stage.append(replay);
      var art = { soil: BG.goalIcon({ kind: 'green' }).innerHTML, brick: BG.NOVELTY_ART.brick, stone: BG.NOVELTY_ART.stone, sign: BG.NOVELTY_ART.swirl };
      var meet = h('ul', { 'class': 'bg-explain-meet', 'data-element-id': pid + '.obstacles' }, ['soil', 'brick', 'stone', 'sign'].map(function (k) {
        return h('li', { 'data-element-id': pid + '.obstacle-' + k }, h('span', { 'class': 'bg-explain-art is-' + k, 'aria-hidden': 'true' }, h('span', { 'class': 'bg-goalcard-newimg', html: art[k] }), k === 'sign' ? h('i', { 'class': 'bg-rule-play' }) : null),
          h('span', {}, h('b', {}, S['explain_' + k]), h('span', {}, S['explain_' + k + '_text']))); }));
      var dots = h('div', { 'class': 'bg-explain-dots', 'aria-hidden': 'true' }, h('i', {}), h('i', {}));
      card.querySelector('.bg-actions').before(meet, dots);
      function show(n) { page = n; card.setAttribute('data-page', n); h2.textContent = n === 1 ? S.explain_title : S.explain_page_2; play.textContent = n === 1 ? S.explain_next : label; if (n === 2) { busy++; timers.forEach(clearTimeout); timers = []; } }
      play.addEventListener('click', function (e) { if (page === 1) { e.stopImmediatePropagation(); show(2); } }, true);
      overlay.showPage = show; show(1);
    }
    function at(ms, f) { timers.push(setTimeout(f, ms)); }
    function cellsOf(row) { var a = []; for (var c = 0; c < mini.n; c++) { var i = mini.idx(row, c); if (st[i] !== 'void') a.push(i); } return a; }
    function around(p) { var a = []; for (var y = -1; y < 2; y++) for (var x = -1; x < 2; x++) if (x || y) a.push(mini.idx(p[0] + y, p[1] + x)); return a; }
    function pos(r, c) { return { x: mini.m + c * mini.pitch, y: mini.m + mini.lid + r * mini.pitch }; }
    function put(el, x, y) { el.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px)'; }

    /* Ręka niesie sadzonkę spod planszy na pole, puszcza i odchodzi. */
    function plant(s, next) {
      var r0 = s.plant[0][0], c0 = s.plant[0][1], home = ex ? pos(1.4, mini.n - 0.1) : pos(mini.n + 0.55, 1.6), to = pos(r0, c0), w = s.plant.filter(function (p) { return p[0] === r0; }).length;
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
    /* Miejsca zasad z planszy pokazu; obrót małej planszy liczony od jej rogu, tak samo jak w grze: rząd r, kolumna k → rząd k, kolumna n − 1 − r. */
    var flyTo = null;
    function marks(b) { return { hedgehog: b.hog ? b.hog.row : null, bullfinch: b.gil ? b.gil.at : null, sunray: b.sun ? b.sun.row : null, cat: b.cat ? { awake: true } : null }; }
    function turnStep(from) {
      var map = {}, after = from.slice(); for (var r = 0; r < mini.n; r++) for (var c = 0; c < mini.n; c++) map[mini.idx(r, c)] = mini.idx(c, mini.n - 1 - r);
      Object.keys(map).forEach(function (i) { after[map[i]] = from[i]; });
      return { kind: 'globe', before: from.slice(), after: after, map: function (i) { return map[i]; } };
    }
    var ACT = {
      say: function (s, next) { caption.textContent = T[s.say]; at(1400, next); },
      rest: function (s, next) { at(s.rest, next); },
      step: function (s, next) { steps.forEach(function (li, i) { li.classList.toggle('is-lit', i === s.step); if (i < s.step) li.classList.add('is-done'); }); at(450, next); },
      plant: plant,
      clear: function (s, next) {
        var ids = cellsOf(s.clear), was = st.slice(); ids.forEach(function (i) { st[i] = null; }); if (board.soil) { var dry = ids.filter(function (i) { return board.soil[i] === 'soil'; }); dry.forEach(function (i) { board.soil[i] = 'grass'; }); if (dry.length) BG.fx.green(board, dry, false); }
        BG.fx.plantGrowEnd(board, ids); board.render(st, {}); BG.fx.bloom(board, ids, function (i) { return was[i]; }, false, 650);
if (board.gil && ids.indexOf(board.gil.at) >= 0) board.gil.up();
        at(650 + 450, next);
      },
      bees: function (s, next) {
        var before = st.slice(), v = COL[s.bees.color], row = s.bees.row, hit = [];
        for (var r = 0; r < mini.n; r++) for (var c = 0; c < mini.n; c++) { var i = mini.idx(r, c); if (before[i] === v) { hit.push({ i: i, v: v, from: mini.idx(row, s.bees.from.slice().sort(function (a, b) { return Math.abs(a - c) - Math.abs(b - c); })[0]) }); st[i] = null; } }
        BG.fx.ruleSteps(board, [{ kind: 'bees', before: before, after: st.slice(), bees: hit, cleared: hit.map(function (b) { return b.i; }), crumbled: [], cracked: [], greened: [] }], false, function () { at(0, next); });
      },
      /* r13: Jeż i Grabie — krok liczy ta sama reguła i pokazuje ten sam ruch co w grze. */
      rule: function (s, next) {
        var before = st.slice(), out = R.applyRules([{ kind: s.rule }], st, board.soil || null, [{ kind: 'row', index: s.row + d.at[0], cells: cellsOf(s.row) }], before, marks(board)), mine = busy;
        if (s.hold) { flyTo = out.steps[0].to; out.steps[0].hover = true; } /* podpis mówi o przelocie osobno: Gil czeka w powietrzu */
        BG.fx.ruleSteps(board, out.steps, false, function () { if (mine === busy) at(0, next); });
      },
      wake: function (s, next) { board.cat.wake(0, st); at(BG.CAT.wake + BG.CAT.hop, next); },
      fly: function (s, next) { board.gil.fly(flyTo, M.gilFly); at(M.gilFly + 200, next); },
      light: function (s, next) { board.sun.move(board.sun.row + 1, false); at(M.sunDrop + 150, next); },
      turn: function (s, next) { var st0 = turnStep(st), mine = busy; st = st0.after.slice(); BG.fx.ruleSteps(board, [st0], false, function () { if (mine === busy) at(0, next); }); },
      cross: function (s, next) {
        var was = st.slice(), ids = s.cross[0] === null ? [] : cellsOf(s.cross[0]); for (var r = 0; r < mini.n; r++) { var i = mini.idx(r, s.cross[1]); if (ids.indexOf(i) < 0) ids.push(i); }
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
      BG.fx.turnStop(board); if (board.soil) board.soil = board.soil0.slice(); if (board.cat) board.cat.reset(false); if (board.gil) board.gil.reset(mini.idx(d.gil[0], d.gil[1])); if (board.sun) board.sun.reset(d.at[0] + d.sun);
      board.render(st, {}); if (board.hog) board.hog.reset(d.at[0] + d.hog); held.classList.remove('is-on'); hand.classList.add('is-away'); if (!ex) btns.classList.remove('is-on'); overlay.removeAttribute('data-done');
    }
    function run() {
      reset(); if (ex) { replay.classList.remove('is-on'); steps.forEach(function (li) { li.classList.remove('is-done', 'is-lit'); }); } var k = 0, mine = busy;
      (function next() {
        if (mine !== busy) return;
        if (k >= d.steps.length && ex) { steps.forEach(function (li) { li.classList.remove('is-lit'); li.classList.add('is-done'); }); overlay.setAttribute('data-done', 'true'); replay.classList.add('is-on'); return; } /* r22: raz; potem „Pokaż jeszcze raz” */
        if (k >= d.steps.length) { btns.classList.add('is-on'); overlay.setAttribute('data-done', 'true'); return; }
        var s = d.steps[k++], name = Object.keys(ACT).filter(function (a) { return s[a] !== undefined; })[0]; ACT[name](s, next);
      })();
    }
    function close() { busy++; timers.forEach(clearTimeout); overlay.remove(); if (o.onClose) o.onClose(); }
    overlay.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.preventDefault(); close(); } });
    o.host.append(overlay);
    if (still && ex) crossFrame();
    else if (still) stillFrames();
    else if (o.pose) { reset(); caption.textContent = T[d.steps[0].say]; } /* capture: plansza startowa i pierwszy podpis, bez ruchu */
    else { mini.box.append(held, hand); BG.fx.play(overlay.querySelector('.bg-card'), 'fx-panel', 250); run(); }

    /* Stała klatka objaśnienia (ograniczenie ruchu, capture): pełny rząd i pełna kolumna naraz, oba podświetlone jak w grze; bez podświetlania kroków. */
    function crossFrame() {
      var idx = mini.idx, five = [0, 1, 2, 3, 4], cells = [[3, 1, 'l'], [4, 1, 'l'], [2, 2, 'b']]; st = mini.start.slice();
      cells.forEach(function (c) { st[idx(c[0], c[1])] = COL[c[2]]; });
      board.render(st, { preview: { cells: [], lines: [{ cells: five.map(function (c) { return idx(3, c); }), mono: false }, { cells: five.map(function (r) { return idx(r, 2); }), mono: false }] } });
      overlay.setAttribute('data-done', 'true');
    }
    /* Klatka „Przed”: rabata zakwitła, zasada jeszcze nie zadziałała; „Po”: skutek zasady. Dla Ślizgu: miejsce położenia i miejsce końcowe. */
    function stillFrames() {
      var pre = mini.start.slice(), idx = mini.idx, second = miniBoard(d, S, cell, d.crop, 'board-after'), post, i, hogTo, out = {};
      if (o.rule === 'cat') { post = pre.slice(); var gr = second.board.soil, lane = d.crop[0] + d.at[0]; R.applyRules([{ kind: 'cat' }], post, gr, [{ kind: 'row', index: 0, cells: [] }], pre, { cat: { awake: true } });
        second.board.soil = gr; board.cat.reset(true, pre); second.board.cat.reset(false); }
      else if (o.rule === 'slide') { post = pre.slice(); d.steps.forEach(function (s) { if (s.slide) s.plant.forEach(function (p) { pre[idx(d.crop[0], p[1])] = COL[s.color]; post[idx(p[0] + s.slide, p[1])] = COL[s.color]; }); }); }
      else {
        st = pre;
        var x = d.steps.filter(function (s) { return s.cross; })[0], row = x ? x.cross[0] : d.steps.filter(function (s) { return s.clear !== undefined; })[0].clear;
        cellsOf(row).forEach(function (j) { pre[j] = null; }); if (x) for (i = d.crop[0]; i <= d.crop[1]; i++) pre[idx(i, x.cross[1])] = null;
        post = pre.slice();
        d.steps.forEach(function (s) {
          if (s.swirl) s.swirl.forEach(function (p) { post[idx(p[0], p[1])] = R.wheelNext(post[idx(p[0], p[1])]); });
          if (s.spread) post[idx(s.spread.to[0], s.spread.to[1])] = COL[s.spread.color];
          if (s.bees) for (var q = d.crop[0]; q <= d.crop[1]; q++) for (var w = 0; w < mini.n; w++) if (post[idx(q, w)] === COL[s.bees.color]) post[idx(q, w)] = null;
          if (s.harvest) around(s.harvest).forEach(function (j) { post[j] = null; });
          if (s.rule) { var ro = R.applyRules([{ kind: s.rule }], post, null, [{ kind: 'row', index: s.row + d.at[0], cells: cellsOf(s.row) }], pre, { hedgehog: d.hog === undefined ? null : d.hog + d.at[0], bullfinch: d.gil ? idx(d.gil[0], d.gil[1]) : null, sunray: s.row + d.at[0] }); hogTo = ro.hedgehog; out = ro; }
          if (s.turn) post = turnStep(post).after;
          if (s.ring) R.RING.forEach(function (j, n) { post[R.RING[(n + 1) % 12]] = pre[j]; });
          if (s.fall) for (var c = 0; c < mini.n; c++) for (var r = mini.n - 1, to = r; r >= 0; r--) { var a = idx(r, c), z = idx(to, c); if (post[a] && post[a] !== 'void') { if (z !== a) { post[z] = post[a]; post[a] = null; } to--; } }
        });
      }
      board.render(pre, {}); second.board.render(post, {});
      if (board.hog) { board.hog.reset(d.at[0] + d.hog); second.board.hog.reset(hogTo); }
      if (board.gil) { board.gil.up(); second.board.gil.reset(out.bullfinch); }
      if (board.sun) { board.sun.reset(out.sunray); second.board.sun.reset(out.sunray + 1); }
      if (board.globe) second.board.globe.turn(false);
      stage.classList.add('is-frames'); if (d.globe && (o.host.clientHeight || parseFloat(o.host.style.height)) < 600) stage.classList.add('is-side');
      stage.replaceChildren(h('div', { 'class': 'bg-demo-frames' }, h('figure', {}, mini.box, h('figcaption', {}, T.demo_frame_before)), h('i', { 'class': 'bg-demo-next', 'aria-hidden': 'true' }), h('figure', {}, second.box, h('figcaption', {}, T.demo_frame_after))));
      if (wheel) stage.append(wheel);
      caption.textContent = T['demo_' + o.rule + '_still']; btns.classList.add('is-on'); overlay.setAttribute('data-done', 'true');
    }
    return { el: overlay, close: close, replay: run };
  };
  /* o: { S, host, variant: 'start' (po pierwszym „Graj” albo „Losowy zakątek”) | 'help' (z „?”), still, onClose } */
  BG.gameExplanation = function (o) {
    /* Fokus wchodzi na przycisk (Escape zamyka) i wraca tam, skąd otwarto. */
    var start = o.variant === 'start', from = document.activeElement;
    var demo = BG.ruleDemo({ explain: true, S: o.S, host: o.host, cell: o.cell, variant: o.variant, still: o.still, closeLabel: start ? o.S.explain_start : o.S.explain_back,
      expected: start ? 'zamyka objaśnienie i prowadzi tam, dokąd prowadził stuknięty przycisk („Graj” albo „Losowy zakątek”); objaśnienie samo więcej się nie pokaże' : 'zamyka objaśnienie; wraca ekran startowy', onClose: function () { if (from && from.isConnected) from.focus({ preventScroll: true }); if (o.onClose) o.onClose(); } });
    if (o.page) demo.el.showPage(o.page);
    if (!o.still) demo.el.querySelector('.bg-actions .bg-btn').focus({ preventScroll: true });
    return demo;
  };
})();
