/* Bloomgrid r1-katalog — reguły gry (R-1, R-2). Czyste funkcje, bez DOM, czasu i sieci; oddzielone od widoku (S-1.2).
   Losowanie w prototypie używa ziarna z fixture (deterministyczne). */
(function () {
  'use strict';
  var N = 8;
  var COLORS = ['poppy', 'sun', 'leaf', 'drop', 'berry'];

  function shape(id, rows) {
    var cells = [];
    rows.forEach(function (r, y) { for (var x = 0; x < r.length; x++) if (r[x] === '#') cells.push([y, x]); });
    return { id: id, cells: cells, h: rows.length, w: Math.max.apply(null, rows.map(function (r) { return r.length; })) };
  }

  /* 37 kształtów z R-1.2; każda orientacja jest osobnym kształtem, bez obrotu i odbicia. */
  var SHAPES = [
    shape('single', ['#']),
    shape('line2-h', ['##']), shape('line2-v', ['#', '#']),
    shape('line3-h', ['###']), shape('line3-v', ['#', '#', '#']),
    shape('line4-h', ['####']), shape('line4-v', ['#', '#', '#', '#']),
    shape('line5-h', ['#####']), shape('line5-v', ['#', '#', '#', '#', '#']),
    shape('square2', ['##', '##']), shape('square3', ['###', '###', '###']),
    shape('rect-2x3', ['###', '###']), shape('rect-3x2', ['##', '##', '##']),
    shape('corner3-tl', ['##', '#.']), shape('corner3-tr', ['##', '.#']), shape('corner3-bl', ['#.', '##']), shape('corner3-br', ['.#', '##']),
    shape('l4-a', ['#.', '#.', '##']), shape('l4-b', ['###', '#..']), shape('l4-c', ['##', '.#', '.#']), shape('l4-d', ['..#', '###']),
    shape('j4-a', ['.#', '.#', '##']), shape('j4-b', ['#..', '###']), shape('j4-c', ['##', '#.', '#.']), shape('j4-d', ['###', '..#']),
    shape('t4-down', ['###', '.#.']), shape('t4-up', ['.#.', '###']), shape('t4-right', ['#.', '##', '#.']), shape('t4-left', ['.#', '##', '.#']),
    shape('s4-h', ['.##', '##.']), shape('s4-v', ['#.', '##', '.#']), shape('z4-h', ['##.', '.##']), shape('z4-v', ['.#', '##', '#.']),
    shape('corner5-tl', ['###', '#..', '#..']), shape('corner5-tr', ['###', '..#', '..#']), shape('corner5-bl', ['#..', '#..', '###']), shape('corner5-br', ['..#', '..#', '###'])
  ];
  var BY_ID = {};
  SHAPES.forEach(function (s) { BY_ID[s.id] = s; });

  /* r9: przeszkody poziomów — cegła (B), Kamień (K) i pęknięty Kamień (C) zajmują pole i liczą się do linii; pole spoza kształtu planszy (x)
     nie istnieje: nie przyjmuje klocka, nie należy do żadnej linii i nie jest „zajętym polem”. */
  var CODE = { '.': null, p: 'poppy', s: 'sun', l: 'leaf', d: 'drop', b: 'berry', B: 'brick', K: 'stone', C: 'stone-cracked', x: 'void' };
  var OBST = { brick: 1, stone: 1, 'stone-cracked': 1 };
  function isColor(v) { return COLORS.indexOf(v) >= 0; }
  function parseBoard(rows) {
    var b = []; for (var i = 0; i < N * N; i++) b.push(null);
    (rows || []).forEach(function (r, y) { for (var x = 0; x < N; x++) b[y * N + x] = CODE[r[x] || '.']; });
    return b;
  }

  function canPlace(board, sh, r, c) {
    if (r < 0 || c < 0 || r + sh.h > N || c + sh.w > N) return false;
    return sh.cells.every(function (p) { return board[(r + p[0]) * N + c + p[1]] === null; });
  }
  function fitsAnywhere(board, sh) {
    for (var r = 0; r <= N - sh.h; r++) for (var c = 0; c <= N - sh.w; c++) if (canPlace(board, sh, r, c)) return true;
    return false;
  }

  /* Skutek położenia bez zmiany planszy: zajmowane pola, linie do wyczyszczenia, linie jednego koloru (R-1.4, R-1.6, R-2.4). */
  function analyze(board, sh, color, r, c) {
    if (!canPlace(board, sh, r, c)) return null;
    var next = board.slice();
    var cells = sh.cells.map(function (p) { var i = (r + p[0]) * N + c + p[1]; next[i] = color; return i; });
    var lines = [], x, y;
    /* r9: linia to istniejące pola rzędu albo kolumny (pola „void” spoza kształtu pomijane); linia jest pełna, gdy wszystkie jej pola są zajęte. */
    var real = function (i) { return next[i] !== 'void'; };
    for (y = 0; y < N; y++) {
      var row = []; for (x = 0; x < N; x++) row.push(y * N + x);
      row = row.filter(real);
      if (row.length && row.every(function (i) { return next[i] !== null; })) lines.push({ kind: 'row', index: y, cells: row });
    }
    for (x = 0; x < N; x++) {
      var col = []; for (y = 0; y < N; y++) col.push(y * N + x);
      col = col.filter(real);
      if (col.length && col.every(function (i) { return next[i] !== null; })) lines.push({ kind: 'col', index: x, cells: col });
    }
    lines.forEach(function (l) { l.mono = isColor(next[l.cells[0]]) && l.cells.every(function (i) { return next[i] === next[l.cells[0]]; }); });
    return { cells: cells, lines: lines, next: next };
  }

  /* r7.4 (Q394–Q402, punktacja aplikacji od 2026-11-20; R-2.1–R-2.4, R-2.10, R-2.11, R-2.13): jednostka X = 80.
     Położenie klocka bez zbicia linii daje 0 punktów. k linii naraz daje X·3^(k−1) (80, 240, 720, 2160, 6480, 19 440). Każda linia jednego
     koloru („Kolorowa rabata”) +9X (720). Kropelki (r7.3, Q355–Q362): ruch, który czyści L linii, daje L − 1 kropelek; każde 3 kropelki
     = „Pełne podlanie” +6X (480), nadmiar przechodzi dalej. Pusta grządka (plansza pusta po ruchu z linią): gra klasyczna
     max(12X, 6X × poziom sprzed ruchu), wyzwanie dnia 25X (2000). Poziom = 1 + ⌊wynik / 10X⌋ (co 800 punktów). */
  var X = 80;
  /* r9.5 (rezygnacja z punktów, decyzja Tomasza 2026-12-11): wynik to liczba kwiatów, które zakwitły — 1 kwiat na każde pole
     wyczyszczonej linii (pole na skrzyżowaniu raz), bez mnożników i premii (Kolorowa rabata, Pusta grządka i Pełne podlanie nie dodają
     kwiatów). Rozbicie punktowe z score() zostaje tylko do rozpoznania kart (mono, empty, kropelki). Dane w fixtures przeliczone regułą
     kwiaty = round(punkty / 10). */
  function score(cellsPlaced, lines, drops, empty) {
    var k = lines.length, base = k ? X * Math.pow(3, k - 1) : 0, mono = 0;
    lines.forEach(function (l) { if (l.mono) mono += 9 * X; });
    var gain = Math.max(0, k - 1), sum = (drops || 0) + gain, full = Math.floor(sum / 3), bonus = 6 * X * full, em = k ? (empty || 0) : 0;
    return { place: 0, lines: base, mono: mono, full: bonus, fullCount: full, empty: em, dropsGain: gain, dropsBefore: drops || 0, total: base + mono + bonus + em, dropsAfter: sum % 3, cleared: k };
  }

  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  /* R-1.3: kształt i kolor losowane równomiernie i niezależnie; bez gwarancji zmieszczenia. */
  function deal(next) {
    return [0, 1, 2].map(function () { return { shape: SHAPES[Math.floor(next() * SHAPES.length)].id, color: COLORS[Math.floor(next() * COLORS.length)] }; });
  }

  /* r8, trójka uzupełniana od razu (Q429): nowy klocek losowany jak w R-1.3, ale tak, żeby gdzieś się mieścił, jeśli to możliwe. */
  function dealFitting(board, next) {
    for (var k = 0; k < 40; k++) {
      var p = { shape: SHAPES[Math.floor(next() * SHAPES.length)].id, color: COLORS[Math.floor(next() * COLORS.length)] };
      if (fitsAnywhere(board, BY_ID[p.shape])) return p;
    }
    return { shape: 'single', color: COLORS[Math.floor(next() * COLORS.length)] };
  }
  /* r8, Konewka (Q425, korekta Tomasza 2026-11-28): jedna Konewka czyści jedno wybrane zajęte pole; bez punktów i kropelek. */
  var CANS_MAX = 3, CAN_CELLS = 1;
  function waterCell(state, i) {
    if (state.board[i] === null || !isColor(state.board[i])) return null; /* r9: Konewka podlewa tylko kafel kwiatu (nie cegłę ani Kamień) */
    var board = state.board.slice(), color = board[i]; board[i] = null;
    var s2 = Object.assign({}, state, { board: board });
    if (state.bullfinch === i) s2.bullfinch = bullfinchNext(board, i); /* r14: Konewka nie uruchamia Gila, ale Gil przelatuje na następny kwiat; światło stoi */
    s2.over = isOver(board, state.tray) && !(state.cans > 0);
    return { state: s2, cell: i, color: color };
  }

  function isOver(board, tray) {
    if (!tray.some(function (p) { return p; })) return false;
    var left = tray.filter(function (p) { return p; });
    return left.length > 0 && !left.some(function (p) { return fitsAnywhere(board, BY_ID[p.shape]); });
  }

  /* Ruch: kładzie klocek ze slotu, czyści linie, liczy punkty, po trzech położeniach dobiera trójkę (R-1.1), sprawdza koniec (R-1.7). */
  function play(state, slot, r, c, next, opts) {
    var p = state.tray[slot];
    if (!p) return null;
    var ld = opts && opts.levelN ? levelData(opts.levelN) : null, sh = BY_ID[p.shape], dir = slideDir(ld), end = dir ? slideEnd(state.board, sh, r, c, dir) : { r: r, c: c };
    var a = analyze(state.board, sh, p.color, end.r, end.c);
    if (!a) return null;
    var board = a.next.slice(), cleared = {};
    a.lines.forEach(function (l) { l.cells.forEach(function (i) { cleared[i] = true; }); });
    /* r9: wyczyszczona linia kruszy cegłę i pęknięty Kamień (pole wolne), cały Kamień pęka (pole dalej zajęte); ziemia pod każdym polem linii
       zielenieje na stałe; kafle kwiatów liczą się do celu koloru. */
    var crumbled = [], cracked = [], greened = [], colorCount = {};
    Object.keys(cleared).forEach(function (k) {
      var i = +k, v = board[i];
      if (v === 'stone') { board[i] = 'stone-cracked'; cracked.push(i); }
      else { if (OBST[v]) crumbled.push(i); if (isColor(v)) colorCount[v] = (colorCount[v] || 0) + 1; board[i] = null; }
    });
    var ground = state.ground ? state.ground.slice() : null;
    if (ground) Object.keys(cleared).forEach(function (k) { if (ground[+k] === 'soil') { ground[+k] = 'grass'; greened.push(+k); } });
    var isEmpty = a.lines.length > 0 && board.every(function (x) { return x === null || x === 'void'; });
    var pts = score(sh.cells.length, a.lines, state.drops, isEmpty ? 12 * X : 0);
    var tray = state.tray.slice(); tray[slot] = null;
    var dealt = false, dealtSlot = null;
    /* r8 (Q425, korekta Tomasza 2026-11-28): Pełne podlanie daje Konewkę zamiast +6X; zapas najwyżej CANS_MAX. */
    var cans = state.cans || 0, cansGain = 0, emptyCan = 0;
    /* r9.9.14 (Reprezentant 2026-12-16): Pusta grządka daje +1 Konewkę we wszystkich trybach, zapas najwyżej CANS_MAX (przy 3 nic). */
    if (opts && opts.cans && isEmpty && cans < CANS_MAX) { emptyCan = 1; cans += 1; }
    if (opts && opts.cans) { pts.total -= pts.full; pts.full = 0; cansGain = Math.min(pts.fullCount, CANS_MAX - cans); cans += cansGain; }
    /* r9: worek nasion (state.bag = { size, placed }) — klocek ze slotu wraca do trójki tylko, gdy w worku zostało nasiono poza trójką. */
    var bag = state.bag ? { size: state.bag.size, placed: state.bag.placed + 1 } : null;
    var inTray = tray.filter(function (t) { return t; }).length;
    if (bag && bag.size && bag.placed + inTray >= bag.size) { /* worek pusty: miejsce w trójce zostaje puste */ }
    else if (opts && opts.refill) { tray[slot] = deal(next)[0]; dealtSlot = slot; } /* Q451: bez gwarancji zmieszczenia (z gwarancją gra nie miała końca) */
    else if (tray.every(function (t) { return !t; })) { tray = deal(next); dealt = true; }
    /* r9.5: przyrost wyniku = kwiaty (pola wyczyszczonych linii, skrzyżowanie raz); pts.points zachowuje dawną sumę tylko dla zgodności. */
    pts.points = pts.total; pts.flowers = Object.keys(cleared).length; pts.total = pts.flowers; pts.emptyBoard = isEmpty;
    var s2 = { board: board, tray: tray, score: Math.min(9999999, state.score + pts.total), drops: pts.dropsAfter, cans: cans };
    if (ground) s2.ground = ground;
    if (bag) s2.bag = bag;
    ['hedgehog', 'bullfinch', 'sunray', 'cat'].forEach(function (k) { if (state[k] !== undefined) s2[k] = state[k]; }); /* r13: rząd Jeża, r14: pole Gila i oświetlony rząd należą do próby */
    if (state.goal) { s2.goal = state.goal; s2.got = addGot(state.got, greened.length, colorCount); }
    /* r10 (etap 2, Q-N4-45…47, Tomasz 2026-12-17 „dokladnie tak”): zasada poziomu po zbiciu linii — Wir (ogród 3) albo Opadanie (ogród 4). */
    var ruleOut = null;
    if (ld && (ld.rule || ld.rules) && a.lines.length) {
      ruleOut = ld.rules ? applyRules(ld.rules, board, s2.ground || null, a.lines, a.next, state, goalColors(ld)) : applyRule(ld.rule, board, s2.ground || null, a.lines, goalColors(ld));
      if (state.hedgehog != null) s2.hedgehog = ruleOut.hedgehog;
      if (state.bullfinch !== undefined && ld.rules) s2.bullfinch = ruleOut.bullfinch;
      if (ruleOut.flowers) { s2.score = Math.min(9999999, s2.score + ruleOut.flowers); pts.flowers += ruleOut.flowers; pts.total = pts.flowers; }
      if (state.cat && ld.rules) s2.cat = ruleOut.cat; /* r36 */
      if (state.goal) s2.got = addGot(s2.got, ruleOut.greened - (ruleOut.dried || 0), ruleOut.colorCount);
      if (ruleOut.lines) { /* linie łańcucha liczą się do Podlewania jak kolejne linie tego samego ruchu (Reprezentant 2026-12-17) */
        var dsum = (s2.drops || 0) + ruleOut.lines, dfull = Math.floor(dsum / 3);
        if (opts && opts.cans) { var cg = Math.min(dfull, CANS_MAX - s2.cans); s2.cans += cg; cansGain += cg; }
        pts.dropsGain += ruleOut.lines; pts.fullCount += dfull; s2.drops = dsum % 3; pts.dropsAfter = s2.drops;
      }
    }
    /* r14: Gil, który czekał na ramie, siada na pierwszym kwiecie; światło schodzi o rząd po każdej posadzonej sadzonce, po wszystkich skutkach ruchu. */
    var gil = null, light = null;
    if (state.bullfinch !== undefined && s2.bullfinch == null) { s2.bullfinch = bullfinchNext(board, null); if (s2.bullfinch != null) gil = { from: null, to: s2.bullfinch }; }
    if (state.sunray != null) { s2.sunray = hedgehogNext(board, state.sunray); light = { from: state.sunray, to: s2.sunray }; }
    s2.over = isOver(board, tray) && !(opts && opts.cans && cans > 0);
    pts.cansGain = cansGain; pts.emptyCan = emptyCan;
    return { state: s2, move: { cells: a.cells, lines: a.lines, clearedCells: Object.keys(cleared).map(Number), points: pts, dealt: dealt, dealtSlot: dealtSlot, placedBoard: a.next, crumbled: crumbled, cracked: cracked, greened: greened, rule: ruleOut, gil: gil, light: light, slide: dir && (end.r !== r || end.c !== c) ? { from: { r: r, c: c }, to: end } : null } };
  }

  /* ===== r10: zasady etapu 2 (Q-N4-45…47; warunki Reprezentanta 2026-12-17) =====
     Wir (ogród 3 „Staw z liliami”): po zbiciu linii każdy kafel kwiatu w rzędach albo kolumnach sąsiadujących ze zbitą linią (poza polami
     zbitych linii) przechodzi na następny kolor koła poppy → sun → leaf → drop → berry → poppy (kolor razem z kształtem kwiatu); stały kierunek,
     bez losowania; kafel przy dwóch liniach zmienia się raz. Cegły, Kamienie i ziemia bez zmian. Wir nie zbija linii (zmiana koloru nie zmienia
     zajętości pól). r14.1 (Tomasz 2026-12-25): Wir omija kwiaty w kolorach celu poziomu (kept). Opadanie (ogród 4 „Szklarnia o zmroku”): tylko po zbiciu rzędu kafle nad zwolnionym polem osuwają się w kolumnie do
     najniższego zwolnionego pola rzędu; cegły, Kamienie i pola spoza kształtu stoją i zatrzymują kafle nad sobą; ziemia (warstwa terenu) stoi.
     Po osunięciu gra znów sprawdza linie: pełne linie zbija jak zwykle (ogniwo łańcucha), a zbite rzędy znów dają Opadanie (najwyżej 8 ogniw). */
  var WHEEL = ['poppy', 'sun', 'leaf', 'drop', 'berry'];
  function wheelNext(c) { return WHEEL[(WHEEL.indexOf(c) + 1) % WHEEL.length]; }
  function goalColors(ld) { return (ld && ld.goal && ld.goal.colors) || {}; }
  function swirl(board, lines, kept) {
    var cl = {}, hit = {}; kept = kept || {};
    lines.forEach(function (l) { l.cells.forEach(function (i) { cl[i] = true; }); });
    lines.forEach(function (l) {
      [l.index - 1, l.index + 1].forEach(function (k) {
        if (k < 0 || k >= N) return;
        for (var t = 0; t < N; t++) { var i = l.kind === 'row' ? k * N + t : t * N + k; if (!cl[i] && isColor(board[i]) && !kept[board[i]] && !hit[i]) hit[i] = { kind: l.kind, index: k }; }
      });
    });
    return Object.keys(hit).map(Number).sort(function (a, b) { return a - b; }).map(function (i) { var f = board[i], to = wheelNext(f); board[i] = to; return { i: i, from: f, to: to, line: hit[i] }; });
  }
  /* r14.2 (Tomasz 2026-12-25): po zakwitnięciu rzędu wszystkie kwiaty spadają na dno swojej kolumny albo do najbliższej przeszkody. */
  function fall(board, freedRows) {
    var moves = [];
    if (!Object.keys(freedRows).length) return moves;
    for (var x = 0; x < N; x++) {
      var y = N - 1;
      while (y >= 0) {
        var end = y;
        while (y >= 0 && !(OBST[board[y * N + x]] || board[y * N + x] === 'void')) y--;
        var top = y + 1, low = end, r;
        if (low >= top) {
          var tiles = [];
          for (r = low; r >= top; r--) if (board[r * N + x] !== null) tiles.push({ r: r, v: board[r * N + x] });
          for (r = top; r <= low; r++) board[r * N + x] = null;
          tiles.forEach(function (t, k) { var to = low - k; board[to * N + x] = t.v; if (to !== t.r) moves.push({ from: t.r * N + x, to: to * N + x, v: t.v, rows: to - t.r }); });
        }
        y--;
      }
    }
    return moves;
  }
  function fullLines(board) {
    var lines = [], x, y, real = function (i) { return board[i] !== 'void'; };
    for (y = 0; y < N; y++) { var row = []; for (x = 0; x < N; x++) row.push(y * N + x); row = row.filter(real); if (row.length && row.every(function (i) { return board[i] !== null; })) lines.push({ kind: 'row', index: y, cells: row }); }
    for (x = 0; x < N; x++) { var col = []; for (y = 0; y < N; y++) col.push(y * N + x); col = col.filter(real); if (col.length && col.every(function (i) { return board[i] !== null; })) lines.push({ kind: 'col', index: x, cells: col }); }
    lines.forEach(function (l) { l.mono = isColor(board[l.cells[0]]) && l.cells.every(function (i) { return board[i] === board[l.cells[0]]; }); });
    return lines;
  }
  function applyRule(rule, board, ground, lines, kept) {
    var out = { rule: rule, swirl: [], chain: [], flowers: 0, lines: 0, greened: 0, colorCount: {} };
    if (rule === 'swirl') { out.swirl = swirl(board, lines, kept); return out; }
    if (rule !== 'fall') return out;
    var freed = {}; lines.forEach(function (l) { if (l.kind === 'row') freed[l.index] = true; });
    for (var link = 0; link < 8 && Object.keys(freed).length; link++) {
      var before = board.slice(), moves = fall(board, freed);
      var ls = moves.length ? fullLines(board) : [];
      var step = { moves: moves, boardBefore: before, boardFallen: board.slice(), lines: ls, clearedCells: [], crumbled: [], cracked: [], greened: [] };
      freed = {};
      if (ls.length) {
        var cl = {}; ls.forEach(function (l) { l.cells.forEach(function (i) { cl[i] = true; }); if (l.kind === 'row') freed[l.index] = true; });
        Object.keys(cl).forEach(function (k) {
          var i = +k, v = board[i];
          if (v === 'stone') { board[i] = 'stone-cracked'; step.cracked.push(i); }
          else { if (OBST[v]) step.crumbled.push(i); if (isColor(v)) out.colorCount[v] = (out.colorCount[v] || 0) + 1; board[i] = null; }
          if (ground && ground[i] === 'soil') { ground[i] = 'grass'; step.greened.push(i); }
        });
        step.clearedCells = Object.keys(cl).map(Number);
        out.flowers += step.clearedCells.length; out.lines += ls.length; out.greened += step.greened.length;
      }
      step.boardAfter = board.slice();
      if (moves.length) out.chain.push(step);
    }
    return out;
  }

  /* ===== r11: zasady krain 2–4 (Q-N4-100…105, tmp/n4/plan-11-80/propozycja.md sekcje 2–3) =====
     Poziom ma `rules`: 0–2 zasady { kind, direction? }. Kolejność ogniwa (Reprezentant 2026-12-24): Zbiór → Pszczoły → Jeż → Promień → Gil → Wir
     → Rozsiew → Krąg → Grabie → Opadanie → Śnieżna kula → sprawdzenie linii; pełna linia to następne ogniwo (najwyżej 8). Dodatkowe zakwitnięcie działa na polu jak rabata, ale nie
     jest linią. Zbiór bierze tylko pola spoza linii ogniwa, więc Kamień dostaje najwyżej jedno uderzenie w ogniwie. Zasada, która niczego by nie zmieniła,
     nie daje kroku; Jeż daje go zawsze, bo zawsze się przesuwa, a Gil, gdy zakwitł jego kwiat. Tak samo jak Zbiór działają Promień i Gil: jedno pole dostaje
     najwyżej jedno uderzenie w ogniwie. Po całym ruchu światło schodzi o rząd (play). Bez losowania.
     Wynik: steps — kolejne kroki do pokazania { kind, before, after, … }; plansza i ziemia zmieniane w miejscu. */
  var STEP = { down: [1, 0], up: [-1, 0], left: [0, -1], right: [0, 1] }, RULE_ORDER = ['harvest', 'bees', 'hedgehog', 'sunray', 'bullfinch', 'swirl', 'spread', 'ring', 'rake', 'fall', 'globe', 'cat'];
  var RING = [[2, 2], [2, 3], [2, 4], [2, 5], [3, 5], [4, 5], [5, 5], [5, 4], [5, 3], [5, 2], [4, 2], [3, 2]].map(function (p) { return p[0] * N + p[1]; });
  function slideDir(ld) { var s = ld && ld.rules && ld.rules.filter(function (r) { return r.kind === 'slide'; })[0]; return s ? s.direction : null; }
  /* Ślizg (r12, Tomasz 2026-12-23): sadzonka, która zamyka linię tam, gdzie ją położono, zostaje; inna zjeżdża w kierunku lodu, aż na coś trafi. */
  function slideEnd(board, sh, r, c, dir) {
    var d = STEP[dir]; if (!canPlace(board, sh, r, c)) return { r: r, c: c };
    if (analyze(board, sh, 'poppy', r, c).lines.length) return { r: r, c: c };
    while (canPlace(board, sh, r + d[0], c + d[1])) { r += d[0]; c += d[1]; }
    return { r: r, c: c };
  }
  function near(i) { var y = Math.floor(i / N), x = i % N, o = []; if (y) o.push(i - N); if (y < N - 1) o.push(i + N); if (x) o.push(i - 1); if (x < N - 1) o.push(i + 1); return o; }
  function uniq(a) { var m = {}; a.forEach(function (i) { m[i] = true; }); return Object.keys(m).map(Number); }
  /* Zbiór: pola 3×3 wokół każdego skrzyżowania zbitego rzędu i kolumny, które nie należą do zbitych linii (r13: przy jednym skrzyżowaniu cztery po skosie). */
  function harvestCells(lines, lineCells) {
    var rows = lines.filter(function (l) { return l.kind === 'row'; }), cols = lines.filter(function (l) { return l.kind === 'col'; }), out = [], at = [], inLine = {};
    lineCells.forEach(function (i) { inLine[i] = true; });
    rows.forEach(function (r) { cols.forEach(function (c) { at.push(r.index * N + c.index);
      for (var y = Math.max(0, r.index - 1); y <= Math.min(N - 1, r.index + 1); y++) for (var x = Math.max(0, c.index - 1); x <= Math.min(N - 1, c.index + 1); x++) if (!inLine[y * N + x]) out.push(y * N + x); }); });
    return { cells: uniq(out), at: at };
  }
  /* r13 Jeż: stoi przy jednym rzędzie, po rabacie zbiera trzy pierwsze kwiaty od lewej ze swojego rzędu i przechodzi do następnego rzędu kształtu
     (z ostatniego do pierwszego). Omija puste pola i przeszkody bez uderzenia; pusty rząd: nic nie zbiera i idzie dalej. */
  function rowExists(board, r) { for (var x = 0; x < N; x++) if (board[r * N + x] !== 'void') return true; return false; }
  function hedgehogNext(board, r) { for (var k = 1; k <= N; k++) if (rowExists(board, (r + k) % N)) return (r + k) % N; return r; }
  function hedgehogCells(board, r) { var out = []; for (var x = 0; x < N && out.length < 3; x++) if (isColor(board[r * N + x])) out.push(r * N + x); return out; }
  /* r14 Gil: siedzi na jednym kwiecie (pole 0–63; null — nie ma żadnego kwiatu, czeka na ramie). Gdy ten kwiat zakwitnie, zakwita wszystko na ośmiu polach
     dookoła, a Gil siada na następnym kwiecie w kolejności czytania; po ostatnim wraca na początek planszy. */
  function bullfinchNext(board, at) { for (var s = at == null ? -1 : at, k = 1; k <= N * N; k++) { var i = (s + k) % (N * N); if (isColor(board[i])) return i; } return null; }
  function around(i) { var y = Math.floor(i / N), x = i % N, o = []; for (var r = y - 1; r <= y + 1; r++) for (var c = x - 1; c <= x + 1; c++) if (r >= 0 && r < N && c >= 0 && c < N && (r !== y || c !== x)) o.push(r * N + c); return o; }
  /* r14 Śnieżna kula: ćwierć obrotu w prawo — pole (r, c) przechodzi na (c, 7 − r), razem z ziemią i przeszkodami. Tylko plansza 8×8 bez pól poza kształtem. */
  function turned(i) { return (i % N) * N + N - 1 - Math.floor(i / N); }
  function turnAll(a) { var was = a.slice(); was.forEach(function (v, i) { a[turned(i)] = v; }); }
  /* r14: co zmieni się po ruchu z podglądu (a — wynik analyze): gdzie usiądzie Gil (null — nigdzie nie poleci). Ta sama reguła co w ruchu. */
  function previewGil(state, a, ld) {
    if (state.bullfinch === undefined || !a) return null;
    var b = a.next.slice(), g = state.ground ? state.ground.slice() : null, to = state.bullfinch, hit = {};
    a.lines.forEach(function (l) { l.cells.forEach(function (i) { hit[i] = true; }); });
    Object.keys(hit).forEach(function (k) { b[+k] = b[+k] === 'stone' ? 'stone-cracked' : null; if (g && g[+k] === 'soil') g[+k] = 'grass'; });
    if (a.lines.length) to = applyRules(ld.rules, b, g, a.lines, a.next, state, goalColors(ld)).bullfinch;
    if (to == null) to = bullfinchNext(b, null);
    return to === state.bullfinch ? null : to;
  }
  /* r13 Grabie: po zbitym rzędzie kwiaty z rzędu nad nim i pod nim zsuwają się w lewo, do krawędzi albo do przeszkody, bez zmiany kolejności; rząd między
     dwoma zbitymi zsuwa się raz, sama kolumna niczego nie rusza, ziemia stoi. */
  function rake(board, lines) {
    var hit = {}, rows = {}, moves = [];
    lines.forEach(function (l) { if (l.kind === 'row') hit[l.index] = true; });
    Object.keys(hit).forEach(function (r) { [+r - 1, +r + 1].forEach(function (k) { if (k >= 0 && k < N && !hit[k]) rows[k] = true; }); });
    Object.keys(rows).forEach(function (r) {
      for (var x = 0, to = 0; x < N; x++) {
        var i = r * N + x, v = board[i];
        if (v === 'void' || OBST[v]) { to = x + 1; continue; }
        if (v === null) continue;
        if (to !== x) { board[r * N + to] = v; board[i] = null; moves.push({ from: i, to: r * N + to, v: v }); }
        to++;
      }
    });
    return { rows: Object.keys(hit).map(Number), moves: moves };
  }
  function spreadCells(board) {
    var out = [];
    for (var i = 0; i < N * N; i++) {
      if (board[i] !== null) continue;
      var y = Math.floor(i / N), x = i % N;
      var h = x > 0 && x < N - 1 && isColor(board[i - 1]) && board[i - 1] === board[i + 1] ? board[i - 1] : null;
      var v = y > 0 && y < N - 1 && isColor(board[i - N]) && board[i - N] === board[i + N] ? board[i - N] : null;
      if ((h || v) && !(h && v && h !== v)) out.push({ i: i, v: h || v, from: (h ? [i - 1, i + 1] : []).concat(v ? [i - N, i + N] : []) });
    }
    return out;
  }
  /* r12.3 Pszczoły (Tomasz 2026-12-24, Reprezentant): kolor z co najmniej 4 kwiatami w jednej zbitej linii wzywa pszczoły do wszystkich kwiatów tego koloru
     poza zbitymi liniami. was — plansza sprzed zbicia; from — pole linii tego koloru najbliżej celu, z którego leci pszczoła. */
  function beesCells(board, was, lines) {
    var from = {}, out = [];
    lines.forEach(function (l) { var by = {}; l.cells.forEach(function (i) { if (isColor(was[i])) (by[was[i]] = by[was[i]] || []).push(i); }); Object.keys(by).forEach(function (v) { if (by[v].length >= 4) from[v] = uniq((from[v] || []).concat(by[v])); }); });
    var far = function (a, b) { return Math.abs(Math.floor(a / N) - Math.floor(b / N)) + Math.abs(a % N - b % N); };
    board.forEach(function (v, i) { if (from[v]) out.push({ i: i, v: v, from: from[v].slice().sort(function (a, b) { return far(a, i) - far(b, i) || a - b; })[0] }); });
    return out;
  }
  /* r36 Psocący kot (Tomasz 2026-12-29): zbicie budzi kota, a następne to psota: kot przechodzi przez najpełniejszy rząd planszy po zbiciu (remis: wyższy), od prawej do lewej.
     Każdy kwiat rzędu spada na najbliższe wolne pole swojej kolumny (remis: pod rzędem; bez wolnego pola zostaje), a ożywione pola rzędu znów wysychają. Potem kot śpi. */
  function fullestRow(board) { var best = 0, most = -1; for (var r = 0; r < N; r++) { var n = 0; for (var c = 0; c < N; c++) if (isColor(board[r * N + c])) n++; if (n > most) { most = n; best = r; } } return best; }
  function catMoves(board, row) {
    var out = [];
    for (var c = N - 1; c >= 0; c--) { var i = row * N + c, to = null; if (!isColor(board[i])) continue;
      for (var d = 1; d < N && to === null; d++) { if (row + d < N && board[i + d * N] === null) to = i + d * N; else if (row - d >= 0 && board[i - d * N] === null) to = i - d * N; }
      if (to !== null) out.push({ from: i, to: to, v: board[i] }); }
    return out;
  }
  /* placed — plansza sprzed zbicia; marks — miejsca zasad przed ruchem: hedgehog (rząd Jeża), bullfinch (pole Gila), sunray (oświetlony rząd). */
  function applyRules(rules, board, ground, lines, placed, marks, kept) {
    marks = marks || {};
    var was = placed || board;
    var on = {}, out = { rules: rules, swirl: [], chain: [], steps: [], flowers: 0, lines: 0, greened: 0, dried: 0, colorCount: {}, hedgehog: marks.hedgehog, bullfinch: marks.bullfinch, sunray: marks.sunray, cat: marks.cat };
    rules.forEach(function (r) { on[r.kind] = true; });
    function bloomAt(step, cells) {
      step.cleared = []; step.crumbled = []; step.cracked = []; step.greened = [];
      cells.forEach(function (i) {
        var v = board[i]; if (v === 'void') return;
        if (v === 'stone') { board[i] = 'stone-cracked'; step.cracked.push(i); }
        else if (OBST[v]) { board[i] = null; step.crumbled.push(i); }
        else if (isColor(v)) { board[i] = null; step.cleared.push(i); out.colorCount[v] = (out.colorCount[v] || 0) + 1; out.flowers++; }
        if (ground && ground[i] === 'soil') { ground[i] = 'grass'; step.greened.push(i); }
      });
    }
    function push(step, fn) { step.before = board.slice(); fn(step); step.after = board.slice(); out.steps.push(step); }
    /* pola, na których w tym ogniwie jeszcze nic nie zakwitło, a mają kwiat, przeszkodę albo ziemię */
    function fresh(cells, struck) { return cells.filter(function (i) { return !struck[i] && board[i] !== 'void' && (board[i] !== null || (ground && ground[i] === 'soil')); }); }
    for (var link = 0; link < 8 && lines.length; link++) {
      var struck = {};
      var now = lines, lineCells = uniq([].concat.apply([], now.map(function (l) { return l.cells; })));
      lineCells.forEach(function (i) { struck[i] = true; });
      RULE_ORDER.forEach(function (kind) {
        if (!on[kind]) return;
        if (kind === 'harvest') { var hc = harvestCells(now, lineCells), some3 = hc.cells.some(function (i) { return board[i] !== 'void' && (board[i] !== null || (ground && ground[i] === 'soil')); }); if (some3) push({ kind: kind, link: link, at: hc.at }, function (s) { bloomAt(s, hc.cells); }); }
        if (kind === 'bees') { var bs = beesCells(board, was, now); if (bs.length) push({ kind: kind, link: link, bees: bs }, function (s) { bloomAt(s, bs.map(function (b) { return b.i; })); }); }
        if (kind === 'hedgehog') { var row = out.hedgehog, nx = hedgehogNext(board, row); push({ kind: kind, link: link, row: row, next: nx }, function (s) { bloomAt(s, hedgehogCells(board, row)); }); out.hedgehog = nx; }
        if (kind === 'sunray' && now.some(function (l) { return l.kind === 'row' && l.index === out.sunray; })) {
          var beside = [out.sunray - 1, out.sunray + 1].filter(function (y) { return y >= 0 && y < N; }), lit = fresh([].concat.apply([], beside.map(function (y) { var o = []; for (var x = 0; x < N; x++) o.push(y * N + x); return o; })), struck);
          if (lit.length) push({ kind: kind, link: link, row: out.sunray, rows: beside }, function (s) { bloomAt(s, lit); }); lit.forEach(function (i) { struck[i] = true; }); }
        if (kind === 'bullfinch' && out.bullfinch != null && !isColor(board[out.bullfinch])) {
          var from = out.bullfinch, by = fresh(around(from), struck); push({ kind: kind, link: link, from: from }, function (s) { bloomAt(s, by); s.to = bullfinchNext(board, from); out.bullfinch = s.to; }); by.forEach(function (i) { struck[i] = true; }); }
        if (kind === 'swirl') { var b0 = board.slice(), sw = swirl(board, now, kept); if (sw.length) out.steps.push({ kind: kind, link: link, swirl: sw, before: b0, after: board.slice() }); }
        if (kind === 'spread') { var sp = spreadCells(board); if (sp.length) push({ kind: kind, link: link, seeds: sp }, function () { sp.forEach(function (c) { board[c.i] = c.v; }); }); }
        if (kind === 'ring') { var moves = RING.map(function (i, k) { return { from: i, to: RING[(k + 1) % RING.length], v: board[i] }; }), some = moves.filter(function (m) { return m.v !== null; });
          if (some.length) push({ kind: kind, link: link, moves: some }, function () { moves.forEach(function (m) { board[m.to] = m.v; }); }); }
        if (kind === 'rake') { var b2 = board.slice(), rk = rake(board, now); if (rk.moves.length) out.steps.push({ kind: kind, link: link, rows: rk.rows, moves: rk.moves, before: b2, after: board.slice() }); }
        if (kind === 'globe' && board.some(function (v, i) { return v !== null || (ground && ground[i]); })) push({ kind: kind, link: link, groundBefore: ground ? ground.slice() : null }, function (s) { turnAll(board); if (ground) turnAll(ground); s.groundAfter = ground ? ground.slice() : null; });
        if (kind === 'cat' && link === 0 && marks.cat) {
          var won = ground && ground.indexOf('soil') < 0; /* ostatnia ziemia ożyła: wygrana bez psoty */
          if (!marks.cat.awake) out.cat = { awake: !won };
          else if (!won) { out.cat = { awake: false }; var lane = fullestRow(board);
            push({ kind: kind, link: link, row: lane, moves: catMoves(board, lane), dried: [], cleared: [], crumbled: [], cracked: [], greened: [], groundBefore: ground ? ground.slice() : null }, function (s) {
              s.moves.forEach(function (m) { board[m.from] = null; board[m.to] = m.v; });
              if (ground) for (var x = N - 1; x >= 0; x--) if (ground[lane * N + x] === 'grass') { ground[lane * N + x] = 'soil'; s.dried.push(lane * N + x); }
              s.groundAfter = ground ? ground.slice() : null; out.dried += s.dried.length; }); } }
        if (kind === 'fall') { var freed = {}; now.forEach(function (l) { if (l.kind === 'row') freed[l.index] = true; }); var b1 = board.slice(), fm = Object.keys(freed).length ? fall(board, freed) : [];
          if (fm.length) out.steps.push({ kind: kind, link: link, moves: fm, before: b1, after: board.slice() }); }
      });
      lines = fullLines(board); was = board.slice();
      if (lines.length) { out.lines += lines.length; push({ kind: 'line', link: link + 1, lines: lines }, function (s) { bloomAt(s, uniq([].concat.apply([], lines.map(function (l) { return l.cells; })))); }); }
    }
    out.greened = out.steps.reduce(function (n, s) { return n + (s.greened ? s.greened.length : 0); }, 0);
    return out;
  }

  /* ===== r9: poziomy z celem, etap 1 (poziomy 1–10; Reprezentant produktu 2026-12-11, Q-N4-1…Q-N4-10) =====
     Cel: green (zazieleń n pól ziemi), color (zbierz n kafli koloru; kilka kolorów naraz), empty (Pusta grządka: zdejmij wszystkie kafle).
     Plansza poziomu jest stała; klocki losowe przy każdej próbie (ziarno próby). Worek nasion = liczba klocków próby (z pierwszą trójką);
     poziom 1 bez worka. Ocena 1–3 kwiaty z nasion, które zostały w worku: 3 przy ≥ 40% worka, 2 przy ≥ 20%, inaczej 1; poziom 1 zawsze 3. */
  function addGot(got, green, colors) {
    var g = { green: ((got && got.green) || 0) + green, colors: {} };
    COLORS.forEach(function (c) { var v = ((got && got.colors && got.colors[c]) || 0) + (colors[c] || 0); if (v) g.colors[c] = v; });
    return g;
  }
  function lv(n, role, goal, bag, ground, board, extra) { return Object.assign({ n: n, role: role, goal: goal, bag: bag, ground: ground, board: board }, extra || {}); }
  var E8 = ['........', '........', '........', '........', '........', '........', '........', '........'];
  var FLOWER_VOID = ['xx....xx', 'x......x', '........', '........', '........', '........', 'x......x', 'xx....xx'];
  /* r9.9.6 (Reprezentant 2026-12-15, BLG-119 Q3): worki poziomów 2, 4, 7, 8, 9 równe aplikacji po strojeniu (R-9.18, BLG-135/136): 60, 54, 47, 26, 46. */
  /* r9.9.15 (Reprezentant 2026-12-16, strojenie BLG-147 na bocie dążącym do celu): worki 2→19, 3→12, 4→26, 5→13 (r10.6: 20 po zmianie układu), 6→27, 7→33, 8→26, 9→22, 10→13 — te same liczby co aplikacja. */
  var RS = 'ssssssss';
  var LEVELS = [
    lv(1, 'intro', { kind: 'green', n: 28 }, 0, ['..s..s..', '..s..s..', 'ssssssss', '..s..s..', '..s..s..', 'ssssssss', '..s..s..', '..s..s..'], ['........', '........', 'pplls...', '........', '........', 'dd......', '........', '........'], /* r32: dwa chabry w rzędzie 6, więc pierwsza linia nie daje Pustej grządki; r31 (Tomasz 2026-12-29): rzędy i kolumny w jednym ogrodzie; ziemia w rzędach 3 i 6 oraz kolumnach 3 i 6 */
      { firstTray: [{ shape: 'line3-h', color: 'poppy' }, { shape: 'line3-h', color: 'sun' }, { shape: 'line4-v', color: 'leaf' }] }),
    lv(2, 'develop', { kind: 'green', n: 48 }, 30, ['........', '........', RS, RS, RS, RS, RS, RS], ['........', '........', 'pp......', '........', 'll......', '......dd', '........', '......ss'], { novelty: 'cat', rules: [{ kind: 'cat' }] }), /* r36 (Tomasz 2026-12-29): psocący kot; 6 suchych rzędów, 30 sadzonek */
    lv(3, 'twist', { kind: 'green', n: 12 }, 12, /* r9.9.14 (Reprezentant 2026-12-16): 12 pól ziemi (blok w kolumnach 2–5, rzędy 3–5) = cel, worek 22 (r9.9.15: 12); wcześniej 20 pól */ ['xx....xx', 'x......x', '........', '..ssss..', '..ssss..', '..ssss..', 'x......x', 'xx....xx'], FLOWER_VOID, { novelty: 'shape' }),
    lv(4, 'trial', { kind: 'green', n: 60 }, 25, ['xssssssx', 'ssssssss', 'ssssssss', 'ssssssss', 'ssssssss', 'ssssssss', 'ssssssss', 'xssssssx'], ['x......x', '........', '........', '........', '........', '........', '........', 'x......x']),
    lv(5, 'feast', { kind: 'green', n: 24 }, 20, ['........', '........', '........', '........', '........', 'ssssssss', 'ssssssss', 'ssssssss'], ['........', /* r10.6 (Tomasz 2026-12-18 „plansza jest slaba, nie do konca zrozumiala”, Reprezentant wariant A): ziemia w rzędach 6–8 widoczna — po 2 sadzonki startowe w rzędach 6–8 (6 pól, 18 pól suchej ziemi widać), rzędy 1–5 puste; worek 20 ze strojenia botem R-9.18 (tmp/tasks/draft-level5/tuning-result.json); wcześniej 30 kafli w rzędach 4–8, worek 13 */ '........', '........', '........', '........', '.p....d.', '...ls...', 'b......s']),
    lv(6, 'intro', { kind: 'color', colors: { poppy: 12 } }, 12, E8, E8, { novelty: 'color' }),
    lv(7, 'develop', { kind: 'green', n: 20 }, 33, ['.s....s.', 's.s..s.s', '.s.s....', '..s..s..', '..s..s..', '....s.s.', 's.s..s.s', '.s....s.'], ['........', '.B....B.', '..B.....', '........', '........', '.....B..', '.B....B.', '........'], { novelty: 'brick' }),
    lv(8, 'twist', { kind: 'color', colors: { poppy: 8, drop: 8 } }, 9, ['........', '........', '........', '........', '........', '........', '........', '........'], ['........', '........', '........', '...BBB..', '...B.B..', '...BBB..', '........', '........']),
    lv(9, 'trial', { kind: 'green', n: 28 }, 22, ['ssssssss', 'ssssssss', '........', '........', '........', '........', '..ssssss', '..ssssss'], ['........', '........', '........', '...KK...', '...KK...', '........', '........', '........'], { novelty: 'stone' }),
    lv(10, 'feast', { kind: 'green', n: 16 }, 15, ['x..xx..x', '........', '.ss..ss.', '..ssss..', 'ssssssss', 'x......x', 'xx....xx', 'xxx..xxx'], ['x..xx..x', '...BB...', '........', '........', '........', 'x......x', 'xx....xx', 'xxx..xxx'])
  ];
  function at(n, role, goal, ground, board, extra) { LEVELS[n - 1] = lv(n, role, goal, 24, ground, board, extra); }
  /* r15 (Tomasz 2026-12-25 „plansze ok”): poziomy 11–60 jak w plikach poziomów gry; objects — obiekt ogrodu w miejscu bez pól (rząd, kolumna, szerokość, wysokość w polach). */
  LEVELS[10] = lv(11, 'intro', { kind: 'color', colors: { poppy: 16 } }, 8, ['........', '........', '........', '........', '........', '........', '........', '........'], ['........', '..s.....', '.d......', '.....l..', 'b.....s.', '........', '..l.....', '........'], { novelty: 'swirl', rules: [{ kind: 'swirl' }] });
  LEVELS[11] = lv(12, 'develop', { kind: 'green', n: 24 }, 13, ['xxx.....', 'xxx.....', 'xx......', 'ssssssss', 'ssssssss', 'ssssssss', '........', '........'], ['xxx.d...', 'xxx...l.', 'xxs.....', 's.......', '..l....p', '........', '......p.', '.b......'], { rules: [{ kind: 'swirl' }], objects: [{ art: 'tree', r: 0, c: 0, w: 2.3, h: 2.9 }] });
  LEVELS[12] = lv(13, 'twist', { kind: 'both', n: 16, colors: { sun: 8 } }, 19, ['..xxxx..', '..xxxx..', '........', '........', '........', '........', 'ssssssss', 'ssssssss'], ['..xxxx..', '.BxxxxB.', '........', '...BB...', '........', '........', '........', '........'], { novelty: 'goals', objects: [{ art: 'bench', r: 0, c: 2, w: 4, h: 2 }] });
  LEVELS[13] = lv(14, 'trial', { kind: 'color', colors: { poppy: 20 } }, 9, ['........', '........', '........', '........', '........', '........', '........', '........'], ['....l...', '........', '...s....', '...KK.l.', '..sKK...', '........', '.b......', '..d.....'], { rules: [{ kind: 'swirl' }] });
  LEVELS[14] = lv(15, 'feast', { kind: 'green', n: 16 }, 24, ['x..xx..x', '........', 'ssssssss', 'ssssssss', '........', 'x......x', 'xx....xx', 'xxx..xxx'], ['x..xx..x', '...d....', '.....p.s', '........', '....l...', 'x..p..bx', 'xx....xx', 'xxx..xxx']);
  LEVELS[15] = lv(16, 'intro', { kind: 'green', n: 16 }, 14, ['........', '........', '........', '........', '........', '........', 'ssssssss', 'ssssssss'], ['........', '........', '........', '........', '......B.', '.B..B...', '........', '........'], { novelty: 'fall', rules: [{ kind: 'fall' }] });
  LEVELS[16] = lv(17, 'develop', { kind: 'green', n: 22 }, 20, ['........', '........', '........', '......xx', '.....xxx', 'ssssssxx', 'ssssssss', 'ssssssss'], ['........', '........', '........', '......xx', '.....xxx', '......xx', '........', '........'], { rules: [{ kind: 'fall' }], objects: [{ art: 'pond', r: 3.15, c: 5.2, w: 2.8, h: 2.6 }] });
  LEVELS[17] = lv(18, 'twist', { kind: 'green', n: 24 }, 26, ['........', 'ssssssss', 'ssssssss', 'ssssssss', '........', '.....xx.', '.....xx.', '........'], ['........', '..s..l..', '........', '....b...', '..K..K..', '.....xx.', '..p..xx.', '....p..d'], { rules: [{ kind: 'swirl' }], objects: [{ art: 'well', r: 5, c: 5, w: 2, h: 2 }] });
  LEVELS[18] = lv(19, 'trial', { kind: 'green', n: 32 }, 14, ['........', '........', '........', '........', 'ssssssss', 'ssssssss', 'ssssssss', 'ssssssss'], ['........', '.B..B.B.', '..BB.B..', '........', '........', '........', '........', '........'], { novelty: 'two', rules: [{ kind: 'fall' }, { kind: 'swirl' }] });
  LEVELS[19] = lv(20, 'feast', { kind: 'both', n: 24, colors: { leaf: 10 } }, 24, ['xx....xx', 'xx....xx', 'ssssssss', 'ssssssss', 'ssssssss', '........', '........', '........'], ['xx..s.xx', 'xxb...xx', '........', '........', '...p...d', '..l.....', '........', '.....p..'], { objects: [{ art: 'pillar', r: 0, c: 0, w: 2, h: 2 }, { art: 'pillar', r: 0, c: 6, w: 2, h: 2 }] });
  LEVELS[20] = lv(21, 'intro', { kind: 'green', n: 24 }, 10, ['........', '........', 'ssssssss', 'ssssssss', 'ssssssss', '........', '........', '........'], ['...s....', '..p.....', '.......l', '....d...', 'b..l....', '........', '....p...', '.s.....d'], { novelty: 'spread', rules: [{ kind: 'spread' }] });
  LEVELS[21] = lv(22, 'develop', { kind: 'both', n: 16, colors: { poppy: 10 } }, 14, ['........', 'ssssssss', 'ssssssss', '........', '........', '...xx...', '...xx...', '...xx...'], ['p......s', '........', '........', 'l..b.p..', '.......s', '...xx...', '...xx...', 'd..xx...'], { rules: [{ kind: 'spread' }], objects: [{ art: 'gate', r: 5, c: 3, w: 2, h: 3 }] });
  LEVELS[22] = lv(23, 'twist', { kind: 'green', n: 26 }, 13, ['xx....xx', 'x......x', '........', '........', 'ssssssss', 'ssssssss', 'xssssssx', 'xxssssxx'], ['xx....xx', 'x......x', '..K..K..', '........', '........', '........', 'x......x', 'xx....xx'], { rules: [{ kind: 'fall' }] });
  LEVELS[23] = lv(24, 'trial', { kind: 'green', n: 40 }, 25, ['ssssssss', 'ssssssss', 'ssssssss', '........', '........', '........', 'ssssssss', 'ssssssss'], ['........', '........', '........', '.B.B..B.', '....B...', '.B....B.', '........', '........'], { rules: [{ kind: 'spread' }, { kind: 'swirl' }] });
  LEVELS[24] = lv(25, 'feast', { kind: 'color', colors: { berry: 20 } }, 8, ['........', '........', '........', '........', '........', '........', 'xxx.....', 'xxx.....'], ['..s.....', '...l...p', '.l...p..', '........', '........', '......d.', 'xxx.....', 'xxx...s.'], { rules: [{ kind: 'swirl' }], objects: [{ art: 'wheelbarrow', r: 6, c: 0, w: 3, h: 2 }] });
  LEVELS[25] = lv(26, 'intro', { kind: 'green', n: 24 }, 23, ['ssssssss', 'ssssssss', '........', '...xx...', '...xx...', '........', '........', 'ssssssss'], ['........', '...s...p', 'd...l...', '...xx..l', '...xx...', '..b...s.', '....p...', '........'], { novelty: 'bees', rules: [{ kind: 'bees' }], objects: [{ art: 'hive', r: 3, c: 3, w: 2, h: 2 }] });
  LEVELS[26] = lv(27, 'develop', { kind: 'both', n: 16, colors: { drop: 10 } }, 14, ['ssssssss', 'ssssssss', '.x....x.', '.x....x.', '........', '........', '........', '........'], ['........', '........', '.x....x.', '.x....x.', '........', '........', '........', '........'], { rules: [{ kind: 'bees' }], objects: [{ art: 'hive-narrow', r: 2, c: 1, w: 1, h: 2 }, { art: 'hive-narrow', r: 2, c: 6, w: 1, h: 2 }] });
  LEVELS[27] = lv(28, 'twist', { kind: 'green', n: 16 }, 20, ['x..xx..x', 'ssssssss', 'ssssssss', '........', '........', 'x......x', 'xx....xx', 'xxx..xxx'], ['x..xx..x', '........', '....s...', 'l.B..B..', '........', 'x......x', 'xx...pxx', 'xxx..xxx'], { rules: [{ kind: 'spread' }] });
  LEVELS[28] = lv(29, 'trial', { kind: 'green', n: 32 }, 19, ['........', '........', '........', '........', 'ssssssss', 'ssssssss', 'ssssssss', 'ssssssss'], ['........', '..K..K..', '..K..K..', '........', '........', '........', '........', '........'], { rules: [{ kind: 'bees' }, { kind: 'fall' }] });
  LEVELS[29] = lv(30, 'feast', { kind: 'both', n: 16, colors: { sun: 8 } }, 43, ['ssssssss', '........', '..x..x..', '........', '........', '..x..x..', '........', 'ssssssss'], ['........', '........', '..x..x..', '...B....', '....B...', '..x..x..', '........', '........'], { objects: [{ art: 'sapling', r: 2, c: 2, w: 1, h: 1 }, { art: 'sapling', r: 2, c: 5, w: 1, h: 1 }, { art: 'sapling', r: 5, c: 2, w: 1, h: 1 }, { art: 'sapling', r: 5, c: 5, w: 1, h: 1 }] });
  LEVELS[30] = lv(31, 'intro', { kind: 'both', n: 8, colors: { berry: 12 } }, 10, ['........', 'ssssssss', '........', '...xx...', '...xx...', '........', '........', '........'], ['......s.', '........', '..p.l...', '...xxs..', '..lxx...', '...p.d..', '........', '.d......'], { novelty: 'ring', rules: [{ kind: 'ring' }] });
  LEVELS[31] = lv(32, 'develop', { kind: 'green', n: 16 }, 13, ['xxssssxx', 'xssssssx', '........', '...xx...', '...xx...', '........', 'xssssssx', 'xx....xx'], ['xx....xx', 'x......x', '..B..B..', '...xx...', '...xx...', '........', 'x......x', 'xx....xx'], { rules: [{ kind: 'ring' }] });
  LEVELS[32] = lv(33, 'twist', { kind: 'both', n: 19, colors: { poppy: 8 } }, 14, ['........', '........', '........', '......xx', 'sssssxxx', 'ssssssxx', 'ssssssss', '........'], ['........', '........', '........', '......xx', '.....xxx', '......xx', '........', '........'], { rules: [{ kind: 'fall' }], objects: [{ art: 'pond', r: 3.15, c: 5.2, w: 2.8, h: 2.6 }] });
  LEVELS[33] = lv(34, 'trial', { kind: 'green', n: 32 }, 18, ['ssssssss', 'ssssssss', '........', '...xx...', '...xx...', '........', 'ssssssss', 'ssssssss'], ['........', '........', '........', '.K.xx...', '...xx.K.', '........', '........', '........'], { rules: [{ kind: 'ring' }, { kind: 'spread' }] });
  LEVELS[34] = lv(35, 'feast', { kind: 'both', n: 16, colors: { sun: 10 } }, 14, ['xx......', 'xx......', 'ssssssss', '....xx..', '....xx..', 'ssssssss', '........', '........'], ['xx......', 'xx.p..b.', 's.......', '....xx..', '....xx..', '........', '..d.....', '.p...l..'], { rules: [{ kind: 'bees' }], objects: [{ art: 'tree', r: 0, c: 0, w: 2, h: 2 }, { art: 'hive', r: 3, c: 4, w: 2, h: 2 }] });
  LEVELS[35] = lv(36, 'intro', { kind: 'green', n: 16 }, 13, ['...xx...', 'ssssssss', '........', '...xx...', '...xx...', '........', 'ssssssss', '...xx...'], ['...xxs..', '.p..b...', '........', '...xx...', '...xx..p', '..s..d..', 'l.......', '...xx...'], { rules: [{ kind: 'spread' }, { kind: 'ring' }], objects: [{ art: 'bench', r: 0, c: 3, w: 2, h: 1 }, { art: 'bench', r: 7, c: 3, w: 2, h: 1 }] });
  LEVELS[36] = lv(37, 'develop', { kind: 'both', n: 24, colors: { leaf: 10 } }, 17, ['........', '........', '........', '........', '........', 'ssssssss', 'ssssssss', 'ssssssss'], ['........', '.B....B.', '........', '...BB...', '........', '........', '........', '........'], { rules: [{ kind: 'bees' }, { kind: 'fall' }] });
  LEVELS[37] = lv(38, 'twist', { kind: 'green', n: 16 }, 26, ['........', '........', '........', '...xx...', '...xx...', '........', 'ssssssss', 'ssssssss'], ['........', '.s.d....', '......p.', '...xx...', '...xx...', '.......l', '..s...b.', 'p.......'], { back: 'swirl', rules: [{ kind: 'ring' }, { kind: 'swirl' }] });
  LEVELS[38] = lv(39, 'trial', { kind: 'green', n: 28 }, 16, ['........', '........', 'sxssssxs', 'sxssssxs', 'ssssssss', 'ssssssss', '........', '........'], ['.......s', '..sK....', '.x....xl', '.x....x.', '.....p..', '....l...', '..p.K...', '....d.b.'], { rules: [{ kind: 'bees' }, { kind: 'spread' }], objects: [{ art: 'hive-narrow', r: 2, c: 1, w: 1, h: 2 }, { art: 'hive-narrow', r: 2, c: 6, w: 1, h: 2 }] });
  LEVELS[39] = lv(40, 'feast', { kind: 'both', n: 12, colors: { drop: 10 } }, 12, ['xx......', 'xxssssss', '........', '...xx...', '...xx...', '........', 'ssssssxx', '......xx'], ['xx......', 'xx......', '..B..B..', '...xx...', '...xx...', '..B..B..', '......xx', '......xx'], { rules: [{ kind: 'ring' }], objects: [{ art: 'tree', r: 0, c: 0, w: 2, h: 2 }, { art: 'tree', r: 6, c: 6, w: 2, h: 2 }] });
  LEVELS[40] = lv(41, 'intro', { kind: 'green', n: 24 }, 10, ['........', '........', 'ssssssss', 'ssssssss', 'ssssssss', '........', '........', '........'], ['...d....', '...b....', '...p....', 'psl..dbp', '...s....', '...l....', '...d....', '...b....'], { novelty: 'harvest', rules: [{ kind: 'harvest' }], firstTray: [{ shape: 'square2', color: 'leaf' }, { shape: 'line2-h', color: 'sun' }, { shape: 'line3-h', color: 'berry' }] });
  LEVELS[41] = lv(42, 'develop', { kind: 'green', n: 22 }, 9, ['........', '........', '...xx...', '...xx...', 'sssxxsss', 'ssssssss', 'ssssssss', '........'], ['.d......', '.b....B.', '.p.xx...', '.s.xx...', '.l.xx...', 'p..sldbp', '.d......', '.b......'], { rules: [{ kind: 'harvest' }], firstTray: [{ shape: 'square2', color: 'leaf' }, { shape: 'line2-h', color: 'sun' }, { shape: 'line3-h', color: 'berry' }], objects: [{ art: 'apple-tree-tall', r: 2, c: 3, w: 2, h: 3 }] });
  LEVELS[42] = lv(43, 'twist', { kind: 'color', colors: { poppy: 20 } }, 9, ['........', '........', '........', '........', '........', '...xx...', '...xx...', '...xx...'], ['d....d..', '..sKb...', '...l....', '........', '........', '...xxl..', '...xxK..', '..sxx...'], { rules: [{ kind: 'swirl' }], objects: [{ art: 'gate', r: 5, c: 3, w: 2, h: 3 }] });
  LEVELS[43] = lv(44, 'trial', { kind: 'green', n: 24 }, 9, ['........', '........', 'ssssssss', 'ssssssss', 'ssssssss', '........', '........', '........'], ['...d....', '...b....', '...p....', 'psl..dbp', '...s....', '...l....', '...d..B.', '...b....'], { rules: [{ kind: 'harvest' }, { kind: 'fall' }], firstTray: [{ shape: 'line3-v', color: 'drop' }, { shape: 'line2-h', color: 'poppy' }, { shape: 'line3-h', color: 'leaf' }] });
  LEVELS[44] = lv(45, 'feast', { kind: 'both', n: 16, colors: { sun: 10 } }, 10, ['........', '.xx.....', '.xx.....', 'ssssssss', 'ssssssss', '.....xx.', '.....xx.', '........'], ['........', '.xx.....', '.xx.K...', '........', '........', '...K.xx.', '.....xx.', '........'], { objects: [{ art: 'apple-tree', r: 1, c: 1, w: 2, h: 2 }, { art: 'apple-tree', r: 5, c: 5, w: 2, h: 2 }] });
  LEVELS[45] = lv(46, 'intro', { kind: 'color', colors: { sun: 20 } }, 8, ['........', '........', '........', '........', '........', '........', '........', '........'], ['l....d..', '.......b', '..d.....', '........', '.b.p.s..', '........', 'p...s...', '.....l..'], { novelty: 'hedgehog', rules: [{ kind: 'hedgehog' }] });
  LEVELS[46] = lv(47, 'develop', { kind: 'green', n: 20 }, 15, ['ssssssss', 'ssssssss', '........', '........', 'ssxxxxss', '........', '........', '........'], ['........', '........', '........', '..BBBB..', '..xxxx..', '........', '........', '........'], { rules: [{ kind: 'hedgehog' }], objects: [{ art: 'log', r: 4, c: 2, w: 4, h: 1 }] });
  LEVELS[47] = lv(48, 'twist', { kind: 'both', n: 16, colors: { leaf: 10 } }, 9, ['........', '........', 'ssssssss', '........', '........', 'ssssssss', 'xxx.....', 'xxx.....'], ['........', '........', '........', '...K....', '....K...', '........', 'xxx.....', 'xxx.....'], { back: 'spread', rules: [{ kind: 'spread' }], objects: [{ art: 'wheelbarrow', r: 6, c: 0, w: 3, h: 2 }] });
  LEVELS[48] = lv(49, 'trial', { kind: 'green', n: 32 }, 11, ['........', '........', 'ssssssss', 'ssssssss', 'ssssssss', 'ssssssss', '........', '........'], ['...d....', '.K.b....', '...p....', 'psl..dbp', '...s....', '...l....', '...d..K.', '...b....'], { rules: [{ kind: 'harvest' }, { kind: 'hedgehog' }], firstTray: [{ shape: 'square2', color: 'leaf' }, { shape: 'line2-h', color: 'sun' }, { shape: 'line3-h', color: 'berry' }] });
  LEVELS[49] = lv(50, 'feast', { kind: 'green', n: 24 }, 16, ['xxx.....', 'xxx.....', 'xx......', '........', 'ssssssss', 'ssssssss', 'ssssssss', '........'], ['xxx.b...', 'xxxB..p.', 'xx..dB..', '.B......', '........', '..s...s.', '.l......', '......p.'], { rules: [{ kind: 'fall' }], objects: [{ art: 'tree', r: 0, c: 0, w: 2.3, h: 2.9 }] });
  LEVELS[50] = lv(51, 'intro', { kind: 'green', n: 24 }, 7, ['........', '........', '........', 'ssssssss', 'ssssssss', 'ssssssss', '........', '........'], ['..p.....', '........', '.....p..', 'b.......', '....s..s', '........', '..d.....', '....l..l'], { novelty: 'rake', rules: [{ kind: 'rake' }] });
  LEVELS[51] = lv(52, 'develop', { kind: 'green', n: 16 }, 14, ['.....xxx', '.....xxx', '.....xxx', 'ssssssss', '........', '........', '........', 'ssssssss'], ['.....xxx', '..B..xxx', '.....xxx', '........', '.....B..', '........', '...B....', '........'], { rules: [{ kind: 'rake' }], objects: [{ art: 'shed', r: 0, c: 5, w: 3, h: 3 }] });
  LEVELS[52] = lv(53, 'twist', { kind: 'both', n: 8, colors: { berry: 12 } }, 15, ['........', '.xx.....', '.xx.....', 'ssssssss', '........', '.....xx.', '.....xx.', '........'], ['........', '.xx.p...', 'lxx.K.d.', '.s......', '........', 's..K.xxp', '....bxx.', '..l.....'], { rules: [{ kind: 'hedgehog' }], objects: [{ art: 'apple-tree', r: 1, c: 1, w: 2, h: 2 }, { art: 'apple-tree', r: 5, c: 5, w: 2, h: 2 }] });
  LEVELS[53] = lv(54, 'trial', { kind: 'both', n: 24, colors: { leaf: 16 } }, 8, ['........', '........', '........', '........', '........', 'ssssssss', 'ssssssss', 'ssssssss'], ['d..s....', '..B..B.b', '........', '.B....B.', '..lKK...', '.......p', '........', '.s.....p'], { rules: [{ kind: 'spread' }, { kind: 'rake' }] });
  LEVELS[54] = lv(55, 'feast', { kind: 'both', n: 16, colors: { drop: 10 } }, 12, ['xx......', 'xx......', '........', '....xx..', '....xx..', 'ssssssss', 'ssssssss', '........'], ['xx......', 'xx....s.', 'p..K....', '...dxx..', '..K.xx..', '.l...b..', '.......s', '..p.....'], { back: 'bees', rules: [{ kind: 'bees' }], objects: [{ art: 'tree', r: 0, c: 0, w: 2, h: 2 }, { art: 'hive', r: 3, c: 4, w: 2, h: 2 }] });
  LEVELS[55] = lv(56, 'intro', { kind: 'both', n: 32, colors: { leaf: 12 } }, 14, ['xx......', 'xx......', 'ssssssss', 'ssssssss', 'ssssssss', 'ssssssss', '......xx', '......xx'], ['xx.d....', 'xx.b....', '...p....', 'psl..dbp', '...s....', '...l....', '...d..xx', '...b..xx'], { back: 'harvest', rules: [{ kind: 'harvest' }, { kind: 'rake' }], firstTray: [{ shape: 'square2', color: 'leaf' }, { shape: 'line2-h', color: 'sun' }, { shape: 'line3-h', color: 'berry' }], objects: [{ art: 'crates', r: 0, c: 0, w: 2, h: 2 }, { art: 'crates', r: 6, c: 6, w: 2, h: 2 }] });
  LEVELS[56] = lv(57, 'develop', { kind: 'green', n: 32 }, 15, ['........', '........', 'ssssssss', 'ssssssss', 'ssssssss', 'ssssssss', '........', '........'], ['.......l', '..BK.Bl.', '........', '.s..b...', '........', '.s..d...', '.Bp.K.B.', '...p....'], { rules: [{ kind: 'bees' }, { kind: 'hedgehog' }] });
  LEVELS[57] = lv(58, 'twist', { kind: 'both', n: 20, colors: { drop: 10 } }, 12, ['...xxxx.', '........', '........', '........', '........', 'sxxsssss', 'sxxsssss', 'ssssssss'], ['...xxxx.', '.B....B.', '...B....', '........', '........', '.xx.....', '.xx.....', '........'], { back: 'fall', rules: [{ kind: 'rake' }, { kind: 'fall' }], objects: [{ art: 'well', r: 5, c: 1, w: 2, h: 2 }, { art: 'bench', r: 0, c: 3, w: 4, h: 1 }] });
  LEVELS[58] = lv(59, 'trial', { kind: 'green', n: 24 }, 8, ['........', '........', '..x..x..', 'ssssssss', 'ssssssss', '..x..x..', 'ssssssss', '........'], ['....d...', '....b...', '..x.px..', 'psld..bp', '....s...', '..x.lx..', '....d...', '....b...'], { rules: [{ kind: 'harvest' }, { kind: 'hedgehog' }], firstTray: [{ shape: 'line3-v', color: 'drop' }, { shape: 'line2-h', color: 'poppy' }, { shape: 'line3-h', color: 'leaf' }], objects: [{ art: 'sapling', r: 2, c: 2, w: 1, h: 1 }, { art: 'sapling', r: 2, c: 5, w: 1, h: 1 }, { art: 'sapling', r: 5, c: 2, w: 1, h: 1 }, { art: 'sapling', r: 5, c: 5, w: 1, h: 1 }] });
  LEVELS[59] = lv(60, 'feast', { kind: 'both', n: 24, colors: { sun: 16 } }, 24, ['x..xx..x', 'ssssssss', 'ssssssss', '........', 'ssssssss', 'x......x', 'xx....xx', 'xxx..xxx'], ['x..xx..x', '...d....', '...b....', 'psl..dbp', '...p....', 'x..s...x', 'xx.l..xx', 'xxxd.xxx'], { rules: [{ kind: 'harvest' }, { kind: 'spread' }], firstTray: [{ shape: 'square2', color: 'leaf' }, { shape: 'line2-h', color: 'sun' }, { shape: 'line3-h', color: 'berry' }] });
  at(61, 'intro', { kind: 'green', n: 16 }, ['........', '........', '........', '........', '........', '........', RS, RS], E8, { novelty: 'slide', rules: [{ kind: 'slide', direction: 'down' }] });
/* r14 (układy zimy przyjęte przez Reprezentanta 2026-12-24, worki do strojenia): 66 — ziemia w kolumnach 1–2; po pierwszej rabacie leży w rzędach 1–2, a pionowa luka
     z kolumny 1 jest poziomą luką rzędu 1 na drugi klocek trójki; 71 — Gil zaczyna na (5,3), a pod nim rosną gwiazdy; 76 — światło dochodzi do prawie pełnych rzędów 2–4;
     79 — Promień i Gil, cegły i Kamienie w rzędach 4–5; 80 — ziemia wszędzie, koniec podróży. */
  at(66, 'intro', { kind: 'green', n: 16 }, ['ss......', 'ss......', 'ss......', 'ss......', 'ss......', 'ss......', 'ss......', 'ss......'], ['l.......', 'd.......', '........', '........', 'pld..bsp', 's.......', 'bd......', 'ps...d..'], { novelty: 'globe', rules: [{ kind: 'globe' }],
    firstTray: [{ shape: 'line2-h', color: 'berry' }, { shape: 'line3-h', color: 'sun' }, { shape: 'square2', color: 'leaf' }] });
  at(71, 'intro', { kind: 'color', colors: { poppy: 12 } }, E8, ['........', '........', '........', '........', '..sldbsl', '.ppp....', '.....p..', 'p..p..p.'], { novelty: 'bullfinch', rules: [{ kind: 'bullfinch' }],
    firstTray: [{ shape: 'line2-h', color: 'poppy' }, { shape: 'square2', color: 'poppy' }, { shape: 'corner3-tl', color: 'drop' }] });
  at(76, 'intro', { kind: 'green', n: 24 }, ['........', RS, RS, RS, '........', '........', '........', '........'], ['........', '.ld.p.sb', 'sdb..lps', 'b.sl.dp.', '........', '........', '........', '........'], { novelty: 'sunray', rules: [{ kind: 'sunray' }],
    firstTray: [{ shape: 'square2', color: 'poppy' }, { shape: 'line2-h', color: 'drop' }, { shape: 'corner3-tl', color: 'berry' }] });
  at(79, 'trial', { kind: 'both', n: 48, colors: { sun: 12 } }, [RS, RS, RS, '........', '........', RS, RS, RS], ['........', '..s..l..', '........', '.B.KK.B.', '.B.KK.B.', '........', '..l..s..', '........'], { rules: [{ kind: 'sunray' }, { kind: 'bullfinch' }] });
  at(80, 'feast', { kind: 'green', n: 64 }, [RS, RS, RS, RS, RS, RS, RS, RS], ['........', '.p....p.', '........', '...d....', '....d...', '........', '.p....p.', '........'], { bag: 23, rules: [{ kind: 'sunray' }, { kind: 'spread' }] });
  /* r16 „Losowy ogród”: przykładowe ogrody z listy gry (numer = pozycja na liście; dane jak poziom, bez historii i nowości). Numer próby = 1000 + pozycja.
     „full” — pełna plansza bez zasad z celem koloru, na której stoją stany ogólne (przeciąganie, karty ruchu, Konewka, błędy). */
  var GARDENS = {
    0: lv(1000, 'random', { kind: 'green', n: 24 }, 10, ['........', '........', '........', '........', '........', 'ssssssss', 'ssssssss', 'ssssssss'], ['...B....', '.B......', '.B.....B', '.B......', '........', '........', '........', '........'], { random: true }),
    54: lv(1054, 'random', { kind: 'both', n: 22, colors: {'sun': 12} }, 23, ['...xx...', '........', '........', '...xx...', 'sssxxsss', 'ssssssss', 'ssssssss', '...xx...'], ['...xx..l', '....p.B.', '..lbB...', 'Bs.xx...', '...xx...', '........', '........', '.B.xx.BB'], { random: true, rules: [{ kind: 'ring' }], objects: [{ art: 'bench', r: 0, c: 3, w: 2, h: 1 }, { art: 'bench', r: 7, c: 3, w: 2, h: 1 }] }),
    66: lv(1066, 'random', { kind: 'green', n: 24 }, 20, ['........', '........', '..sssss.', 'xxsssss.', 'xxxssss.', 'xxsssss.', '..sssss.', '........'], ['.l.....B', '........', 'B....b..', 'xxb.....', 'xxx.p..B', 'xx..l.ls', '.s....d.', '.....BBB'], { random: true, rules: [{ kind: 'bees' }, { kind: 'hedgehog' }], objects: [{ art: 'pond', r: 3.15, c: 0, w: 2.8, h: 2.6 }] }),
    69: lv(1069, 'random', { kind: 'green', n: 16 }, 8, ['........', 'ssssssss', '........', '........', '........', 'ssssssss', '........', '........'], ['...B....', '........', 'l.......', '..sp....', 'B...B...', '........', '.s.....B', '..B..p..'], { random: true }),
    94: lv(1094, 'random', { kind: 'green', n: 12 }, 18, ['x..xx..x', 'ssssssss', '........', '........', '........', 'x......x', 'xxssssxx', 'xxx..xxx'], ['x..xx..x', '....d.l.', 'B....l..', '.l..B..b', 'p.sp....', 'x......x', 'xxb...xx', 'xxxB.xxx'], { random: true, rules: [{ kind: 'fall' }] }),
    109: lv(1109, 'random', { kind: 'color', colors: {'poppy': 8, 'sun': 8} }, 12, ['xxx.....', 'xxx.....', 'xx......', '........', '........', '........', '........', '........'], ['xxx.....', 'xxxp.d..', 'xx..K...', '.....K..', 'dd....b.', '..dl..K.', '.......s', '.......s'], { random: true, rules: [{ kind: 'rake' }], objects: [{ art: 'tree', r: 0, c: 0, w: 2.3, h: 2.9 }] }),
    full: lv(999, 'random', { kind: 'color', colors: { poppy: 16 } }, 24, E8, E8, { random: true })
  };
  function gardenNumber(key) { return GARDENS[key] ? GARDENS[key].n : null; }
  /* Ziemia: 's'; pole spoza kształtu: 'x' w warstwie terenu i planszy. */
  function parseGround(rows) {
    var g = []; for (var i = 0; i < N * N; i++) { var c = (rows[Math.floor(i / N)] || '')[i % N]; g.push(c === 's' ? 'soil' : c === 'g' ? 'grass' : null); }
    return g;
  }
  function levelData(n) { return n === 999 ? GARDENS.full : n >= 1000 ? GARDENS[n - 1000] || null : LEVELS[n - 1] || null; }
  function goalTotal(goal) { if (goal.kind === 'green') return goal.n; if (goal.kind === 'both') return goal.n + goalTotal({ kind: 'color', colors: goal.colors }); if (goal.kind === 'color') return Object.keys(goal.colors).reduce(function (a, c) { return a + goal.colors[c]; }, 0); return goal.tiles || 0; }
  /* Postęp celu: { items: [{ kind, color?, left, total }], done, ratio }. Pusta grządka liczy kafle i przeszkody, które zostały na planszy. */
  function goalProgress(s) {
    var goal = s.goal, items = [];
    if (goal.kind === 'green' || goal.kind === 'both') items.push({ kind: 'green', total: goal.n, left: Math.max(0, goal.n - ((s.got && s.got.green) || 0)) });
    if (goal.kind === 'color' || goal.kind === 'both') Object.keys(goal.colors).forEach(function (c) { items.push({ kind: 'color', color: c, total: goal.colors[c], left: Math.max(0, goal.colors[c] - ((s.got && s.got.colors && s.got.colors[c]) || 0)) }); });
    if (goal.kind === 'empty') { var left = s.board.filter(function (v) { return v !== null && v !== 'void'; }).length; items.push({ kind: 'empty', total: goal.tiles, left: left }); }
    var tot = items.reduce(function (a, it) { return a + it.total; }, 0), left = items.reduce(function (a, it) { return a + it.left; }, 0);
    return { items: items, done: left === 0, ratio: tot ? (tot - left) / tot : 1 };
  }
  function seedsLeft(s) { return s.bag && s.bag.size ? Math.max(0, s.bag.size - s.bag.placed) : null; }
  /* r9.9.16 (Tomasz 2026-12-16: worek to tylko ograniczenie poziomu): bez oceny wygranej — dawne rating(n, size, left) usunięte. */
  /* Start próby poziomu n: plansza i teren z danych, trójka — poziom 1 stała, inaczej z ziarna próby; Konewki z zapasu podróży (T-5). */
  function levelStart(n, seed, cans) {
    var d = levelData(n), next = rng(seed), board = parseBoard(d.board);
    var tray = d.firstTray ? d.firstTray.slice() : deal(next);
    var goal = Object.assign({}, d.goal);
    if (goal.kind === 'empty') goal.tiles = board.filter(function (v) { return v !== null && v !== 'void'; }).length;
    var state = { board: board, ground: parseGround(d.ground), tray: tray, score: 0, drops: 0, cans: cans || 0, bag: { size: d.bag, placed: 0 }, goal: goal, got: { green: 0, colors: {} } };
    if ((d.rules || []).some(function (r) { return r.kind === 'hedgehog'; })) state.hedgehog = hedgehogNext(board, N - 1); /* r13: Jeż zaczyna przy pierwszym rzędzie kształtu */
    if ((d.rules || []).some(function (r) { return r.kind === 'bullfinch'; })) state.bullfinch = bullfinchNext(board, null); /* r14: Gil zaczyna na pierwszym kwiecie planszy */
    if ((d.rules || []).some(function (r) { return r.kind === 'sunray'; })) state.sunray = hedgehogNext(board, N - 1); /* r14: światło zaczyna od pierwszego rzędu */
    if ((d.rules || []).some(function (r) { return r.kind === 'cat'; })) state.cat = { awake: false }; /* r36: kot zaczyna, śpiąc na ramie */
    return { state: state, next: next, data: d };
  }

  /* R-2.5 (Q54): grupowanie cyfr jak Intl.NumberFormat — pl od 10 000 (twarda spacja, „1234”, „12 345”), en przecinek od 1 000 („1,234”).
     Własna funkcja, żeby render capture nie zależał od wersji ICU przeglądarki. */
  function formatNumber(n, locale) {
    var s = String(Math.max(0, Math.floor(n)));
    if (locale === 'pl' && s.length < 5) return s;
    return s.replace(/\B(?=(\d{3})+(?!\d))/g, locale === 'pl' ? ' ' : ',');
  }

  window.BGRules = {
    N: N, COLORS: COLORS, SHAPES: SHAPES, shape: function (id) { return BY_ID[id]; },
    parseBoard: parseBoard, canPlace: canPlace, fitsAnywhere: fitsAnywhere, analyze: analyze,
    score: score, X: X, rng: rng, deal: deal, isOver: isOver, play: play, waterCell: waterCell, CANS_MAX: CANS_MAX, CAN_CELLS: CAN_CELLS, formatNumber: formatNumber,
    wheelNext: wheelNext, LEVELS: LEVELS, GARDENS: GARDENS, gardenNumber: gardenNumber, levelData: levelData, applyRule: applyRule, applyRules: applyRules, bullfinchNext: bullfinchNext, previewGil: previewGil, fullestRow: fullestRow, turned: turned, rowNext: hedgehogNext, slideDir: slideDir, slideEnd: slideEnd, RING: RING, fullLines: fullLines, levelStart: levelStart, parseGround: parseGround, goalProgress: goalProgress, goalTotal: goalTotal, seedsLeft: seedsLeft, isColor: isColor
  };
})();
