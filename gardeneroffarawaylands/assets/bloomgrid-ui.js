/* Bloomgrid r1-katalog — wspólny runtime widoku (index.html i catalog.html): komponenty katalogu, przeciąganie, pasek podglądu.
   Reguły gry są w assets/bloomgrid-rules.js (BGRules). Render nie używa sieci, czasu ani losowości; liczniki czasu startują tylko po interakcji. */
(function () {
  'use strict';
  var R = window.BGRules;
  var BG = {};

  function h(tag, attrs) {
    var el = document.createElement(tag);
    var a = attrs || {};
    Object.keys(a).forEach(function (k) {
      var v = a[k];
      if (v === null || v === undefined || v === false) return;
      if (k === 'style' && typeof v === 'object') {
        Object.keys(v).forEach(function (sk) { if (sk.indexOf('--') === 0) el.style.setProperty(sk, v[sk]); else el.style[sk] = v[sk]; });
      } else if (k.indexOf('on') === 0 && typeof v === 'function') {
        el.addEventListener(k.slice(2).toLowerCase(), v);
      } else if (k === 'html') {
        el.innerHTML = v;
      } else {
        el.setAttribute(k, v === true ? '' : String(v));
      }
    });
    (function add(list) {
      list.forEach(function (c) {
        if (c === null || c === undefined || c === false) return;
        if (Array.isArray(c)) return add(c);
        el.append(c instanceof Node ? c : document.createTextNode(String(c)));
      });
    })(Array.prototype.slice.call(arguments, 2));
    return el;
  }
  BG.h = h;
  BG.fmt = function (t, v) { return String(t).replace(/\{(\w+)\}/g, function (_, k) { return v[k] === undefined ? '' : v[k]; }); };
  BG.num = function (n, loc) { return R.formatNumber(n, loc); };
  BG.cellsWord = function (n, S) {
    if (n === 1) return S.cells_one;
    var d = n % 10, dd = n % 100;
    return d >= 2 && d <= 4 && (dd < 12 || dd > 14) ? S.cells_few : S.cells_many;
  };
  function merge(a, b) { var r = {}; [a, b].forEach(function (x) { Object.keys(x || {}).forEach(function (k) { r[k] = x[k]; }); }); return r; }
  function ia(o) { return o.interactionId ? { 'data-interaction-id': o.interactionId, 'data-action': o.action, 'data-expected-effect': o.expected } : {}; }

  var ICONS = {
    home: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M4 11.2 12 4.5l8 6.7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.5 10v9.5h4.2v-5.3h2.6v5.3h4.2V10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="15" rx="3.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M3.5 10h17M8 3.5v4M16 3.5v4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="15" r="2" fill="currentColor"/></svg>',
    sprout: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 21v-8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M12 13.5C11.6 9 8.6 6.6 4.5 6.8c.2 4.3 3.3 6.8 7.5 6.7ZM12.2 11.6c.6-4.2 3.6-6.4 7.4-6-.4 4-3.5 6.2-7.4 6Z" fill="currentColor"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5Z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    resume: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M19 12a7 7 0 1 1-2.1-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M17.8 3.6v4.2h-4.2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6-4.5-4.2 6.1-.7Z" fill="currentColor"/></svg>',
    warn: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 3.5 21.5 20h-19Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 10v4.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="17.3" r="1.3" fill="currentColor"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M12 2.5c.8 5 2.5 6.7 7.5 7.5-5 .8-6.7 2.5-7.5 7.5-.8-5-2.5-6.7-7.5-7.5 5-.8 6.7-2.5 7.5-7.5Z" fill="currentColor"/></svg>',
    /* r5 (Q143): głośnik włączony / wyciszony; (Q129): klocek się nie mieści — koło z ukośną kreską. */
    'sound-on': '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4Z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.6 7.6 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    'sound-off': '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4Z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="m15.5 9.5 5 5M20.5 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    /* r7: muzyka — nuta ósemkowa; wyciszona — ta sama nuta przekreślona ukośną kreską (z jasnym obrysem, czytelna na kremowym przycisku). */
    'music-on': '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M9 17.5V5.5l10-2v11.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="6.6" cy="17.6" rx="3.1" ry="2.5" fill="currentColor"/><ellipse cx="16.6" cy="15.1" rx="3.1" ry="2.5" fill="currentColor"/></svg>',
    /* r30: listek „Ruch tła” */
    'leaf-on': '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M5.2 14.8C4.4 8.2 9.6 3.6 19.6 3.4 20.4 12.6 16 18.4 9 17.6 7.4 17.4 5.6 16.6 5.2 14.8Z" fill="currentColor"/><path d="M14.4 8.6C10.6 11 7.6 14.4 4 20.6" fill="none" stroke="#FFF3D6" stroke-width="1.5" stroke-linecap="round"/><path d="M6.4 16.6 4 20.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    'leaf-off': '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M5.2 14.8C4.4 8.2 9.6 3.6 19.6 3.4 20.4 12.6 16 18.4 9 17.6 7.4 17.4 5.6 16.6 5.2 14.8Z" fill="currentColor"/><path d="M14.4 8.6C10.6 11 7.6 14.4 4 20.6" fill="none" stroke="#FFF3D6" stroke-width="1.5" stroke-linecap="round"/><path d="M6.4 16.6 4 20.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M3.5 3.5 20.5 20.5" stroke="#F2DDB4" stroke-width="4.4" stroke-linecap="round"/><path d="M3.5 3.5 20.5 20.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    'music-off': '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M9 17.5V5.5l10-2v11.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="6.6" cy="17.6" rx="3.1" ry="2.5" fill="currentColor"/><ellipse cx="16.6" cy="15.1" rx="3.1" ry="2.5" fill="currentColor"/><path d="M3.5 3.5 20.5 20.5" stroke="#F2DDB4" stroke-width="4.4" stroke-linecap="round"/><path d="M3.5 3.5 20.5 20.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    'no-fit': '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="2.8"/><path d="M6 18 18 6" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg>'
  };
  BG.icon = function (name, size) {
    var w = h('span', { 'class': 'bg-ic', 'aria-hidden': 'true', html: ICONS[name] });
    w.style.display = 'inline-flex';
    if (size) { w.firstChild.setAttribute('width', size); w.firstChild.setAttribute('height', size); }
    return w;
  };
  /* r3 (Q105): wszystkie obrazy ładowane na starcie, przed gotowością renderu; potem gra działa bez sieci. */
  /* r17: tło ekranu startowego to component.home-picture; próba ma tło ogrodu podróży. */
  /* r8: krąg 6 motywów poziomów (r6–r7.1, BG.CIRCLE, BG.motifOf) usunięty — próba ma tło ogrodu podróży (BG.gardenBackdrop). */
  BG.assets = ['assets/lands/gardener-walk.webp', 'assets/lands/gardener-turn.webp', 'assets/img/board-frame.webp', 'assets/img/cell-empty.webp', 'assets/img/slot.webp', 'assets/img/card.webp',
    'assets/img/btn-primary.webp', 'assets/img/btn-secondary.webp', 'assets/img/icon-home.webp', 'assets/img/icon-map.webp', 'assets/img/badge-combo.webp', 'assets/img/badge-coin.webp',
    /* r7.3 (Q355, Q358): kwiatek Podlewania w 3 stopniach (0 kropelek kiełek, 1 pąk, 2 kwiat); listki, mały złoty kwiat i zwiędła roślina usunięte. */
    'assets/img/plant-1.webp', 'assets/img/plant-3.webp', 'assets/img/plant-4.webp',
    'assets/img/plant-pot.webp', 'assets/img/plant-stage-1.webp', 'assets/img/plant-stage-2.webp', 'assets/img/plant-stage-3.webp', 'assets/img/plant-stage-4.webp',
    /* r7.3: ostre obrazy powiększonego kwiatka wskaźnika w święcie pełnego podlania (pąk, kwiat, złoty kwiat; wycinki z tych samych
       oryginałów, 352×384). */
    'assets/img/plant-3-big.webp', 'assets/img/plant-4-big.webp', 'assets/img/plant-5-big.webp']
    .concat(['poppy', 'sun', 'leaf', 'drop', 'berry'].reduce(function (a, c) { return a.concat(['assets/img/petal-' + c + '.webp', 'assets/img/flower-' + c + '.webp', 'assets/img/flower-' + c + '-s.webp', 'assets/img/plant-' + c + '.webp', 'assets/img/plant-' + c + '-s.webp']); }, []).concat(['assets/img/seedling-tray-icon.webp', 'assets/img/seedling-tray-icon-s.webp']))
    /* Kwiaty i sadzonki krain 2–4 (r10.3); kafle tile-* nie są wczytywane od r10.5 (Q-N4-62). */
    .concat(['summer-rose', 'summer-lily', 'summer-chamomile', 'summer-lavender', 'summer-hydrangea', 'autumn-dahlia', 'autumn-chrysanthemum', 'autumn-rudbeckia', 'autumn-aster', 'autumn-anemone', 'winter-poinsettia', 'winter-snowdrop', 'winter-hellebore', 'winter-crocus', 'winter-jasmine'].reduce(function (a, t) { return a.concat(['assets/img/flower-' + t + '.webp', 'assets/img/flower-' + t + '-s.webp', 'assets/img/plant-' + t + '.webp', 'assets/img/plant-' + t + '-s.webp']); }, [])); /* r10.3: sadzonki krain */
  BG.preload = function () {
    return Promise.all(BG.assets.map(function (src) { var i = new Image(); i.src = src; return i.decode().catch(function () {}); }));
  };

  /* Geometria według targetu (responsive-spec.md). */
  /* Reguła układu (r2, Q65): szerokość okna < 1024 px — układ telefonu w kolumnie do 440 px, wyśrodkowanej;
     od 1024 px — układ mac-wide. Wysokość nie zmienia układu: przy niskim oknie (telefon w poziomie) strona się przewija. */
  BG.WIDE_MIN = 1024;
  BG.PHONE_COL_MAX = 440;
  /* r10.5 (decyzja Reprezentanta 2026-12-18, zasada 6 „wykorzystać dostępne miejsce”): tablet w pionie — okno 700–1023 px szerokości, wyższe niż szerokie
     (tablet-narrow 820×1180) — ma kolumnę do 760 px, odstęp i ramę planszy jak mac-wide (4 / 8) i pole planszy tak duże, jak pozwala wysokość okna
     w układzie naturalnym; pole w trójce ≈ połowa pola planszy (jak mac-wide od r10.4), odstęp pól 3 px. Telefony (< 700 px) i okna w poziomie bez zmian. */
  BG.TABLET_MIN = 700;
  BG.TABLET_COL_MAX = 760;
  BG.geometry = function (tg) {
    var wide = tg.width >= BG.WIDE_MIN, tablet = !wide && tg.width >= BG.TABLET_MIN && tg.height > tg.width;
    var pad = wide || tablet ? 8 : 6, gap = wide || tablet ? 4 : 3;
    var colW = wide ? 1040 : Math.min(tg.width, tablet ? BG.TABLET_COL_MAX : BG.PHONE_COL_MAX);
    /* r6 (Q181): margines boczny telefonu 16 px; gdy przy nim pole planszy wyszłoby < 32 px (okno węższe niż 344 px), margines 12 px. */
    var padX = 16;
    if (!wide && Math.floor((colW - 32 - 9 * gap - 2 * pad) / 8) < BG.MIN_CELL) padX = 12;
    var contentW = wide ? 1040 : colW - 2 * padX;
    var cell = wide ? 64 : Math.floor((Math.min(contentW, 420) - 9 * gap - 2 * pad) / 8);
    var boardW = 8 * cell + 9 * gap + 2 * pad;
    var trayW = wide ? 380 : contentW, trayGap = 12, slotW = (trayW - 2 * trayGap) / 3, pg = 2;
    var pc = Math.floor((slotW - 16 - 4 * pg) / 5);
    /* r4: sloty o całkowitej szerokości i na całkowitych pozycjach (szerokość tak dobrana, żeby oba odstępy były równe i całkowite),
       więc trzy sloty rysują się piksel w piksel tak samo: iphone 111 / odstęp 14, mobile-compact 100 / 14, android i mac-wide 118 / 13,
       mobile-large, tablet-narrow i phone-landscape 128 / 12. Pole klocka w trójce bez zmian; klocek 5×5 dalej się mieści. */
    var slotPx = Math.floor(slotW);
    if ((trayW - 3 * slotPx) % 2) slotPx -= 1;
    var slotM = 18;
    if (tablet) {
      /* Największe pole c, przy którym plansza i trójka mieszczą się w szerokości treści, a układ naturalny telefonu (góra 59, nagłówek 48, wiersz poziomu 24,
         8, wynik 58, pasek 56, plansza, 44, trójka, dół 34 — BG.fitHeight) w wysokości okna. Odstęp plansza–trójka 44 px (telefon 16) mieści licznik sadzonek
         w zwykłym wariancie nad prawym slotem, bez zasłaniania pól. Nie mniej niż pole z reguły telefonu. */
      /* Slot: kawałek 5 pól + 20 px z każdej strony (rama obrazu slotu ma ok. 14 px, dolny skos ok. 20 px — linia 5 nie dotyka ramy), wysokość + 2. */
      var c0 = cell, sw = function (p, q) { return 5 * p + 4 * q + 40; };
      for (var c = Math.floor((contentW - 9 * gap - 2 * pad) / 8); c > c0; c--) {
        var p = Math.round(c / 2), q = 3;
        if (3 * sw(p, q) + 2 * trayGap <= contentW && 331 + 8 * c + 9 * gap + 2 * pad + sw(p, q) + 2 <= tg.height) { cell = c; pc = p; pg = q; slotM = 42; break; }
      }
      if (cell === c0) { pc = Math.floor((slotW - 16 - 4 * pg) / 5); }
      boardW = 8 * cell + 9 * gap + 2 * pad;
      slotPx = sw(pc, pg); if ((trayW - 3 * slotPx) % 2) slotPx -= 1;
    }
    var base = { tablet: tablet, wide: wide, colW: colW, padX: padX, pad: pad, gap: gap, cell: cell, boardW: boardW, pc: pc, pg: pg, slotH: 5 * pc + 4 * pg + slotM, slotM: slotM, trayGap: trayGap, slotPx: slotPx, slotGap: (trayW - 3 * slotPx) / 2, lift: Math.max(44, cell + 8) };
    return tg.height ? BG.fitHeight(base, tg) : base;
  };

  /* r6 (Q177–Q181, Q199–Q202): dopasowanie do wysokości okna — ekran mieści się bez przewijania do 375×548 (pion) i 852×340 (poziom).
     Kolejność (Q179): najpierw odstępy i ozdobne marginesy, potem (pion, Q199) seria i punkty w wierszu wyniku, potem plansza i trójka
     proporcjonalnie. Pole planszy nigdy < 32 px — niższe okno przewija ekran (minH). Wynik: layout, odstępy (sp), cell, pc, minH. */
  BG.MIN_CELL = 32;
  BG.fitHeight = function (g, tg) {
    var W = tg.width, H = tg.height, MIN = BG.MIN_CELL;
    var B = function (c) { return 8 * c + 9 * g.gap + 2 * g.pad; }, S = function (p) { return 5 * p + 4 * g.pg + (g.slotM || 18); };
    function withSizes(c, p, extra) {
      var o = {}; for (var k in g) o[k] = g[k];
      o.cell = c; o.boardW = B(c); o.pc = p; o.slotH = S(p); o.lift = Math.max(44, c + 8);
      for (var e in extra) o[e] = extra[e];
      return o;
    }
    if (g.wide) {
      /* mac-wide i laptop: siatka Q112; plansza od wysokości: 32 + nagłówek 56 + 16 + plansza z ramą (2 × 10) + 32 ≤ H. */
      var cw = Math.max(MIN, Math.min(g.cell, Math.floor((H - 156 - 9 * g.gap - 2 * g.pad) / 8)));
      /* r7.3: kolumna trójki = wynik 79 + pasek Podlewania 76 + trójka 116 + 3 odstępy 24 (343 px) + gniazdo karty ruchu (do 216 px);
         miejsce na kolumnę = H − 64 − 56. Gniazdo maleje na niskim oknie; komunikat zapisu (88 px), gdy się nie mieści, leży na wierszu wyniku (Q201). */
      /* r10.4 (Tomasz 2026-12-18 „czy na macu sadzonki ie sa za male ?”, decyzja Lidera): pole kawałka w trójce ok. 50% pola planszy (odstęp 3 px od pola
         24 px), slot mieści największy kawałek (5 pól, R-1.2) z marginesem; r10.5: 20 px z każdej strony (rama obrazu slotu ok. 14 px, dolny skos ok. 20 px;
         przy 8 px linia 5 leżała na ramie), wysokość + 2; gdy żadne pole nie spełnia warunków — pole i slot jak dotąd (margines 8 / 9 px); kolumna trójki = 3 sloty + 2 × 12 px, nie węższa niż 380 px, nie szersza niż
         miejsce obok planszy (okno − 2 × 40 − plansza − 72); wysokość kolumny (wynik 79 + pasek 76 + trójka + 3 × 24 + gniazdo karty ≥ 150) ogranicza pole. */
      var colH = H - 120, pcW = g.pc, pgW = g.pg, room = W - 80 - B(cw) - 72;
      var fitsW = function (p, q) { return 3 * (5 * p + 4 * q + 40) + 24 <= Math.max(380, room); };
      var SW = function (p, q) { return 5 * p + 4 * q + 42; }, mW = 18;
      for (var pt = Math.round(cw / 2); pt > g.pc; pt--) { var q = pt >= 24 ? 3 : 2; if (fitsW(pt, q) && 64 + 112 + 72 + SW(pt, q) + 150 <= colH) { pcW = pt; pgW = q; mW = 42; break; } }
      var slotHW = 5 * pcW + 4 * pgW + mW, slotPxW = 5 * pcW + 4 * pgW + mW - 2;
      var sideWW = Math.max(380, 3 * slotPxW + 24); slotPxW = Math.floor((sideWW - 24) / 3); if ((sideWW - 3 * slotPxW) % 2) slotPxW -= 1;
      /* r26: licznik celu 64, pasek Podlewania 112 (kwiat nie sięga licznika) */ var colFix = 64 + 112 + 72 + slotHW, slotH = Math.max(150, Math.min(216, colH - colFix));
      var o = withSizes(cw, pcW, { layout: 'wide', sp: { t: 32, b: 32 }, minH: B(cw) + 156, cardSlotH: slotH, saveOver: colH < colFix + slotH + 88, sideW: sideWW, slotPx: slotPxW, slotGap: (sideWW - 3 * slotPxW) / 2 });
      o.pg = pgW; o.slotH = slotHW; o.slotM = mW; return o;
    }
    if (W > H) {
      /* Telefon w poziomie (Q180, Q200): plansza po lewej na całą wysokość, po prawej kolumna 380 px: nagłówek, wynik, pasek, trójka. */
      var cl = Math.floor((H - 24 - 16 - 9 * g.gap - 2 * g.pad) / 8);
      cl = Math.max(MIN, Math.min(46, cl, Math.floor((W - 460 - 9 * g.gap - 2 * g.pad) / 8)));
      /* r15.1: od 660 px szerokości mieści się bez przewijania w poziomie: poniżej 739 px margines 12 px, odstęp od planszy 16 px, a kolumna zajmuje resztę okna (325–380 px). */
      var slim = W < 739, sideW = slim ? Math.max(325, Math.min(380, W - B(cl) - 40)) : 380, slotWl = (sideW - 24) / 3, pl = Math.floor((slotWl - 16 - 4 * g.pg) / 5), spx = Math.floor(slotWl);
      if ((sideW - 3 * spx) % 2) spx -= 1;
      /* r7 (Q232): kolumna = nagłówek 48 + wiersz poziomu 24 + wynik 58 + pasek 44 + trójka, przerwy 4 px. */
      var side = 48 + 24 + 58 + 44 + 4 * 4 + S(pl);
      /* r8.7: okno niższe niż 352 px (najwyższy panel — koniec wyzwania z nowym rekordem dnia, 336 px — plus margines 2 × 8 px) ma panele
         w wariancie ciasnym (panelTight: przerwy 5 px, wynik panelu 44 px; responsive-spec, „Niskie okna (r8.7)”). 852×340: kolumna 306 px
         (nagłówek 48, wiersz poziomu 24, wynik 58, pasek 44, trójka 116, przerwy 4 × 4) i plansza 295 px + 40 mieszczą się bez zmian kolumny. */
      return withSizes(cl, pl, { layout: 'landscape', slim: slim, sideW: sideW, slotPx: spx, slotGap: (sideW - 3 * spx) / 2, sp: { t: 12, b: 12 }, minH: Math.max(B(cl) + 40, side + 24), saveOver: true, panelTight: H < 352, saveBand: true });
    }
    /* Telefon w pionie. Wysokości: nagłówek 48, wynik 58, pasek 2 + 44, rama planszy wystaje 8 px. */
    /* r7 (Q232): wiersz poziomu 24 px pod nagłówkiem; najmniejsze odstępy: góra i dół 4, wynik 4, trójka 8 px.
       Wynik 4 px (nie 0): tabliczka wyniku wystaje 4 px w górę, tabliczka wiersza kończy się 2 px nad jego dołem — zostaje 2 px przerwy. */
    var NAT = { t: 59, b: 34, s: 8, g: g.tablet ? 44 : 16 }, MINSP = { t: 4, b: 4, s: 4, g: 8 };
    /* r7.3 (Q345): pasek Podlewania 2 + 54 px (było 2 + 44) — większa roślina (56×61) i odstęp od wyniku. */
    var need = function (sp, c, p, merged) { return sp.t + 48 + 24 + sp.s + 58 + (merged ? 12 : 56) + B(c) + sp.g + S(p) + sp.b; };
    var c0 = g.cell, p0 = g.pc, alert = 76;
    /* r8.7.2 (Q201, decyzja Reprezentanta 2026-12-04): saveBand — komunikat błędu zapisu w pasie w miejscu wiersza poziomu, cyfry wyniku
       widoczne (index.html, placeSave). Tam, gdzie komunikat nie mieści się w kolumnie (saveOver), w każdym układzie telefonu i w poziomie;
       w układzie naturalnym z miejscem na 76 px komunikat stoi w kolumnie między planszą a trójką (bez zmian). */
    if (H >= need(NAT, c0, p0)) return withSizes(c0, p0, { layout: 'phone', sp: NAT, minH: need(NAT, c0, p0), saveOver: W < 384 || H < need(NAT, c0, p0) + alert, saveBand: W < 384 || H < need(NAT, c0, p0) + alert });
    var slack = H - need(MINSP, c0, p0);
    if (slack >= 0) {
      var k = slack / (need(NAT, c0, p0) - need(MINSP, c0, p0)), sp = {};
      for (var key in NAT) sp[key] = Math.round(MINSP[key] + (NAT[key] - MINSP[key]) * k);
      return withSizes(c0, p0, { layout: 'phone', sp: sp, minH: need(sp, c0, p0), saveOver: true, saveBand: true });
    }
    for (var c = c0 - 1; c >= MIN; c--) {
      var p = Math.floor(p0 * c / c0);
      if (need(MINSP, c, p) <= H) return withSizes(c, p, { layout: 'phone', sp: MINSP, minH: need(MINSP, c, p), saveOver: true, saveBand: true });
    }
    /* Q199: seria i punkty ruchu w wierszu wyniku; pole 32 px; okno niższe niż ten układ przewija ekran (Q181: granica 375×548).
       r8.7: wiersz wyniku (58 px) ma po lewej pigułkę Podlewania z przyciskiem Konewki (wariant zwarty, 32 px, dolna krawędź 4 px nad dołem
       wiersza), po prawej wynik; pasek pod wierszem 12 px (rama planszy wysunięta 8 px + 4). Przy 375 px szerokości: 4 + 48 + 24 + 4 + 58 + 12
       + plansza 295 + 8 + trójka 91 + 4 = 548 px — 375×548 mieści się dokładnie; phone-merged obejmuje okna 548–591 px (od 592 px układ phone). */
    var pm = Math.floor(p0 * MIN / c0);
    return withSizes(MIN, pm, { layout: 'phone-merged', sp: MINSP, minH: need(MINSP, MIN, pm, true), saveOver: true, saveBand: true });
  };

  /* component.board-cell */
  BG.cell = function (o) {
    return h('div', { 'class': 'bg-cell', 'data-component-id': 'component.board-cell', 'data-element-id': o.elementId, 'data-variant': o.color ? 'filled' : 'empty', 'data-color': o.color || null, 'data-preview': o.preview || null, 'data-line': o.line || null, 'data-clearing': o.clearing ? 'true' : null });
  };
  /* r9: wariant pola — void (poza kształtem planszy: pola nie ma), obstacle (cegła, Kamień, pęknięty Kamień w data-color), filled, empty;
     data-ground soil | grass — ziemia albo zazielenione pole pod kaflem (widać na wolnym polu). */
  var OBSTACLES = { brick: 1, stone: 1, 'stone-cracked': 1 };
  function paintCell(el, s) {
    el.setAttribute('data-variant', s.color === 'void' ? 'void' : OBSTACLES[s.color] ? 'obstacle' : s.color ? 'filled' : 'empty');
    if (s.ground && s.color !== 'void') el.setAttribute('data-ground', s.ground); else el.removeAttribute('data-ground');
    var col = s.color === 'void' ? null : (s.color || s.previewColor);
    if (col) el.setAttribute('data-color', col); else el.removeAttribute('data-color');
    if (s.preview) el.setAttribute('data-preview', s.preview); else el.removeAttribute('data-preview');
    if (s.line) el.setAttribute('data-line', s.line); else el.removeAttribute('data-line');
    if (s.clearing) el.setAttribute('data-clearing', 'true'); else el.removeAttribute('data-clearing');
  }

  /* component.board */
  BG.board = function (o) {
    var g = o.geo, S = o.S, prefix = o.elementPrefix;
    var grid = h('div', { 'class': 'bg-grid' });
    var badges = h('div', { 'class': 'bg-badges' });
    /* r5: warstwa efektów (płatki, złoty błysk, kopie plakietek) — dekoracja nad polami, bez ID i bez wpływu na układ. */
    var fx = h('div', { 'class': 'bg-fx', 'aria-hidden': 'true' });
    var el = h('div', { 'class': 'bg-board', 'data-component-id': 'component.board', 'data-element-id': o.elementId, role: 'img', style: { '--cell': g.cell + 'px', '--gap': g.gap + 'px', '--pad': g.pad + 'px', width: g.boardW + 'px' } }, grid, badges, fx);
    var cells = [];
    for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++) {
      var ce = BG.cell({ elementId: prefix + 'cell-r' + (r + 1) + '-c' + (c + 1) });
      ce.style.setProperty('--cx', c); ce.style.setProperty('--cy', r);
      cells.push(ce); grid.append(ce);
    }
    var api = { el: el, grid: grid, cells: cells, fx: fx, geo: g };
    /* r14: koniec obrotu — zdejmuje obracaną kopię planszy i prostuje kulę. */
    api.turnOff = function () { if (api.turnEl) { api.turnEl.remove(); api.turnEl = null; } grid.classList.remove('is-turning'); if (api.globe) api.globe.turn(false); };
    /* Położenie pola i plakietki „×2” w układzie planszy (px od lewego górnego rogu planszy). */
    api.cellBox = function (i) { var pitch = g.cell + g.gap, start = g.pad + g.gap; return { x: start + (i % 8) * pitch, y: start + Math.floor(i / 8) * pitch, s: g.cell }; };
    api.badgePos = function (l) {
      var pitch = g.cell + g.gap, start = g.pad + g.gap;
      return { x: l.kind === 'row' ? g.boardW - start + 1 : start + l.index * pitch + g.cell / 2, y: l.kind === 'row' ? start + l.index * pitch + g.cell / 2 : start - 1 };
    };
    api.render = function (board, view) {
      view = view || {};
      var place = {}, line = {}, clearing = {};
      if (view.preview) {
        view.preview.cells.forEach(function (i) { place[i] = true; });
        view.preview.lines.forEach(function (l) { l.cells.forEach(function (i) { if (line[i] !== 'bonus') line[i] = l.mono ? 'bonus' : 'clear'; }); });
      }
      (view.clearing || []).forEach(function (i) { clearing[i] = true; });
      var ghost = {}; /* r11: ślad chwycenia na lodzie */
      if (view.preview) (view.preview.ghost || []).forEach(function (i) { if (!place[i]) ghost[i] = true; });
      var ground = view.ground || api.groundHold || (api.groundRef ? api.groundRef() : null); /* r14: groundHold — ziemia sprzed obrotu, dopóki plansza się nie obróci */
      api.preview = view.preview || null; api.hint();
      cells.forEach(function (ce, i) {
        paintCell(ce, { color: place[i] ? null : board[i], previewColor: place[i] ? view.previewColor : null, preview: place[i] ? 'place' : null, line: line[i], clearing: clearing[i], ground: ground ? ground[i] : null });
        ce.classList.toggle('is-slide-from', !!ghost[i]);
      });
      badges.replaceChildren();
      /* Korekta Q366 (Lider): plakietka „+500” tylko w podglądzie przeciągania (R-1.4); po ruchu premię pokazuje karta 3, nie plansza. */
      var lines = view.preview ? view.preview.lines : [];
      lines.filter(function (l) { return l.mono; }).forEach(function (l) {
        /* Plakietka nie zasłania żadnego pola (Q59): rząd — od prawej krawędzi ramki na wysokości rzędu;
           kolumna — nad górną krawędzią ramki nad kolumną. Pola zaczynają się pad + gap od krawędzi planszy. */
        var bp = api.badgePos(l);
        badges.append(h('span', { 'class': 'bg-badge is-' + l.kind, style: { left: bp.x + 'px', top: bp.y + 'px' } }, h('span', { 'class': 'bg-badge-bq', 'aria-hidden': 'true', html: BG.bouquetSVG(3) }), h('span', { 'class': 'bg-sr' }, S.bonus_sr))); /* r9.5: zamiast „+720” mały bukiet (Kolorowa rabata nie dodaje kwiatów) */
      });
      /* r9.9.5 (Reprezentant 2026-12-15, R-9.3): przeszkody (cegła, Kamień) liczą się jako zajęte; plansza w kształcie ma mianownik z liczby pól kształtu i nie mówi „8×8”. */
      var filled = board.filter(function (x) { return x && x !== 'void'; }).length;
      var existing = board.filter(function (x) { return x !== 'void'; }).length;
      api.label = existing === board.length ? BG.fmt(S.board_sr, { n: filled }) : BG.fmt(S.board_sr_shape, { n: filled, m: existing }); api.sr();
    };
    /* r14: podgląd pokazuje linię — kula się przechyla; Gil poleci — piórko leży na kwiecie, na którym usiądzie. */
    api.hint = function () { var p = api.preview; if (api.globe) api.globe.tilt(!!(p && p.lines.length)); if (api.gil) api.gil.feather(p && p.gilTo != null ? p.gilTo : null); };
    /* r13: opis planszy mówi też, przy którym rzędzie stoi Jeż. */
    api.sr = function () { el.setAttribute('aria-label', (api.label || '') + (api.hog ? '. ' + BG.fmt(S.board_hedgehog_sr, { n: api.hog.row + 1 }) : '')
      + (api.cat && api.cat.homeAt ? '. ' + (api.cat.row === null ? S.board_cat_sleep_sr : BG.fmt(S.board_cat_sr, { n: api.cat.row + 1 })) : '')
      + (api.sun ? '. ' + BG.fmt(S.board_sunray_sr, { n: api.sun.row + 1 }) : '')
      + (api.gil ? '. ' + (api.gil.at == null ? S.board_bullfinch_wait_sr : BG.fmt(S.board_bullfinch_sr, { r: Math.floor(api.gil.at / 8) + 1, c: api.gil.at % 8 + 1 })) : '')); };
    return api;
  };

  /* r11: płatek w kwiatach krainy ekranu (wiosna: petal-<kolor>, inne: petal-<kraina>-<kolor>). */
  BG.petalSrc = function (el, col) { var l = el && el.closest && el.closest('[data-land]'), k = l && l.getAttribute('data-land'); return 'assets/img/petal-' + ({ summer: 1, autumn: 1, winter: 1 }[k] ? k + '-' : '') + col + '.webp'; };
  /* r11: nazwy kwiatów krainy w celach, brakach i opisach. */
  BG.landStrings = function (S, land) { var o = S.land_colors && S.land_colors[land]; return o ? Object.assign({}, S, o) : S; };

  /* r11: stałe znaki zasady na planszy — misa fontanny i nurt kręgu (Krąg), strzałki lodu przy krawędzi i połysk (Ślizg), Jeż przy swoim rzędzie (r13),
     Śnieżna kula na ramie, Gil na kwiecie i oświetlony rząd (r14). marks — miejsca z próby: hedgehog i sunray (rząd 0–7), bullfinch (pole 0–63 albo null). */
  BG.ruleLayer = function (board, data, marks) {
    marks = marks || {};
    var on = {}; ((data && data.rules) || []).forEach(function (r) { on[r.kind] = r; });
    board.el.setAttribute('data-rules', Object.keys(on).join(' '));
    var layer = h('div', { 'class': 'bg-rulelayer', 'aria-hidden': 'true' }), pitch = board.cellBox(1).x - board.cellBox(0).x, s = board.cellBox(0).s;
    if (on.ring) { /* r15: fontanna należy do Kręgu; inne miejsce bez pól ma własny obiekt */ var b = board.cellBox(27); layer.append(h('div', { 'class': 'bg-basin', style: { left: b.x + 'px', top: b.y + 'px', width: pitch + s + 'px', height: pitch + s + 'px' }, html: '<img src="assets/img/rule-fountain-basin.webp" alt=""><i></i><i></i>' })); }
    /* r11 (Reprezentant 2026-12-23): Krąg to malowany kamienny kanał z wodą na 12 polach wokół misy; kierunek pokazuje płynący odblask i sam ruch, bez strzałek. */
    if (on.ring) { var r0 = board.cellBox(R.RING.reduce(function (a, b) { return Math.min(a, b); })), gp = pitch - s;
      board.grid.insertBefore(h('div', { 'class': 'bg-channel', 'aria-hidden': 'true', style: { left: r0.x - gp - board.geo.pad + 'px', top: r0.y - gp - board.geo.pad + 'px', width: 4 * pitch + gp + 'px', height: 4 * pitch + gp + 'px' }, html: '<b><i></i></b>' }), board.cells[0]); /* nad ziemią kształtu (.bg-shape), pod polami */
      R.RING.forEach(function (i) { board.cells[i].classList.add('is-ring'); }); }
    if (on.slide) { var d = on.slide.direction, ang = { right: 0, down: 90, left: 180, up: 270 }[d], W = board.geo.boardW, z = board.cellBox(63), vert = d === 'down' || d === 'up';
      for (var k = 0; k < 8; k++) { var q = board.cellBox(vert ? k : k * 8), edge = d === 'down' || d === 'right' ? (vert ? z.y : z.x) + s + (W - z.x - s) / 2 : (vert ? board.cellBox(0).y : board.cellBox(0).x) / 2;
        layer.append(h('span', { 'class': 'bg-current is-ice', style: { left: (vert ? q.x + s / 2 : edge) + 'px', top: (vert ? edge : q.y + s / 2) + 'px', '--a': ang + 'deg', '--sz': s * 0.36 + 'px' } })); } }
    /* r15 (Tomasz 2026-12-25): obiekt ogrodu stoi w miejscu bez pól; położenie i rozmiar w polach z danych poziomu. */
    /* Wewnątrz grządki (pola po wszystkich stronach) pod obiektem jest trawnik zamiast wewnętrznej ramy. */
    function inner(o) { return o.r > 0 && o.c > 0 && o.r + o.h < 8 && o.c + o.w < 8; }
    var OBJECT_ART = { tree: 'apple-tree', sapling: 'apple-tree', crates: 'wheelbarrow' }; /* do narysowania własnych plików (changelog r15) */
    ((data && data.objects) || []).filter(inner).forEach(function (o) { var gp = pitch - s, q = board.cellBox(o.r * 8 + o.c);
      board.grid.insertBefore(h('i', { 'class': 'bg-lawn', style: { left: q.x - gp - board.geo.pad + 'px', top: q.y - gp - board.geo.pad + 'px', width: o.w * pitch + gp + 'px', height: o.h * pitch + gp + 'px' } }), board.cells[0]); });
    ((data && data.objects) || []).forEach(function (o) { var b0 = board.cellBox(0), gap = pitch - s, b = { x: b0.x + o.c * pitch, y: b0.y + o.r * pitch };
      layer.append(h('img', { 'class': 'bg-object', 'data-component-id': 'component.board-object', 'data-object': o.art, src: 'assets/img/object-' + (OBJECT_ART[o.art] || o.art) + '.webp', alt: '', style: { left: b.x - gap + 'px', top: b.y - gap + 'px', width: o.w * pitch + gap + 'px', height: o.h * pitch + gap + 'px' } })); });
    board.el.insertBefore(layer, board.fx);
    if (on.hedgehog) BG.hedgehogMark(board, marks.hedgehog || 0);
    if (on.sunray) BG.sunrayMark(board, marks.sunray || 0);
    if (on.bullfinch) BG.bullfinchMark(board, marks.bullfinch);
    if (on.globe) BG.globeMark(board);
    return layer;
  };
  /* r13: component.hedgehog-mark — Jeż stoi przy lewym brzegu swojego rzędu na jasnym krążku (na planszy gry i w pokazie zasady). Krążek wchodzi na pierwsze pole
     rzędu najwyżej na 34% pola; nie przyjmuje dotyku. Na telefonie zajmuje też ramę planszy i margines ekranu.
     Znak rzędu to ciepłe światło na dnie pól tego rzędu (CSS --hogy), które przechodzi razem z Jeżem.
     size — średnica krążka; row — rząd planszy; place(row) ustawia go od razu; walk(…) i home(…) prowadzą Jeża w kroku zasady (BG.fx.ruleSteps). */
  /* Znak przy lewym brzegu rzędu (Jeż, słońce): prawie tak duży jak pole. Wchodzi na pierwsze pole najwyżej na edgeOver (34% pola), więc kwiat i ramka zostają czytelne. */
  BG.edgeOver = function (board) { return Math.round(board.geo.cell * 0.34); };
  BG.edgeSize = function (board) { var g = board.geo, room = g.wide || g.layout === 'landscape' || g.tablet ? g.cell : g.pad + g.gap + 16; return Math.round(Math.min(g.cell * 1.05, room + BG.edgeOver(board))); };
  BG.hedgehogMark = function (board, row, size, id) {
    var g = board.geo, d = size || BG.edgeSize(board), over = BG.edgeOver(board);
    var face = h('i', { html: '<img src="assets/img/idea-hedgehog.webp" alt="">' });
    var el = h('div', { 'class': 'bg-hog', 'data-component-id': 'component.hedgehog-mark', 'data-element-id': id || 'element.game.hedgehog', 'aria-hidden': 'true', style: { width: d + 'px', height: d + 'px' } }, h('b', {}), face);
    /* Pierwsze istniejące pole rzędu: w planszy o innym kształcie Jeż stoi przy jego brzegu, nie w pustce. */
    function spot(r) { var c = 0; while (c < 7 && board.cells[r * 8 + c].getAttribute('data-variant') === 'void') c++; var b = board.cellBox(r * 8 + c); return { x: b.x - d + over, y: b.y + (b.s - d) / 2 }; }
    var hog = { el: el, row: row, size: d, turn: 0 };
    hog.place = function (r, ms) { var p = spot(r); hog.row = r; el.style.transitionDuration = (ms || 0) + 'ms'; el.style.left = p.x + 'px'; el.style.top = p.y + 'px'; el.setAttribute('data-row', r + 1); board.el.style.setProperty('--hogms', (ms || 0) + 'ms'); board.el.style.setProperty('--hogy', r); board.sr(); };
    hog.reset = function (r) { hog.turn++; el.classList.remove('is-out', 'is-back', 'is-look'); face.style.transitionDuration = '0ms'; face.style.transform = ''; hog.place(r); };
    /* Jeż staje na polu i, urośnięty do wielkości kwiatu. */
    hog.walk = function (i, ms) { var b = board.cellBox(i), p = spot(hog.row), k = b.s * 1.08 / d; el.classList.add('is-out'); face.style.transitionDuration = ms + 'ms'; face.style.transform = 'translate(' + (b.x + b.s / 2 - p.x - d / 2) + 'px,' + (b.y + b.s / 2 - p.y - d / 2) + 'px) scale(' + k + ')'; };
    hog.home = function (r, ms) { el.classList.add('is-back'); face.style.transitionDuration = ms + 'ms'; face.style.transform = ''; hog.place(r, ms); };
    hog.rest = function () { el.classList.remove('is-out', 'is-back', 'is-look'); };
    board.hog = hog; board.el.append(el); hog.place(row);
    return hog;
  };

  /* r14: component.sunray-mark — słońce przy lewym brzegu oświetlonego rzędu i pas światła pod jego polami. Pas (.bg-sunband) leży pod polami i wystaje w odstępy
     jako złota smuga, a dno pól rozjaśnia ta sama warstwa co przy Jeżu (--hogy), mocniejsza i żółta. Kwiaty, ramki i podświetlenie linii są nad światłem. */
  /* Wielkość słońca z promieniami: 1,1 pola; na wąskim telefonie tyle, ile mieści się od krawędzi okna do 42% pierwszego pola, nie mniej niż 0,95 pola (wtedy wchodzi głębiej). edge — odległość
     pierwszego pola od krawędzi okna. Kwiat z pierwszego pola oświetlonego rzędu (.is-sunspot) rysuje się nad słońcem, więc widać go w całości. */
  BG.sunFit = function (cell, edge) {
    var d = Math.ceil(Math.max(cell * 0.95, Math.min(cell * 1.1, edge + cell * 0.42)));
    return { d: d, over: Math.max(cell * 0.36, d - edge) };
  };
  BG.fitSun = function (board) { if (board.sun && !board.sun.fixed) board.sun.fit(board.el.getBoundingClientRect().left + board.cellBox(0).x); };
  BG.sunrayMark = function (board, row, size, id) {
    var f0 = size ? { d: size, over: BG.edgeOver(board) } : BG.sunFit(board.geo.cell, 99), d = f0.d, over = f0.over, el = h('div', { 'class': 'bg-sun', 'data-component-id': 'component.sunray-mark', 'data-element-id': id || 'element.game.sunray', 'aria-hidden': 'true', style: { width: d + 'px', height: d + 'px' }, html: '<img src="assets/img/idea-sun.webp" alt="">' });
    var band = h('div', { 'class': 'bg-sunband', 'aria-hidden': 'true' }); board.grid.insertBefore(band, board.cells[0]);
    function real(r) { var o = []; for (var c = 0; c < 8; c++) if (board.cells[r * 8 + c].getAttribute('data-variant') !== 'void') o.push(c); return o; }
    var sun = { el: el, band: band, row: row, size: d, turn: 0, fixed: !!size };
    sun.fit = function (edge) { var f = BG.sunFit(board.geo.cell, edge); d = sun.size = f.d; over = f.over; el.style.width = el.style.height = d + 'px'; sun.place(sun.row); };
    sun.place = function (r, ms) {
      var o = real(r), a = board.cellBox(r * 8 + (o.length ? o[0] : 0)), z = board.cellBox(r * 8 + (o.length ? o[o.length - 1] : 7)), g = board.geo, off = g.pad;
      board.cells.forEach(function (c, i) { c.classList.toggle('is-sunspot', i === r * 8 + (o.length ? o[0] : 0)); });
      sun.row = r; el.style.transitionDuration = band.style.transitionDuration = (ms || 0) + 'ms';
      el.style.left = a.x - d + over + 'px'; el.style.top = a.y + (a.s - d) / 2 + 'px'; el.setAttribute('data-row', r + 1);
      band.style.left = a.x - off - g.gap + 'px'; band.style.width = z.x + z.s - a.x + 2 * g.gap + 'px'; band.style.top = a.y - off - g.gap + 'px'; band.style.height = a.s + 2 * g.gap + 'px';
      board.el.style.setProperty('--hogms', (ms || 0) + 'ms'); board.el.style.setProperty('--hogy', r); board.sr();
    };
    sun.reset = function (r) { sun.turn++; el.classList.remove('is-lit'); sun.place(r); };
    /* Światło schodzi o rząd; z ostatniego rzędu wraca do pierwszego: gaśnie i zapala się na górze. */
    sun.move = function (r, reduced) {
      if (reduced || r < sun.row) { [el, band].forEach(function (e) { BG.fx.play(e, 'fx-fade', reduced ? BG.MOTION.fade : BG.MOTION.sunWrap); }); BG.fx.play(board.el, 'is-hogfade', BG.MOTION.fade); sun.place(r); return; }
      sun.place(r, BG.MOTION.sunDrop);
    };
    board.sun = sun; board.el.append(el); sun.place(row);
    return sun;
  };
  /* r14: component.bullfinch-mark — Gil siedzi na górnym rogu pola swojego kwiatu, wielki jak pole i w połowie poza nim, więc kwiat i kolor ramki widać; nie przyjmuje dotyku. Bez kwiatu czeka na
     ramie nad pierwszą kolumną. feather(i) — piórko na kwiecie, na który poleci po ruchu z podglądu; fly(i) — przelot łukiem. */
  BG.bullfinchMark = function (board, at, size, id) {
    var g = board.geo, d = size || Math.round(g.cell * 1.05), f = Math.round(g.cell * 0.9), pre = id || 'element.game.bullfinch';
    var face = h('i', { html: '<img class="is-sit" src="assets/img/idea-bullfinch.webp" alt=""><img class="is-fly" src="assets/img/rule-bullfinch-fly.webp" alt="">' });
    var el = h('div', { 'class': 'bg-gil', 'data-component-id': 'component.bullfinch-mark', 'data-element-id': pre, 'aria-hidden': 'true', style: { width: d + 'px', height: d + 'px' } }, face);
    var fe = h('div', { 'class': 'bg-feather', 'data-element-id': pre + '-next', 'aria-hidden': 'true', hidden: 'hidden', style: { width: f + 'px', height: f + 'px' }, html: '<img src="assets/img/rule-feather.webp" alt="">' });
    function corner(i, s) { if (i == null) { var z = board.cellBox(0); return { x: z.x + (z.s - s) / 2, y: z.y - s * 0.7 }; } var b = board.cellBox(i); return { x: b.x + b.s - s * 0.5, y: b.y - s * 0.6 }; }
    var gil = { el: el, at: at == null ? null : at, size: d, turn: 0 };
    gil.place = function (i) { var q = corner(i, d); gil.at = i == null ? null : i; el.style.left = q.x + 'px'; el.style.top = q.y + 'px'; el.setAttribute('data-cell', i == null ? '' : i); board.sr(); };
    gil.reset = function (i) { gil.turn++; el.classList.remove('is-up', 'is-fly', 'is-left'); el.style.transitionDuration = '0ms'; face.style.animation = ''; gil.place(i); };
    /* Kwiat pod Gilem zakwitł: Gil podrywa się i czeka w powietrzu na ruch zasady. */
    gil.up = function () { el.classList.add('is-up'); };
    gil.fly = function (i, ms) {
      var a = parseFloat(el.style.left), q = corner(i, d), mine = ++gil.turn; el.classList.remove('is-up'); el.classList.add('is-fly'); el.classList.toggle('is-left', q.x < a);
      el.style.transitionDuration = ms + 'ms'; face.style.animation = 'bg-gil-arc ' + ms + 'ms ease-in-out'; gil.place(i);
      setTimeout(function () { if (gil.turn === mine) { gil.reset(gil.at); BG.fx.play(el, 'is-land', 200); } }, ms);
    };
    gil.move = function (i, reduced) { if (reduced) { gil.reset(i); BG.fx.fade(el); } else gil.fly(i, BG.MOTION.gilFly); };
    gil.feather = function (i) { if (i == null) { fe.hidden = true; return; } var b = board.cellBox(i); fe.hidden = false; fe.style.left = b.x + b.s - f * 0.72 + 'px'; fe.style.top = b.y - f * 0.36 + 'px'; fe.setAttribute('data-cell', i); };
    board.gil = gil; board.el.append(fe, el); gil.reset(at); board.hint();
    return gil;
  };
  /* r14: component.globe-mark — Śnieżna kula stoi na ramie planszy cały czas i przechyla się w prawo, gdy podgląd pokazuje linię (obrót po tym ruchu) i gdy plansza się
     obraca. Miejsce na telefonie i tablecie ustala BG.placeGlobe (r19); na Macu na górnej ramie przy prawym rogu. */
  BG.globeMark = function (board, size, id) {
    var g = board.geo, land = g.layout === 'landscape', d = size || (g.wide ? 90 : land ? 52 : g.tablet ? 92 : g.layout === 'phone-merged' ? 56 : 76), out = g.wide ? 10 : 8;
    var el = h('div', { 'class': 'bg-globe', 'data-component-id': 'component.globe-mark', 'data-element-id': id || 'element.game.globe', 'aria-hidden': 'true', html: '<img src="assets/img/rule-globe.webp" alt=""><i></i><i></i><i></i><i></i>' });
    var a = board.cellBox(0), z = board.cellBox(63);
    Object.assign(el.style, { width: d + 'px', height: d + 'px', left: (land ? a.x - d - 2 : g.layout === 'phone-merged' && !size ? (g.boardW - d) / 2 /* między Konewką a celem */ : z.x + z.s - d * (g.wide ? 1.7 : 1.15)) + 'px', top: (land ? g.boardW + out - d : 4 - out - d) + 'px' });
    var globe = { el: el, size: d }; globe.tilt = function (on) { el.classList.toggle('is-tilt', on); }; globe.turn = function (on) { el.classList.toggle('is-turn', on); };
    board.globe = globe; board.el.append(el); board.hint();
    return globe;
  };
  /* r31: component.cat-mark — kot na ramie planszy, w miejscu ozdoby na ramie (to samo obliczenie co kula: BG.placeGlobe). Jaka postać i gdzie stoi, wybiera się dla każdego
     ogrodu osobno (BG.FIGURES). Pozy: sleep (śpi i oddycha), idle (po 10 s bez ruchu macha ogonem), peek (otwiera oko), stretch (przeciąga się), dance (r33: po wygranej tańczy i się cieszy: 8 kroków po 0,6 s w pętli, dwa obrazy i ich lustra).
     r32: ruch, który zbija linię, daje stretch; położenie bez linii daje peek, ale co drugie (1., 3., 5.) i nie w trakcie innej reakcji; dwie linie jednym ruchem to jedno zbicie. Nie przyjmuje dotyku i nie wstrzymuje gry. */
  BG.FIGURES = { 1: { figure: 'cat', place: 'frame-right' }, 2: { figure: 'cat', place: 'frame-right', mischief: true }, 3: { figure: 'bee', place: 'frame-walk' } };
  /* r35: w tańcu kot miauczy (cat-meow) przy każdym podskoku: 1,8 s po początku tańca i co 2,4 s; prototyp nie ma dźwięku kota. */
  BG.CAT = { reaction: 2000, idleAfter: 10000, idle: 1600, /* r36: psocący kot */ wake: 1100, hop: 480, enter: 240, step: 200, swat: 110, swatRest: 130, fly: 620, exit: 520, home: 1000, doze: 900 };
  BG.catPoses = function (el, state, mischief) {
    el.className = 'bg-cat'; el.setAttribute('data-component-id', 'component.cat-mark'); el.setAttribute('data-state', state);
    el.replaceChildren.apply(el, ['sleep', 'tail', 'peek', 'stretch', 'dance', 'cheer'].concat(mischief ? ['watch', 'walk-1', 'walk-2', 'swat'] : []).map(function (n) { return h('img', { src: 'assets/img/cat-' + n + '.webp', alt: '', 'data-pose': n }); }));
    return el;
  };
  BG.catMark = function (board, still) {
    var holder = BG.globeMark(board, null, 'element.game.cat'), el = holder.el, timer = 0, idleTimer = 0, startTimer = 0, quiet = 0, busy = false;
    BG.catPoses(el, 'sleep');
    holder.tilt = holder.turn = function () {};
    function pose(state) { el.setAttribute('data-state', state); }
    function rest() { busy = false; clearTimeout(timer); clearTimeout(idleTimer); pose('sleep'); if (!still) idleTimer = setTimeout(function () { pose('idle'); timer = setTimeout(rest, BG.CAT.idle); }, BG.CAT.idleAfter); }
    function react(state) { clearTimeout(timer); clearTimeout(idleTimer); el.classList.remove('is-new'); void el.offsetWidth; el.classList.add('is-new'); pose(state); timer = setTimeout(rest, BG.CAT.reaction); }
    function soon(next, delay) { busy = true; clearTimeout(idleTimer); clearTimeout(startTimer); startTimer = setTimeout(function () { if (el.getAttribute('data-state') !== 'dance') react(next); }, delay || 0); }
    holder.cleared = function (delay) { soon('stretch', delay); };
    holder.moved = function (delay) { if (busy) return; quiet += 1; if (quiet % 2) soon('peek', delay); else rest(); };
    holder.dance = function () { clearTimeout(startTimer); clearTimeout(timer); clearTimeout(idleTimer); pose('dance'); };
    board.cat = holder; rest();
    return holder;
  };
  /* r38: component.bee-mark — przyjazna pszczoła Ogrodu 3 (Tomasz 2026-12-29). Spaceruje po wolnym odcinku górnej ramy (telefon w poziomie: górny pasek) od lewej do prawej i z powrotem,
     co kawałek przystaje i ogląda się w obie strony. Zbita linia: staje, trzepocze skrzydłami i lekko się unosi (buzz), potem idzie dalej; zbicie w trakcie brzęczenia zaczyna je od nowa.
     Położenie bez linii nic nie zmienia. Po wygranej tańczy w miejscu, co czwarty ruch podskakuje (w grze przy podskoku brzęczy). Nie przyjmuje dotyku i niczego nie wstrzymuje.
     Stoi: przed „Start” i w stałych klatkach — na początku drogi w pozie look. Ograniczenie ruchu: stoi, buzz przez 1 s, po wygranej dance. */
  BG.BEE = { step: 190, look: [450, 650, 550], buzz: 1150, flap: 45, lift: 0.2, calm: 1000, sway: 470, hop: 760, speed: { phone: 30, wide: 46 }, stop: { phone: 50, wide: 118 } };
  BG.beePoses = function (el, state) {
    el.className = 'bg-bee'; el.setAttribute('data-component-id', 'component.bee-mark'); el.setAttribute('data-state', state);
    el.replaceChildren(h('div', { 'class': 'bg-bee-body' }, ['look', 'walk-1', 'walk-2', 'buzz', 'buzz-2', 'dance'].map(function (n) { return h('img', { src: 'assets/img/bee-' + n + '.webp', alt: '', 'data-pose': n }); })));
    return el;
  };
  BG.beeMark = function (board, still) {
    var B = BG.BEE, g = board.geo, el = BG.beePoses(h('div', { 'data-element-id': 'element.game.bee', 'aria-hidden': 'true' }), 'look'), body = el.firstChild, land = g.layout === 'landscape' || g.layout === 'phone-merged', big = g.wide || g.tablet; /* niski telefon: nad ramą nie ma miejsca obok dwóch liczników */
    var room = 0, full = big ? 84 : g.layout === 'landscape' ? 50 : land ? 44 : 60, size = full, bee = { el: el, size: size, walk: true }, turn = 0, x = 0, path = { a: 0, b: 0 }, dir = 1, mode = 'look', set = false, gone = false;
    function put(nx, lift) { x = nx; el.style.transform = 'translate(' + nx + 'px,' + -(lift || 0) + 'px)'; }
    function face(left) { body.style.scale = left ? '-1 1' : 'none'; }
    function pose(s) { mode = s; el.setAttribute('data-state', s); }
    function later(ms, fn) { var mine = turn; setTimeout(function () { if (turn === mine && el.isConnected) fn(); }, ms); }
    function run(ms, frame, done) { var mine = turn, t0 = performance.now(); (function tick() { if (turn !== mine || !el.isConnected) return; var t = Math.min(ms, performance.now() - t0); frame(t); if (t < ms) requestAnimationFrame(tick); else done(); })(); }
    function quiet() { return still || BG.fx.reduced(); }
    function look() { pose('look'); if (quiet()) return; later(B.look[0], function () { face(dir > 0); later(B.look[1], function () { face(dir < 0); later(B.look[2], go); }); }); }
    function go() { var len = path.b - path.a; if (len < 8) { look(); return; }
      if (dir > 0 && x >= path.b - 1) dir = -1; else if (dir < 0 && x <= path.a + 1) dir = 1;
      var part = len / Math.max(1, Math.round(len / B.stop[big ? 'wide' : 'phone'])), to = Math.max(path.a, Math.min(path.b, x + dir * part)), from = x, ms = Math.abs(to - from) / B.speed[big ? 'wide' : 'phone'] * 1000;
      gone = true; face(dir < 0); pose('walk'); run(ms, function (t) { put(from + (to - from) * t / ms, Math.floor(t / B.step) % 2 ? 0 : 1.5); }, function () { put(to); look(); }); }
    bee.cleared = function (delay) { turn++; put(x); if (mode === 'walk') pose('look'); later(delay || 0, function () { pose('buzz');
      if (quiet()) { later(B.calm, look); return; }
      run(B.buzz, function (t) { put(x, Math.sin(t / B.buzz * Math.PI) * Math.min(size * B.lift, room)); }, function () { put(x); pose('look'); later(250, go); }); }); };
    bee.moved = function () {};
    bee.dance = function () { turn++; put(x); face(false); pose('dance'); if (quiet()) return; (function beat(k) { var hop = k % 4 === 3; face(k % 2 === 1);
      body.animate(hop ? [{ translate: '0 0' }, { translate: '0 ' + -Math.min(size * 0.28, room + size * 0.12) + 'px' }, { translate: '0 0' }] : [{ rotate: '0deg' }, { rotate: '-7deg' }, { rotate: '0deg' }], { duration: hop ? 640 : 460, easing: 'ease-in-out' }); later(hop ? B.hop : B.sway, function () { beat(k + 1); }); })(0); };
    bee.show = function (state) { turn++; gone = set = true; pose(state); gone = false; };
    bee.tilt = bee.turn = function () {};
    /* Droga: najdłuższy wolny odcinek górnej ramy; na telefonie w poziomie i na niskim telefonie górny pasek między domem a przełącznikami. Obraz ma u góry 14% przezroczystego marginesu;
       podskok i uniesienie (room) kończą się przed licznikiem nad pszczołą. o: jak w BG.placeGlobe. */
    bee.place = function (o) {
      var br = board.el.getBoundingClientRect(), k = br.width / board.el.offsetWidth || 1, a = board.cellBox(0), z = board.cellBox(63), box = function (n) { var r = n.getBoundingClientRect(); return { l: (r.left - br.left) / k, r: (r.right - br.left) / k, t: (r.top - br.top) / k, b: (r.bottom - br.top) / k }; };
      var from, to, top, taken = []; size = full;
      if (land) { var hd = box(o.head); from = box(o.head.firstChild).r + 8; to = box(o.head.lastChild).l - 8 - size; top = hd.b - size; room = Math.max(0, hd.t - (top + size * 0.14) + 4); if (room < 4) room = 4; }
      else { var foot = g.wide ? -3 : 1; top = foot - size; var near = [o.head && o.head.firstChild, o.head && o.head.lastChild, o.strip && (o.strip.querySelector('.bg-combo') || o.strip.firstChild), o.goal, o.root && o.root.querySelector('[data-element-id="element.game.level"]')].filter(Boolean).map(box).filter(function (q) { return q.r > q.l; }); taken = near.filter(function (q) { return q.b > top + size * 0.14 - 3 && q.t < top + size; }).sort(function (p, q) { return p.l - q.l; });
        var at = a.x - 2, end = z.x + z.s + 2, best = [at, at]; taken.concat([{ l: end + 8, r: end + 8 }]).forEach(function (q) { var stop = Math.min(q.l - 8, end); if (stop - at > best[1] - best[0]) best = [at, stop]; at = Math.max(at, q.r + 8); }); from = best[0]; size = Math.max(z.s * 1.3, Math.min(full, best[1] - from)); top = foot - size; to = best[1] - size; room = Math.max(0, near.reduce(function (m, q) { return q.b <= top + size * 0.14 && q.r > from && q.l < best[1] ? Math.min(m, top + size * 0.14 - q.b - 1) : m; }, size)); }
      path = { a: from, b: Math.max(from, to) }; bee.path = path; bee.size = size; el.dataset.path = Math.round(path.a) + ':' + Math.round(path.b) + ' unosi ' + Math.round(room); Object.assign(el.style, { width: size + 'px', height: size + 'px', left: 0, top: top + 'px' });
      if (!gone) put(path.a); else put(Math.max(path.a, Math.min(path.b, x))); if (!set) { set = true; look(); }
    };
    board.globe = board.cat = bee; board.el.append(el);
    return bee;
  };
  /* r36: psocący kot (component.cat-mark, zasada `cat`, Ogród 2; Tomasz 2026-12-29). Śpi na ramie („z z Z”). Zbicie go budzi: przeciąga się i siada obok planszy przy najpełniejszym rzędzie,
     który jest obwiedziony (element.game.cat-row); gdy inny rząd jest pełniejszy, przeskakuje do niego. Następne zbicie to psota (krok `cat` w BG.fx.ruleSteps): przechodzi przez rząd od prawej
     do lewej, łapą strąca kwiaty, a ziemia za nim wysycha. Potem wraca na ramę i zasypia. Położenie bez linii: 1., 3., 5. macha ogonem (śpi) albo się porusza (czuwa).
     Pozy: sleep, idle, stretch, walk, watch, swat, dance. o: { size, id, home: { x, y, d }, awake, S }. Dźwięki (w grze): cat-meow przy przebudzeniu, wejściu w rząd i podskoku tańca, cat-purr przez sen i po psocie. */
  BG.catRule = function (board, still, o) {
    o = o || {};
    var pre = o.id || 'element.game.cat', holder = BG.globeMark(board, o.size, pre), el = holder.el, C = BG.CAT, g = board.geo, turn = 0, idleTimer = 0, quiet = 0;
    var lit = h('div', { 'class': 'bg-cat-row', 'data-element-id': pre + '-row', 'aria-hidden': 'true', hidden: 'hidden' });
    BG.catPoses(el, 'sleep', true); el.classList.add('is-mischief'); el.append(h('span', { 'class': 'bg-cat-zz', html: '<i>z</i><i>z</i><i>Z</i>' })); board.el.insertBefore(lit, el);
    holder.tilt = holder.turn = function () {}; holder.row = null; holder.awake = false;
    holder.homeAt = o.home || { x: parseFloat(el.style.left), y: parseFloat(el.style.top), d: holder.size };
    function lane(r) { var on = []; for (var c = 0; c < 8; c++) if (board.cells[r * 8 + c].getAttribute('data-variant') !== 'void') on.push(r * 8 + c); return { a: board.cellBox(on[0]), z: board.cellBox(on[on.length - 1]) }; }
    /* Obok planszy przy prawym brzegu rzędu. Telefon w pionie: duży, ogon może wyjść za ekran; zachodzi najwyżej na brzeg ostatniego pola. Obok panelu: mieści się przed nim. */
    function beside(r) {
      var L = lane(r), s = L.z.s, edge = L.z.x + s, d = s * 1.6, x = edge + g.pad + g.gap + 1, side = board.el.nextElementSibling, root = board.el.closest('.bg-surface');
      if (!o.home && root && board.el.offsetWidth) { var br = board.el.getBoundingClientRect(), k = br.width / board.el.offsetWidth || 1, panel = side && side.classList.contains('bg-side'), room = ((panel ? side.getBoundingClientRect().left : root.getBoundingClientRect().right) - br.left) / k;
        if (panel) { d = Math.min(d, (room - edge + s * 0.24) / 0.94); x = Math.min(x, room - d * 0.94); } else x = Math.min(x, room - d * 0.66); }
      return { x: x, y: L.z.y + s - d + 3, d: d };
    }
    function inRow(r, c) { var L = lane(r), s = L.a.s, d = s * 1.62; return { x: L.a.x + c * (s + g.gap) + s / 2 - d * 0.36, y: L.a.y + s - d + 2, d: d }; }
    function put(p, ms, ease) { el.style.transition = ms ? ['left', 'top', 'width', 'height'].map(function (n) { return n + ' ' + ms + 'ms ' + (ease || 'linear'); }).join(',') : 'none'; Object.assign(el.style, { left: p.x + 'px', top: p.y + 'px', width: p.d + 'px', height: p.d + 'px' }); if (!ms) void el.offsetWidth; }
    function pose(s, right) { el.setAttribute('data-state', s); el.classList.toggle('is-right', !!right); }
    function later(ms, fn) { var mine = turn; setTimeout(function () { if (turn === mine) fn(); }, ms); }
    function light(r) { if (r === null) { lit.hidden = true; return; } var L = lane(r); lit.hidden = false; Object.assign(lit.style, { left: L.a.x - 3 + 'px', top: L.a.y - 3 + 'px', width: L.z.x + L.z.s - L.a.x + 6 + 'px', height: L.a.s + 6 + 'px' }); }
    function rest() { clearTimeout(idleTimer); if (!still) idleTimer = setTimeout(function () { stir(); rest(); }, C.idleAfter); }
    function stir() { var s = el.getAttribute('data-state'); if (s === 'sleep') { pose('idle'); later(C.idle, function () { if (el.getAttribute('data-state') === 'idle') pose('sleep'); }); } else if (s === 'watch') BG.fx.play(el, 'is-stir', 700); }
    function hop(p, ms) { pose('walk'); put(p, ms, 'ease-in-out'); BG.fx.play(el, 'is-hop', ms); }
    function sit(r, ms) { holder.row = r; light(r); if (ms) { hop(beside(r), ms); later(ms, function () { pose('watch'); }); } else { put(beside(r)); pose('watch'); } el.setAttribute('data-row', r + 1); board.sr(); }
    function sleep() { put(holder.homeAt); pose('sleep'); }
    function off() { holder.row = null; holder.awake = false; light(null); el.removeAttribute('data-row'); board.sr(); }
    holder.reset = function (awake, b) { turn++; quiet = 0; if (awake) { holder.awake = true; sit(R.fullestRow(b)); } else { off(); sleep(); } rest(); };
    /* Miejsce na ramie policzył układ (BG.placeGlobe): kot, który jest gdzie indziej, zostaje przy swoim rzędzie. */
    holder.placed = function (wideLeft) { if (g.wide && !o.home) holder.homeAt.x = wideLeft; if (!g.wide) holder.homeAt = { x: parseFloat(el.style.left), y: parseFloat(el.style.top), d: holder.size }; if (holder.awake && holder.row !== null) { put(beside(holder.row)); light(holder.row); } else put(holder.homeAt); };
    holder.wake = function (delay, b) { turn++; clearTimeout(idleTimer); holder.awake = true; holder.row = R.fullestRow(b);
      if (BG.fx.reduced()) { later(delay, function () { sit(holder.row); BG.fx.fade(el); rest(); }); return; }
      later(delay, function () { put(holder.homeAt); pose('stretch'); el.classList.remove('is-new'); void el.offsetWidth; el.classList.add('is-new'); later(C.wake, function () { sit(holder.row, C.hop); rest(); }); }); };
    /* Po każdym ruchu: s — stan próby po ruchu. Psotę prowadzi krok zasady, a nie ta funkcja. */
    holder.cleared = function (delay, s) { quiet = 0; if (s.cat && s.cat.awake) holder.wake(delay, s.board); };
    holder.moved = function (delay, s) {
      rest(); quiet += 1;
      if (holder.awake) { var r = R.fullestRow(s.board); if (r !== holder.row) { var seated = !lit.hidden; holder.row = r; if (seated) { turn++; later(delay, function () { sit(r, BG.fx.reduced() ? 0 : C.hop); }); } return; } }
      if (quiet % 2 === 1) later(delay, stir); /* 1., 3., 5. jak w Ogrodzie 1 */
    };
    /* Psota: zwraca czas, przez który gra czeka. land(m) — kwiat dotarł na nowe pole, dry(i) — pole wyschło, end() — koniec. */
    holder.prank = function (st, land, dry, end) {
      turn++; clearTimeout(idleTimer); var t = 0, last = 0, L = lane(st.row), by = {}, first = Math.round((L.a.x - board.cellBox(0).x) / (L.a.s + g.gap)), n = Math.round((L.z.x - L.a.x) / (L.a.s + g.gap)) + 1;
      st.moves.forEach(function (m) { by[m.from] = m; });
      if (BG.fx.reduced()) { holder.row = st.row; el.setAttribute('data-row', st.row + 1); light(st.row); put(inRow(st.row, n - 1)); pose('swat'); later(1000, function () { st.moves.forEach(land); st.dried.forEach(dry); off(); sleep(); BG.fx.fade(el); rest(); end(); }); return 1100; }
      var there = !lit.hidden && holder.row === st.row; holder.row = st.row; el.setAttribute('data-row', st.row + 1);
      if (!there) { light(st.row); hop(beside(st.row), C.hop); t = C.hop; }
      later(t, function () { pose('walk'); put(inRow(st.row, n), C.enter); light(null); }); t += C.enter;
      for (var c = n - 1; c >= 0; c--) (function (c) {
        var i = st.row * 8 + first + c, m = by[i];
        if (m) { later(t, function () { pose('swat'); }); t += C.swat; later(t, function () { fling(m); }); last = t + C.fly; later(last, function () { land(m); }); t += C.swatRest; }
        later(t, function () { pose('walk'); put(inRow(st.row, c), C.step); }); t += C.step;
        if (st.dried.indexOf(i) >= 0) later(t, function () { dry(i); });
      })(c);
      function fling(m) { var a = board.cellBox(m.from), z = board.cellBox(m.to); board.cells[m.from].setAttribute('data-variant', 'empty'); board.cells[m.from].removeAttribute('data-color'); holder.lift(m);
        var e = h('div', { 'class': 'bg-cell fx-tile fx-catfly', 'data-variant': 'filled', 'data-color': m.v, style: { left: a.x + 'px', top: a.y + 'px', width: a.s + 'px', height: a.s + 'px', '--cell': a.s + 'px', '--dy': z.y - a.y + 'px', '--up': (z.y - a.y) / 2 - a.s * 0.9 + 'px', animationDuration: C.fly + 'ms' } }); board.fx.append(e); setTimeout(function () { e.remove(); }, C.fly); }
      t = Math.max(t, last) + 60;
      later(t, function () { off(); end(); rest();
        var home = holder.homeAt, corner = { x: Math.min(L.a.x - 6, home.x), y: home.y, d: home.d };
        if (home.x > g.boardW) { pose('walk', true); put(home, C.home, 'ease-in-out'); later(C.home, function () { pose('stretch'); later(C.doze, sleep); }); return; } /* telefon w poziomie: miejsce kota jest obok planszy */
        pose('walk', true); put(corner, C.exit, 'ease-in-out'); BG.fx.play(el, 'is-hop', C.exit);
        later(C.exit, function () { put(home, C.home); later(C.home, function () { pose('stretch'); later(C.doze, sleep); }); }); });
      return t;
    };
    holder.lift = function () {};
    holder.dance = function () { turn++; clearTimeout(idleTimer); var away = holder.awake; off(); if (away && !BG.fx.reduced()) { hop(holder.homeAt, C.hop); later(C.hop, function () { pose('dance'); }); } else { put(holder.homeAt); pose('dance'); } };
    holder.state = function () { return el.getAttribute('data-state'); };
    board.cat = holder; holder.reset(!!o.awake, o.board);
    return holder;
  };
  /* r19: miejsce Śnieżnej kuli. Telefon i tablet w pionie: kula na prawym rogu ramy, znak zasady na lewo od niej (na telefonie sam obrazek 44 px), odstęp 8 px od znaku
     i od doniczki; gdy brakuje szerokości, maleje kula, najniżej do 1,3 pola. phone-merged: środek wolnego miejsca między doniczką a licznikiem celu.
     Telefon w poziomie: na górnym pasku, między domem a przełącznikami dźwięku, 50 px (nad planszą i obok niej nie ma miejsca we wszystkich oknach). */
  BG.placeGlobe = function (board, o) {
    var g = board.geo, gl = board.globe; if (!gl) return; if (gl.walk) { gl.place(o); return; } if (g.wide) { /* r36: na niskim oknie Maca ozdoba nie zasłania nazwy ogrodu: przesuwa się w lewo, 8 px przed nią */
      var nm = o.root && o.root.querySelector('[data-element-id="element.game.level"]'), was = gl.wideLeft === undefined ? (gl.wideLeft = parseFloat(gl.el.style.left)) : gl.wideLeft, at0 = was;
      if (nm) { var nb = nm.getBoundingClientRect(), bb = board.el.getBoundingClientRect(), kk = bb.width / board.el.offsetWidth || 1; if ((nb.bottom - bb.top) / kk > -6 - gl.size && nb.width) at0 = Math.min(was, (nb.left - bb.left) / kk - 8 - 1.12 * gl.size); }
      gl.el.style.left = at0 + 'px'; if (gl.placed) gl.placed(at0); return; }
    var GAP = 8, br = board.el.getBoundingClientRect(), k = br.width / board.el.offsetWidth || 1, X = function (n, side) { return (n.getBoundingClientRect()[side] - br.left) / k; };
    var z = board.cellBox(63), min = z.s * 1.3, base = gl.base || (gl.base = gl.size), d = base, left, top;
    if (g.layout === 'landscape') { /* górny pasek, w środku między domem a przełącznikami dźwięku */
      var l = X(o.head.firstChild, 'right'), r = X(o.head.lastChild, 'left');
      d = 50; left = (l + r - 1.12 * d) / 2; top = (o.head.getBoundingClientRect().bottom - br.top) / k - d;
    } else {
      var from = X(o.strip.querySelector('.bg-combo') || o.strip.firstChild, 'right');
      if (g.layout === 'phone-merged') { var to = X(o.goal, 'left'); d = Math.max(min, Math.min(d, (to - from - 2 * GAP) / 1.12)); left = (from + to - 1.12 * d) / 2; /* 1,12: kula przechylona w prawo */ }
      else {
        if (!g.tablet && o.sign) o.sign.classList.add('is-art');
        var w = o.sign ? o.sign.offsetWidth : 0, right = z.x + z.s;
        d = Math.max(min, Math.min(d, (right - from - (w ? w + 2 * GAP : GAP)) / 1.15)); left = right - 1.15 * d;
        if (o.sign) o.sign.style.marginRight = X(o.strip, 'right') - left + GAP + 'px';
      }
      top = -4 - d;
    }
    gl.size = d; Object.assign(gl.el.style, { width: d + 'px', height: d + 'px', left: left + 'px', top: top + 'px' }); if (gl.placed) gl.placed(); /* r36 */
  };

  /* component.piece */
  BG.piece = function (o) {
    var sh = R.shape(o.piece.shape), S = o.S, n = sh.cells.length;
    var on = {}; sh.cells.forEach(function (p) { on[p[0] * 10 + p[1]] = true; });
    var el = h('div', merge({ 'class': 'bg-piece', 'data-component-id': 'component.piece', 'data-element-id': o.elementId, 'data-variant': o.variant || 'tray', 'data-shape': sh.id, 'data-color': o.piece.color, role: 'img', 'aria-roledescription': S.piece_role, 'aria-label': BG.fmt(S.piece_sr, { n: n, cells: BG.cellsWord(n, S), color: S.colors[o.piece.color] }), style: { '--w': sh.w, '--cell': o.cell + 'px', '--gap': o.gap + 'px' } }, ia(o)));
    for (var y = 0; y < sh.h; y++) for (var x = 0; x < sh.w; x++) {
      var c = h('div', { 'class': 'bg-cell' + (on[y * 10 + x] ? '' : ' is-gap'), 'data-variant': on[y * 10 + x] ? 'filled' : 'empty', 'data-color': on[y * 10 + x] ? o.piece.color : null, 'aria-hidden': 'true' });
      el.append(c);
    }
    el._shape = sh;
    return el;
  };

  /* component.piece-tray */
  BG.tray = function (o) {
    var g = o.geo;
    var el = h('div', { 'class': 'bg-tray', 'data-component-id': 'component.piece-tray', 'data-element-id': o.elementId, role: 'group', 'aria-label': o.S.tray_sr, style: { '--slot-h': g.slotH + 'px', '--tray-gap': g.slotGap + 'px', '--slot-w': g.slotPx + 'px' } });
    var slots = [0, 1, 2].map(function () { var s = h('div', { 'class': 'bg-slot' }); el.append(s); return s; });
    return {
      el: el, slots: slots, pieces: [null, null, null],
      render: function (tray, makePiece) {
        var self = this;
        tray.forEach(function (p, i) {
          slots[i].replaceChildren();
          /* r8.4: trójka jest zawsze pełna (R-1.1, Q442) — wariant slotu empty i tekst slot_empty_sr usunięte. */
          slots[i].setAttribute('data-variant', 'filled');
          if (!p) { self.pieces[i] = null; return; }
          var pe = makePiece(p, i);
          slots[i].append(pe); self.pieces[i] = pe;
        });
      }
    };
  };

  /* component.score-display */
  /* r7: roślina „Podlewania” — własny rysunek SVG w stylu kafli (gradienty, połysk, ciemny obrys). Stopnie: 1 kiełek (×2), 2 listki (×3),
     3 pąk (×4), 4 kwiat (×5), 5 złoty kwiat z blaskiem (×6+). Stopień czytelny z kształtu (liczba liści, pąk, płatki, promienie blasku). */
  var plantSeq = 0;
  BG.plantSVG = function (stage) {
    var u = 'pl' + (++plantSeq);
    var stemTop = [0, 25, 19, 15, 13, 12][stage];
    var defs = '<defs>' +
      '<linearGradient id="' + u + 'p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F08A55"/><stop offset=".55" stop-color="#D2582B"/><stop offset="1" stop-color="#9C3A17"/></linearGradient>' +
      '<radialGradient id="' + u + 'l" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#C8F27A"/><stop offset=".55" stop-color="#58C042"/><stop offset="1" stop-color="#23862F"/></radialGradient>' +
      '<radialGradient id="' + u + 'f" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#FFD3E6"/><stop offset=".5" stop-color="#FF7FB5"/><stop offset="1" stop-color="#D4306F"/></radialGradient>' +
      '<radialGradient id="' + u + 'g" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#FFF6C2"/><stop offset=".5" stop-color="#FFD24A"/><stop offset="1" stop-color="#E08E0B"/></radialGradient>' +
      '<radialGradient id="' + u + 'h" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF3A0" stop-opacity=".95"/><stop offset="1" stop-color="#FFD24A" stop-opacity="0"/></radialGradient>' +
      '</defs>';
    var leaf = function (x, y, rot, s) {
      return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')"><path d="M0 0C3 -5 10 -6 13 -2C10 2 4 3 0 0Z" fill="url(#' + u + 'l)" stroke="#1E5E22" stroke-width="1.1" stroke-linejoin="round"/>' +
        '<path d="M2 -1.2C5 -3 8 -3.4 10 -2.6" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1" stroke-linecap="round"/></g>';
    };
    var plant = '<path d="M20 34V' + stemTop + '" stroke="#2E7D32" stroke-width="2.6" stroke-linecap="round"/><path d="M19.2 33V' + (stemTop + 2) + '" stroke="#8BD66A" stroke-width=".9" stroke-linecap="round"/>';
    if (stage === 1) plant += leaf(20, 27, -150, .8) + leaf(20, 27, -30, .8);
    if (stage >= 2) plant += leaf(20, 29, -155, .95) + leaf(20, 29, -25, .95) + leaf(20, 23, -140, .75) + leaf(20, 23, -40, .75);
    if (stage === 3) plant += '<path d="M16.5 15C16.5 10 20 7 20 7S23.5 10 23.5 15C23.5 17 22 18 20 18S16.5 17 16.5 15Z" fill="url(#' + u + 'f)" stroke="#8E1E4A" stroke-width="1.1"/>' +
      '<path d="M16.6 15.5L14.8 18.5M23.4 15.5L25.2 18.5" stroke="#2E7D32" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="18.7" cy="11.5" rx="1" ry="2" fill="#fff" opacity=".75"/>';
    if (stage >= 4) {
      var gold = stage >= 5, fill = 'url(#' + u + (gold ? 'g' : 'f') + ')', edge = gold ? '#9A5A06' : '#8E1E4A', cy = stemTop - 1;
      if (gold) plant = '<circle cx="20" cy="' + cy + '" r="15" fill="url(#' + u + 'h)"/>' +
        [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<path d="M20 ' + (cy - 12) + 'V' + (cy - 15) + '" stroke="#FFD24A" stroke-width="1.6" stroke-linecap="round" transform="rotate(' + a + ' 20 ' + cy + ')"/>'; }).join('') + plant;
      for (var i = 0; i < 5; i++) plant += '<ellipse cx="20" cy="' + (cy - 5) + '" rx="3.6" ry="5" fill="' + fill + '" stroke="' + edge + '" stroke-width="1" transform="rotate(' + (i * 72) + ' 20 ' + cy + ')"/>';
      plant += '<circle cx="20" cy="' + cy + '" r="3.2" fill="' + (gold ? '#F07A12' : '#FFD24A') + '" stroke="' + edge + '" stroke-width="1"/><circle cx="19" cy="' + (cy - 1) + '" r="1" fill="#fff" opacity=".8"/>';
    }
    var pot = '<path d="M12 33H28L26.2 43H13.8Z" fill="url(#' + u + 'p)" stroke="#6E260D" stroke-width="1.1" stroke-linejoin="round"/>' +
      '<rect x="10.5" y="31" width="19" height="4.2" rx="1.6" fill="url(#' + u + 'p)" stroke="#6E260D" stroke-width="1.1"/>' +
      '<path d="M13 32.4H22" stroke="#FFD0B0" stroke-width="1" stroke-linecap="round" opacity=".8"/><ellipse cx="20" cy="31.3" rx="7.5" ry="1.4" fill="#5A3218"/>';
    return '<svg class="bg-plant-svg" viewBox="0 0 40 44" aria-hidden="true">' + defs + '<g class="bg-plant-top">' + plant + '</g>' + pot + '</svg>';
  };
  BG.dropSVG = function (full) {
    return '<svg viewBox="0 0 10 13" aria-hidden="true"><path d="M5 .8C5 .8 1 5.6 1 8.4A4 4 0 0 0 9 8.4C9 5.6 5 .8 5 .8Z" fill="' + (full ? '#4FB3F2' : 'none') + '" stroke="' + (full ? '#145C9E' : '#7A6A55') + '" stroke-width="1.2"' + (full ? '' : ' stroke-dasharray="2 1.4"') + '/>' +
      (full ? '<ellipse cx="3.8" cy="7.4" rx=".9" ry="1.6" fill="#fff" opacity=".8"/>' : '') + '</svg>';
  };
  /* r7.3 (Q355–Q359): stopień rośliny z liczby kropelek: 0 — kiełek (plant-1), 1 — pąk (plant-3), 2 — kwiat (plant-4),
     3 (tylko w święcie) — kwiat, który rozkwita w złoty (plant-5). Obraz listków (plant-2) i zwiędłej rośliny nie są już używane. */
  BG.plantStage = function (d) { return d >= 3 ? 4 : [1, 3, 4][Math.max(0, d)]; };
  /* component.combo-badge — „Podlewanie” (r7.3, Q355–Q359): kwiatek w doniczce i trzy kropelki (pełne = zebrane, puste = brakujące).
     Kwiatek rośnie z liczbą kropelek; zawsze widoczny w grze (także 0 kropelek); bez „×c”, bez więdnięcia. Przy 3 kropelkach — święto
     (component.full-watering), potem 0 i nadmiar. o: { drops 0–3, S, elementId } */
  BG.comboBadge = function (o) {
    var drops = Math.max(0, Math.min(3, o.drops || 0)), stage = BG.plantStage(drops);
    /* r8.2 (Tomasz 2026-11-28): podlewanie ożywia kwiatek — ta sama doniczka, nad nią roślina w 4 stanach (0 kropelek uschnięta,
       1 odżywa, 2 rozwija się, 3 pełny rozkwit), większa niż doniczka i wychodząca ponad pigułkę; nowy stan wyrasta (BG.fx.grow). */
    var plant = h('span', { 'class': 'bg-plant', 'data-img': String(stage), 'data-growth': String(drops + 1) },
      h('img', { 'class': 'bg-plant-grow', src: 'assets/img/plant-stage-' + (drops + 1) + '.webp', alt: '', draggable: 'false' }),
      h('img', { 'class': 'bg-plant-pot', src: 'assets/img/plant-pot.webp', alt: '', draggable: 'false' }));
    var dropEls = h('span', { 'class': 'bg-drops', 'aria-hidden': 'true' }, [0, 1, 2].map(function (i) { return h('span', { 'class': 'bg-drop', 'data-full': i < drops ? 'true' : 'false', html: BG.dropSVG(i < drops) }); }));
    /* r8 (szkic Konewki, Tomasz 2026-11-28: jeden element): wariant with-can — kwiatek, kropelki, strzałka i przycisk Konewki (BG.canButton) w jednej pigułce. */
    return h('div', { 'class': 'bg-combo' + (o.can ? ' has-can' : ''), 'data-component-id': 'component.combo-badge', 'data-element-id': o.elementId, 'data-variant': o.can ? 'with-can' : null, 'data-stage': stage, 'data-drops': drops },
      plant, dropEls, h('span', { 'class': 'bg-sr' }, BG.fmt(o.S.watering_sr, { d: drops })), o.can ? h('span', { 'class': 'bg-combo-arrow', 'aria-hidden': 'true' }) : null, o.can || null);
  };

  /* r7.3 (Q368): podpis karty punktów mówi tylko, co gracz zrobił — bez rachunku pól: „1 linia”, „3 linie naraz”, „5 linii naraz”,
     ruch bez linii „położony klocek”; dopisek „· Kolorowa rabata +720” / „· Pusta grządka +N”, gdy ruch je dał. */
  BG.lineLabel = function (S, k) {
    if (!k) return S.card_place;
    var key = k === 1 ? 'card_line_1' : (k % 10 >= 2 && k % 10 <= 4 && (k % 100 < 12 || k % 100 > 14)) ? 'card_lines_few' : 'card_lines_many';
    return BG.fmt(S[key], { k: k });
  };
  BG.pointsSub = function (p, S, loc) {
    var parts = [BG.lineLabel(S, p.cleared)];
    if (p.mono) parts.push(BG.fmt(S.card_flowerbed, { n: BG.num(p.mono, loc) }));
    if (p.empty) parts.push(BG.fmt(S.card_empty, { n: BG.num(p.empty, loc) }));
    return parts.join(' · ');
  };
  /* Punkty karty: przyrost wyniku bez premii „Pełne podlanie” (ma własną kartę „+480”, r7.4, więc suma kart = przyrost wyniku). */
  BG.pointsOf = function (p) { return p.total - (p.full || 0); };
  /* component.move-card — r7.3 (Q366–Q368): jedyny komponent komunikatów chwilowych, jedno miejsce, wspólna ramka i typografia, trzy wiersze tekstu obok ilustracji:
     nagłówek (opcjonalny), duża liczba (opcjonalna), podpis drobnym drukiem (opcjonalny); pusty wiersz się nie pokazuje.
     Treści (data-step / data-variant); r16: karty 1 (zwykłe punkty), 7 (rekord dnia) i 8 (nowy poziom z wyniku) usunięte razem z dawnymi trybami:
       2 points+praise „Świetnie!” | „Wspaniale!” | „Cudownie!” | „Rajski ogród!” / „3 rabaty zakwitły”
       3 flowerbed     „Kolorowa rabata!”
       4 empty-garden  „Pusta grządka!” / „+1 Konewka”
       5 drops         „+1 kropelka” | „+2 kropelki” / — / „3 kropelki = Pełne podlanie”
       6 full          „Pełne podlanie!” / „+480” (r7.4) / „kwiatek zaczyna od nowa”
     Korekta Q366: każda treść ma własną ilustrację, kolor, animację i dźwięk (BG.cardArt, data-art 1–8; obwódka pochwały rośnie ze szczeblem, data-rung). Publiczne ID nagłówka i liczby zostają z wcześniejszych
     wersji (element.game.praise, element.game.move-points, element.game.drops-gain, element.game.full-watering).
     Bez interakcji (pointer-events: none). o: { step, praise, points, gain, dropsAfter, ids } */
  BG.dropsLabel = function (S, n) { return BG.fmt(S[n === 1 ? 'card_drops_1' : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)) ? 'card_drops_few' : 'card_drops_many'], { n: n }); };
  BG.PRAISE_TEXT = { great: 'praise_2', wonderful: 'praise_3', amazing: 'praise_4', paradise: 'praise_5', flowerbed: 'praise_flowerbed' };
  /* r9.5 (rezygnacja z punktów, decyzja Tomasza 2026-12-11): karta ruchu z czyszczeniem mówi o kwiatach i rabatach, nie o punktach.
     1 linia bez karty (BG.stepsFor), od 2 linii — szczebel / duży wiersz „2 rabaty zakwitły” / „Ziemia pod nimi ożywa”
     (gdy ruch ożywił ziemię); Kolorowa rabata i Pusta grządka — sam nagłówek z ilustracją. Liczba rabat = liczba linii (rung bukietu 1–5). */
  BG.plural = BG.plural || function (S, n, base) {
    var one = S[base + '_1'], few = S[base + '_few'], many = S[base + '_many'];
    if (n === 1) return one;
    if (few && n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)) return few;
    return many;
  };
  BG.bedsLabel = function (S, k) { return BG.fmt(S['card_beds_lv' + (k % 10 >= 2 && k % 10 <= 4 && (k % 100 < 12 || k % 100 > 14) ? '_few' : '_many')], { k: k }); };
  BG.cardContent = function (o) {
    var S = o.S, loc = o.loc, step = o.step || 'points', c = { head: null, num: null, sub: null, variant: step, headId: null, numId: null, rung: '0', beds: 0 };
    if (step === 'points') {
      var p = Object.assign({}, o.points, { empty: o.points.empty || 0 }), k = p.cleared || 0;
      var mono = p.mono || (o.points.lines && o.points.lines.some && o.points.lines.some(function (l) { return l.mono; }));
      c.beds = k;
      if (p.empty) { c.head = S.card_empty_head; c.headId = 'praise'; c.variant = 'empty-garden'; if (o.emptyCan) c.gain = S.card_can_gain; /* r9.9.14: +1 Konewka (przy 3 Konewkach bez wiersza) */ }
      else if (o.praise === 'flowerbed' || mono) { c.head = S.praise_flowerbed; c.headId = 'praise'; c.variant = 'flowerbed'; }
      else if (o.praise) { c.head = S[BG.PRAISE_TEXT[o.praise]]; c.headId = 'praise'; c.variant = o.praise; }
      c.rung = String(Math.min(5, Math.max(1, k)));
      if (c.variant === o.praise && o.praise && o.praise !== 'flowerbed') { c.num = BG.bedsLabel(S, k); c.numId = 'points'; c.numText = true; c.numBeds = true; if (o.greened) c.sub = S.card_soil_revive; }
    } else if (step === 'drops') { c.head = BG.dropsLabel(S, o.gain); c.headId = 'drops'; c.sub = S.card_drops_hint; }
    /* r8 (Q425, korekta Tomasza 2026-11-28): Pełne podlanie daje Konewkę zamiast +480; przy pełnym zapasie (3) karta mówi, że najpierw trzeba użyć jednej. */
    else if (step === 'full') { c.head = S.full_watering; c.headId = 'full'; c.variant = o.cansGain ? 'can' : 'can-full'; c.num = o.cansGain ? S.card_can_gain : BG.fmt(S.card_can_full, { n: R.CANS_MAX }); c.sub = o.cansGain ? S.card_can_sub : S.card_can_full_sub; }
    return c;
  };
  /* r7.3, korekta Q366 (Tomasz zaakceptował sekcję katalogu „Komunikaty chwilowe”): osiem kart, każda z własną ilustracją (data-art 1–8),
     kolorem, animacją wejścia i efektem oraz dźwiękiem; wspólne miejsce, ramka, fonty i rozmiary. Karty 1–4 to warianty karty punktów
     ruchu (jedna na ruch, pierwszeństwo R-2.9: Pusta grządka, Kolorowa rabata, pochwała z liczby linii, zwykłe punkty).
     Ilustracje: własne SVG i istniejące obrazy (kafle, płatki, rośliny, tła), bez nowych obrazów z generatora.
     Bez klasy is-play każdy element ilustracji stoi w klatce szczytowej (capture); is-play odtwarza wejście i efekt. */
  var MC_IMG = 'assets/img/', MC_COLS = ['poppy', 'sun', 'leaf', 'drop', 'berry'];
  function mcImg(src, cls, style) { return '<img class="' + cls + '" src="' + MC_IMG + src + '" alt="" style="' + (style || '') + '">'; }
  function mcStar(cls, style) { return '<svg class="' + cls + '" style="' + (style || '') + '" viewBox="0 0 24 24"><path d="M12 1.5l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 8.7l7.1-.6z" fill="#FFE070" stroke="#B5730E" stroke-width="1.4" stroke-linejoin="round"/><path d="M12 5.5l1.6 3.8 3.9.3" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".8"/></svg>'; }
  function mcSpark(cls, style) { return '<svg class="' + cls + '" style="' + (style || '') + '" viewBox="0 0 20 20"><path d="M10 0c.6 5 4.4 8.8 10 10-5.6 1.2-9.4 5-10 10-.6-5-4.4-8.8-10-10 5.6-1.2 9.4-5 10-10z" fill="#fff"/></svg>'; }
  var mcUid = 0;
  /* r9.5: bukiet karty pochwały — ręczne SVG w stylu kafli (gradienty, połysk, ciemny obrys). Rośnie z liczbą rabat: 1–5 główek
     (≥ 5 rabat = pełny bukiet), Kolorowa rabata — 5 główek jednego koloru. Kwiaty kafli: mak (poppy), słonecznik (sun), koniczyna (leaf),
     chaber (drop), kwiat wiśni (berry). Bez is-play stoi klatka szczytowa (capture); is-play: rożek, łodygi rosną, główki rozkwitają kolejno. */
  var BQ_POS = { 1: [[50, 33, 1.18]], 2: [[37, 38, 1.02], [63, 31, 1.06]], 3: [[30, 42, .95], [51, 25, 1.02], [70, 40, .95]],
    4: [[27, 44, .9], [42, 26, .94], [61, 23, .94], [74, 43, .9]], 5: [[24, 47, .86], [36, 28, .88], [53, 18, .92], [68, 29, .88], [77, 48, .84]] };
  var BQ_ORDER = { 1: ['poppy'], 2: ['poppy', 'drop'], 3: ['drop', 'sun', 'poppy'], 4: ['berry', 'sun', 'poppy', 'drop'], 5: ['leaf', 'drop', 'sun', 'poppy', 'berry'] };
  function bqHead(col, x, y, k, u, i) {
    var g = 'bq' + u + '-' + i, t = 'translate(' + x + ' ' + y + ') scale(' + k + ')', d = 'animation-delay:' + (380 + i * 130) + 'ms';
    var P = { poppy: ['#FF8A6A', '#E8402E', '#8E1408', '#3E0A04'], sun: ['#FFF1A0', '#FFC93A', '#D9820E', '#5C3006'], leaf: ['#C8F08A', '#5FB53A', '#2A6E1A', '#173E0C'],
      drop: ['#BFE0FF', '#4A92EE', '#1C3E9E', '#0E1E52'], berry: ['#FFE6F0', '#FF9EC4', '#D6508A', '#5A1232'] }[col];
    var defs = '<defs><radialGradient id="' + g + '" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="' + P[0] + '"/><stop offset=".55" stop-color="' + P[1] + '"/><stop offset="1" stop-color="' + P[2] + '"/></radialGradient></defs>';
    var body = '', ol = 'stroke="' + P[3] + '" stroke-width="1.3" stroke-linejoin="round"';
    if (col === 'poppy') {
      for (var a = 0; a < 5; a++) body += '<ellipse cx="0" cy="-6.2" rx="6.4" ry="7" fill="url(#' + g + ')" ' + ol + ' transform="rotate(' + (a * 72 + 10) + ')"/>';
      body += '<circle r="3.6" fill="#2A1410" stroke="#120604" stroke-width="1"/><g fill="#5A4A3A">' + [0, 60, 120, 180, 240, 300].map(function (r) { return '<circle cx="' + (Math.cos(r * Math.PI / 180) * 2).toFixed(1) + '" cy="' + (Math.sin(r * Math.PI / 180) * 2).toFixed(1) + '" r=".6"/>'; }).join('') + '</g>';
    } else if (col === 'sun') {
      for (var b = 0; b < 12; b++) body += '<path d="M0-4.5C2-6 2.4-10 0-13.5-2.4-10-2-6 0-4.5z" fill="url(#' + g + ')" ' + ol + ' transform="rotate(' + (b * 30) + ')"/>';
      body += '<circle r="5.4" fill="#6B3A14" stroke="#2E1404" stroke-width="1.2"/><circle r="3.6" fill="#8A5224"/><g fill="#3A1C06">' + [0, 72, 144, 216, 288].map(function (r) { return '<circle cx="' + (Math.cos(r * Math.PI / 180) * 2.6).toFixed(1) + '" cy="' + (Math.sin(r * Math.PI / 180) * 2.6).toFixed(1) + '" r=".7"/>'; }).join('') + '</g>';
    } else if (col === 'drop') {
      for (var c = 0; c < 8; c++) body += '<path d="M-2.6-3.5L-4.6-11.5-2.2-10.2-1-13 0-10.6 1-13 2.2-10.2 4.6-11.5 2.6-3.5z" fill="url(#' + g + ')" ' + ol + ' transform="rotate(' + (c * 45 + 8) + ')"/>';
      body += '<circle r="3.8" fill="#4A2A8A" stroke="#1E0E44" stroke-width="1"/><g fill="#D8C8FF">' + [20, 140, 260].map(function (r) { return '<circle cx="' + (Math.cos(r * Math.PI / 180) * 1.7).toFixed(1) + '" cy="' + (Math.sin(r * Math.PI / 180) * 1.7).toFixed(1) + '" r=".75"/>'; }).join('') + '</g>';
    } else if (col === 'berry') {
      for (var e = 0; e < 5; e++) body += '<path d="M0-1.5C-5-3-6.2-9-3.2-12.2-1.8-13.6-.6-12.4 0-11.2.6-12.4 1.8-13.6 3.2-12.2 6.2-9 5-3 0-1.5z" fill="url(#' + g + ')" ' + ol + ' transform="rotate(' + (e * 72 - 4) + ')"/>';
      body += '<circle r="2.8" fill="#FFE07A" stroke="#B5730E" stroke-width=".9"/><g fill="#C0185A">' + [0, 72, 144, 216, 288].map(function (r) { return '<circle cx="' + (Math.cos(r * Math.PI / 180) * 4.2).toFixed(1) + '" cy="' + (Math.sin(r * Math.PI / 180) * 4.2).toFixed(1) + '" r=".8"/>'; }).join('') + '</g>';
    } else {
      for (var f = 0; f < 4; f++) body += '<path d="M0 0C-1.6-2.4-7.6-4-8.2-8.8-8.6-12.6-4.2-13.6-2.4-11.2-1.4-10 0-8.6 0-8.6S1.4-10 2.4-11.2C4.2-13.6 8.6-12.6 8.2-8.8 7.6-4 1.6-2.4 0 0z" fill="url(#' + g + ')" ' + ol + ' transform="rotate(' + (f * 90 + 45) + ')"/>';
      body += '<g stroke="#E6FFC8" stroke-width=".9" stroke-linecap="round" opacity=".8">' + [45, 135, 225, 315].map(function (r) { return '<path d="M0 0L' + (Math.cos((r - 90) * Math.PI / 180) * 6).toFixed(1) + ' ' + (Math.sin((r - 90) * Math.PI / 180) * 6).toFixed(1) + '"/>'; }).join('') + '</g>';
    }
    body += '<ellipse cx="-3.4" cy="-5.4" rx="3.4" ry="1.8" fill="#fff" opacity=".55" transform="rotate(-30 -3.4 -5.4)"/>';
    return defs + '<g class="bq-head" style="' + d + '" transform="' + t + '"><g class="bq-bloom">' + body + '</g></g>';
  }
  BG.bouquetSVG = function (n, colors) {
    n = Math.max(1, Math.min(5, n || 1)); var u = ++mcUid, pos = BQ_POS[n], cols = colors || BQ_ORDER[n];
    var stems = pos.map(function (q, i) { return '<path class="bq-stem" pathLength="1" style="animation-delay:' + (200 + i * 130) + 'ms" d="M' + (48 + (q[0] - 50) * .12).toFixed(1) + ' 74Q' + ((q[0] + 50) / 2).toFixed(1) + ' ' + ((q[1] + 74) / 2 + 4).toFixed(1) + ' ' + q[0] + ' ' + (q[1] + 6) + '"/>'; }).join('');
    var leaves = '<path d="M44 66C34 64 24 56 20 46 30 46 40 54 44 66z" fill="url(#bqL' + u + ')" stroke="#1E4A10" stroke-width="1.3"/><path d="M56 64C64 58 74 54 82 56 78 64 66 68 56 64z" fill="url(#bqL' + u + ')" stroke="#1E4A10" stroke-width="1.3"/>' +
      (n >= 3 ? '<path d="M50 62C46 54 46 46 50 40 54 46 54 54 50 62z" fill="url(#bqL' + u + ')" stroke="#1E4A10" stroke-width="1.2"/>' : '');
    var heads = pos.map(function (q, i) { return bqHead(cols[i % cols.length], q[0], q[1], q[2] * (n === 1 ? 1.45 : n === 2 ? 1.3 : 1.24), u, i); }).join('');
    return '<svg class="mcx-bouquet" viewBox="0 0 100 100" aria-hidden="true"><defs>' +
      '<linearGradient id="bqW' + u + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1D2"/><stop offset=".55" stop-color="#EBC488"/><stop offset="1" stop-color="#B9844A"/></linearGradient>' +
      '<linearGradient id="bqW2' + u + '" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7DDB0"/><stop offset="1" stop-color="#A9733C"/></linearGradient>' +
      '<linearGradient id="bqL' + u + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#A8E06A"/><stop offset="1" stop-color="#3C8A22"/></linearGradient>' +
      '<linearGradient id="bqR' + u + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF8AA8"/><stop offset="1" stop-color="#C2234E"/></linearGradient></defs>' +
      '<ellipse cx="50" cy="95" rx="20" ry="3.2" fill="rgba(60,30,0,.22)"/>' +
      '<g class="bq-greens"><g fill="none" stroke="#3E7E22" stroke-width="2.6" stroke-linecap="round">' + stems + '</g>' + leaves + '</g>' + heads +
      '<g class="bq-wrap"><path d="M22 58L50 97 78 58C69 63 59 61 50 65 41 61 31 63 22 58z" fill="url(#bqW' + u + ')" stroke="#5A3414" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<path d="M50 65L50 97 78 58C69 63 59 61 50 65z" fill="url(#bqW2' + u + ')" opacity=".55"/>' +
      '<path d="M31 64C37 67 43 66 47 70" fill="none" stroke="#FFF8E6" stroke-width="1.2" stroke-linecap="round" opacity=".8"/>' +
      '<path d="M50 78C44 72 38 72 38 77 38 82 45 81 50 78zM50 78C56 72 62 72 62 77 62 82 55 81 50 78z" fill="url(#bqR' + u + ')" stroke="#6A0A24" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<path d="M50 78L45 89M50 78L55 88" stroke="#C2234E" stroke-width="2.4" stroke-linecap="round"/><circle cx="50" cy="78" r="2.6" fill="#E0436A" stroke="#6A0A24" stroke-width="1.1"/></g></svg>';
  };
  BG.CARD_ART = {
    /* 2 · r9.5: bukiet rośnie z liczbą rabat (data-rung 1–5); od 2 rabat iskry, „Rajski ogród!” (≥ 5) z płatkami w powietrzu. */
    2: function (o, c) {
      var n = +c.rung || 1;
      return '<span class="mcx-rays' + (n >= 4 ? '' : ' soft') + '"></span>' + BG.bouquetSVG(n) + (n >= 2 ? mcSpark('mcx-spark', 'right:4%;top:6%') : '') + (n >= 3 ? mcSpark('mcx-spark s2', 'left:4%;top:20%') : '')
        + (n >= 5 ? [0, 1, 2, 3].map(function (i) { return mcImg('petal-' + MC_COLS[i] + '.webp', 'mcx-confetti', 'left:' + [74, 6, 80, 40][i] + '%;top:' + [4, 64, 62, -2][i] + '%;--rot:' + (i * 80) + 'deg;animation-delay:' + (700 + i * 80) + 'ms'); }).join('') : '');
    },
    /* 3 · r9.5 Kolorowa rabata: bukiet pięciu kwiatów jednego koloru (kolor linii; bez danych — kwiat wiśni) w poświacie tego koloru. */
    3: function (o) { var col = o.monoColor || 'berry'; return '<span class="mcx-tint" data-color="' + col + '"></span><span class="mcx-glow pink" data-color="' + col + '"></span>' + BG.bouquetSVG(5, [col]) + mcSpark('mcx-spark', 'right:4%;top:8%') + mcSpark('mcx-spark s2', 'left:6%;top:16%'); },
    /* 4 · Pusta grządka: mini-plansza w drewnianej ramie rozkwita płatkami falą od środka; złota poświata. */
    4: function () { var cells = ''; for (var i = 0; i < 16; i++) { var r = Math.floor(i / 4), c = i % 4, ring = Math.max(Math.abs(r - 1.5), Math.abs(c - 1.5)); cells += '<span class="mcx-cell">' + ((i * 7) % 3 !== 1 ? mcImg('petal-' + MC_COLS[(i * 3) % 5] + '.webp', 'mcx-bloom', 'animation-delay:' + Math.round(ring * 140) + 'ms;transform:rotate(' + ((i * 47) % 360) + 'deg)') : '') + '</span>'; } return '<span class="mcx-glow gold"></span><div class="mcx-board">' + cells + '</div>'; },
    /* 5 · kropelki: konewka podlewa pąk w doniczce, dwie krople w locie, pod spodem licznik kropelek po ruchu (z 3). */
    5: function (o) { var n = Math.max(0, Math.min(3, o.dropsAfter != null ? o.dropsAfter : (o.gain || 1))); return '<span class="mcx-glow blue"></span>' + mcImg('plant-3-big.webp', 'mcx-pot') + BG.canIcon({ cls: 'mcx-can' }) + '<span class="mcx-drop d1">' + BG.dropSVG(true) + '</span><span class="mcx-drop d2">' + BG.dropSVG(true) + '</span><span class="mcx-meter">' + [0, 1, 2].map(function (i) { return '<span class="bg-drop' + (i === n - 1 ? ' is-new' : '') + '">' + BG.dropSVG(i < n) + '</span>'; }).join('') + '</span>'; },
    /* 9 · Pełne podlanie (r8, zastępuje kartę 6 „+480”): trzy kropelki wlatują do dużej konewki (component.watering-can-icon z „+1”), promienie, iskry. */
    9: function (o, c) { return '<span class="mcx-rays gold"></span><span class="mcx-glow blue"></span>' + BG.canIcon({ cls: 'mcx-bigcan', plus: c.variant === 'can' ? '+1' : '3' }) + [0, 1, 2].map(function (i) { return '<span class="mcx-fdrop f' + i + '" style="animation-delay:' + (i * 140) + 'ms">' + BG.dropSVG(true) + '</span>'; }).join('') + mcSpark('mcx-spark', 'right:4%;top:6%') + mcSpark('mcx-spark s2', 'left:6%;bottom:10%'); }
  };
  /* Ilustracja i dźwięk (R-6.1; nazwy z source/app/sound/output/sound-output.ts) karty z treści. */
  BG.cardArt = function (o, c) {
    var step = o.step || 'points';
    if (step === 'points') {
      if (c.variant === 'empty-garden') return { art: 4, sound: 'empty-garden' };
      if (c.variant === 'flowerbed') return { art: 3, sound: 'flower-bed' };
      /* r9.5: bukiet rośnie z liczbą rabat (ilustracja 2, data-rung 1–5); 1 linia — bukiet z jednym kwiatem zamiast paska kafli. */
      if (c.headId === 'praise') return { art: 2, sound: 'praise-' + c.variant };
      return { art: 2, sound: o.points && o.points.cleared > 0 ? 'line' : 'place' };
    }
    return ({ drops: { art: 5, sound: 'watering-drop' }, full: { art: 9, sound: 'watering-grow' }})[step];
  };
  /* Czas karty (korekta Q366): tyle, ile trzeba na przeczytanie — max(2000, 1200 + 40 ms × liczba znaków treści), zaokrąglony do 100 ms;
     karty z największym efektem (4 Pusta grządka, 9 Pełne podlanie) co najmniej 3000 ms. */
  BG.cardMs = function (c, art) {
    var n = [c.head, c.num, c.sub, c.gain].filter(Boolean).join(' ').length, ms = Math.max(2000, 1200 + 40 * n);
    if (art === 4 || art === 9) ms = Math.max(3000, ms);
    return Math.round(ms / 100) * 100;
  };
  /* r9.9.18: tekst w miejscu liczby (.is-text) w jednym wierszu; gdy szerszy niż kolumna tekstu karty, rozmiar w dół co 1 px do min. 18 px. */
  BG.fitCardText = function (el) {
    var t = el.querySelector('.bg-mcard-num.is-text'); if (!t) return;
    t.style.removeProperty('--fit');
    var px = parseFloat(getComputedStyle(t).fontSize);
    while (t.scrollWidth > t.clientWidth + 0.5 && px > 18) { px -= 1; t.style.setProperty('--fit', px + 'px'); }
  };
  BG.moveCard = function (o) {
    var ids = o.ids || {}, c = BG.cardContent(o), a = BG.cardArt(o, c);
    var headIds = { praise: ids.praise, drops: ids.drops, full: ids.full || 'element.game.full-watering'};
    var head = c.head ? h('span', { 'class': 'bg-mcard-head', 'data-element-id': headIds[c.headId] || null, 'data-component-id': c.headId === 'praise' ? 'component.praise' : null, 'data-variant': c.headId === 'praise' ? c.variant : null }, c.head) : null;
    var num = c.num ? h('span', { 'class': 'bg-mcard-num' + (c.numText ? ' is-text' : '') + (c.numBeds ? ' is-beds' : ''), 'data-element-id': c.numId === 'points' ? ids.points : null, 'data-component-id': c.numId === 'points' ? 'component.move-points' : null }, c.num) : null;
    var sub = c.sub ? h('span', { 'class': 'bg-mcard-sub' }, c.sub) : null;
    /* r9.9.14: zysk Konewki Pustej grządki (element.game.empty-garden-can) — ikona i „+1 Konewka”; po postoju ikona dolatuje do licznika Konewek (BG.play). */
    var gain = c.gain ? h('span', { 'class': 'bg-mcard-gain', 'data-element-id': 'element.game.empty-garden-can' }, h('span', { 'class': 'bg-mcard-gain-ic', 'aria-hidden': 'true', html: BG.canIcon() }), h('span', {}, c.gain)) : null;
    var garland = (a.art === 4 || a.art === 9) ? h('span', { 'class': 'mcx-garland', 'aria-hidden': 'true', html: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { var p = i < 5 ? 'left:' + (8 + i * 21) + '%;top:-7px' : 'left:' + (8 + (i - 5) * 21) + '%;bottom:-7px'; return mcImg('petal-' + MC_COLS[i % 5] + '.webp', 'mcx-gpetal', p + ';--rot:' + (i * 61) + 'deg;animation-delay:' + (i * 60) + 'ms'); }).join('') }) : null;
    var fall = a.art === 4 ? h('span', { 'class': 'mcx-fall', 'aria-hidden': 'true', html: [0, 1, 2, 3, 4, 5].map(function (i) { return mcImg('petal-' + MC_COLS[(i + 2) % 5] + '.webp', 'mcx-fpetal', 'left:' + (12 + i * 15) + '%;top:' + [10, 60, 25, 70, 15, 50][i] + '%;--rot:' + (i * 70) + 'deg;animation-delay:' + (i * 120) + 'ms'); }).join('') }) : null;
    var card = h('div', { 'class': 'bg-mcard', 'data-component-id': 'component.move-card', 'data-element-id': ids.card, 'data-step': o.step || 'points', 'data-variant': c.variant, 'data-rung': c.rung,
      'data-art': String(a.art), 'data-sound': a.sound, 'data-duration-ms': String(BG.cardMs(c, a.art)), role: 'status', 'aria-live': 'polite' },
      garland, fall, h('span', { 'class': 'mcx-art', 'aria-hidden': 'true', html: BG.CARD_ART[a.art](o, c) }), h('span', { 'class': 'bg-mcard-text' }, head, num, sub, gain));
    if (num && c.numText) { var tries = 0; (function fit() { if (card.isConnected) BG.fitCardText(card); else if (tries++ < 30) requestAnimationFrame(fit); })(); }
    return card;
  };
  /* Kroki kolejki jednego ruchu (Q356, Q360): (1) karta ruchu z czyszczeniem — od 2 linii, Kolorowa rabata albo Pusta grządka; (2) kropelki („+n”) albo święto
     „full” (3 kropelki, Q357). Kroków, których ruch nie ma, nie ma w liście. ms: { empty, cansAfter } */
  BG.stepsFor = function (mv, ms) {
    ms = ms || {};
    var p = mv.points, steps = [], clear = p.cleared > 0;
    var pv = clear ? BG.praiseFor(mv, !!ms.empty) : null;
    if (pv === 'empty-garden') pv = null;
    var points = Object.assign({}, p, { empty: ms.empty || p.empty || 0 });
    /* r9.5: na poziomie z celem ruch z 1 linią (bez Kolorowej rabaty i Pustej grządki) nie ma karty — wystarczy animacja płatków. */
    var lvQuiet = p.cleared === 1 && !pv && !points.empty;
    var monoL = mv.lines.filter(function (l) { return l.mono; })[0];
    if (clear && !lvQuiet) steps.push({ step: 'points', praise: pv, points: points, greened: mv.greened ? mv.greened.length : 0, monoColor: monoL && mv.placedBoard ? mv.placedBoard[monoL.cells[0]] : null, emptyCan: points.empty ? (p.emptyCan || 0) : 0 });
    if (p.fullCount > 0) steps.push({ step: 'full', count: p.fullCount, dropsBefore: p.dropsBefore, dropsAfter: p.dropsAfter, cansGain: p.cansGain || 0, cansAfter: ms.cansAfter });
    else if (p.dropsGain > 0) steps.push({ step: 'drops', gain: p.dropsGain, dropsAfter: p.dropsAfter });
    return steps;
  };

  /* component.icon-button */
  /* r17: warianty map („Mapa ogrodów”, malowana złożona mapa icon-map.webp) i help („Jak grać”, znak „?”) — okrągłe, w oprawie przełączników dźwięku. */
  BG.iconButton = function (o) {
    var b = h('button', merge({ type: 'button', 'class': 'bg-icon-btn' + (o.variant === 'map' || o.variant === 'help' ? ' bg-round-btn' : ''), 'data-component-id': 'component.icon-button', 'data-variant': o.variant || 'home', 'data-element-id': o.elementId, 'aria-label': o.text ? null : o.label, title: o.label, 'data-demo': o.demo, onclick: o.onClick }, ia(o)), o.variant === 'map' ? h('img', { src: 'assets/img/icon-map.webp', alt: '', draggable: 'false' }) : o.variant === 'help' ? h('span', { 'class': 'bg-round-q', 'aria-hidden': 'true' }, '?') : BG.icon(o.icon || 'home'), o.text ? h('span', {}, o.text) : null);
    return b;
  };
  /* component.sound-toggle (r29): przycisk „Muzyka” (nuta) albo „Efekty” (głośnik) otwiera pod sobą component.sound-level z czterema poziomami.
     Poziom widać na przycisku bez koloru: trzy kreski rosnące (Cicho 1, Średnio 2, Głośno 3), a „wyłączone” to przekreślona ikona bez kresek. Prototyp dźwięku nie odtwarza. */
  var SOUND_LEVELS = ['off', 'low', 'medium', 'high'];
  function levelBars(level) {
    var n = SOUND_LEVELS.indexOf(level);
    return h('span', { 'class': 'bg-sound-bars', 'aria-hidden': 'true' }, [1, 2, 3].map(function (k) { return h('i', { 'class': k <= n ? 'is-on' : null }); }));
  }
  function levelName(S, music, level) { return level === 'off' ? (music ? S.level_off_music : S.level_off_sound) : S['level_' + level]; }
  BG.soundToggle = function (o) {
    var level = o.level || (o.on === false ? 'off' : 'high'), music = o.kind === 'music', label = music ? o.S.music : o.S.sound, ic = music ? 'music' : 'sound', panel = null;
    var btn = h('button', merge({ type: 'button', 'class': 'bg-sound-btn', 'data-component-id': 'component.sound-toggle', 'data-element-id': o.elementId, 'data-kind': music ? 'music' : 'effects', 'aria-expanded': 'false', 'data-demo': o.demo }, ia(o)));
    function paint() {
      var name = label + ': ' + levelName(o.S, music, level).toLowerCase();
      btn.setAttribute('data-variant', level); btn.setAttribute('aria-label', name); btn.title = name;
      btn.replaceChildren(BG.icon(ic + (level === 'off' ? '-off' : '-on'), 22), level === 'off' ? '' : levelBars(level));
    }
    function pick(next, keep) { if (next !== level) { level = next; paint(); if (o.onChange) o.onChange(level); } if (panel) panel.querySelectorAll('[role=radio]').forEach(function (r) { var on = r.getAttribute('data-level') === level; r.setAttribute('aria-checked', on ? 'true' : 'false'); r.tabIndex = on ? 0 : -1; if (on && keep) r.focus(); }); }
    function outside(e) { if (panel.contains(e.target) || btn.contains(e.target)) return; close(false); if (e.target.closest && e.target.closest('.bg-sound-btn:not(.bg-motion-btn)')) return; e.preventDefault(); e.stopPropagation(); function eat(c) { c.preventDefault(); c.stopPropagation(); done(); } function done() { window.removeEventListener('click', eat, true); window.removeEventListener('pointerdown', done, true); } window.addEventListener('click', eat, true); setTimeout(function () { window.addEventListener('pointerdown', done, true); }, 0); }
    function esc(e) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); } }
    function close(focus) { if (!panel) return; document.removeEventListener('keydown', esc, true); panel.remove(); panel = null; btn.setAttribute('aria-expanded', 'false'); document.removeEventListener('pointerdown', outside, true); if (focus) btn.focus(); }
    function open() {
      if (panel) return;
      panel = BG.soundLevel({ S: o.S, kind: o.kind, level: level, elementId: o.elementId + '-level', onPick: pick, onKey: function (e) {
        var i = SOUND_LEVELS.indexOf(level);
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); pick(SOUND_LEVELS[(i + 1) % 4], true); }
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); pick(SOUND_LEVELS[(i + 3) % 4], true); }
      } });
      (btn.parentNode || btn).appendChild(panel); btn.setAttribute('aria-expanded', 'true');
      if (!o.still) { panel.querySelector('[aria-checked=true]').focus({ preventScroll: true }); document.addEventListener('pointerdown', outside, true); document.addEventListener('keydown', esc, true); }
    }
    btn.addEventListener('click', function () { if (o.inert) return; if (panel) close(false); else open(); });
    paint();
    if (o.open) setTimeout(open, 0);
    return btn;
  };
  /* component.motion-toggle (r30): listek „Ruch tła” na lewo od pary dźwięku, tylko w grze. Przełącznik: nazwa stała, stan w aria-checked; wyłączony ma przekreślony listek. */
  BG.motionToggle = function (o) {
    var on = o.on !== false, btn = h('button', merge({ type: 'button', role: 'switch', 'class': 'bg-sound-btn bg-motion-btn', 'data-component-id': 'component.motion-toggle', 'data-element-id': o.elementId, 'aria-label': o.S.background_motion, title: o.S.background_motion, 'data-demo': o.demo }, ia(o)));
    function paint() { btn.setAttribute('aria-checked', on ? 'true' : 'false'); btn.setAttribute('data-variant', on ? 'on' : 'off'); btn.replaceChildren(h('span', { 'class': 'bg-motion-ic', 'aria-hidden': 'true' }, BG.icon(on ? 'leaf-on' : 'leaf-off', 26))); }
    btn.addEventListener('click', function () { if (o.inert) return; on = !on; paint(); if (o.onChange) o.onChange(on); });
    paint(); return btn;
  };
  /* component.sound-level (r29): okienko pod przyciskiem; radiogroup z czterema wierszami, wybrany ma ptaszka, pogrubienie i zielone tło. */
  BG.soundLevel = function (o) {
    var music = o.kind === 'music', label = music ? o.S.music : o.S.sound;
    var el = h('div', { 'class': 'bg-sound-level', 'data-component-id': 'component.sound-level', 'data-element-id': o.elementId, 'data-kind': music ? 'music' : 'effects', role: 'radiogroup', 'aria-label': label },
      h('b', { 'class': 'bg-sound-level-title', 'aria-hidden': 'true' }, label),
      SOUND_LEVELS.map(function (l) {
        var on = l === o.level;
        return h('button', { type: 'button', role: 'radio', 'class': 'bg-sound-level-row', 'data-level': l, 'data-element-id': o.elementId + '.' + l, 'data-interaction-id': 'interaction.sound-level.' + l, 'data-action': 'tap / klik', 'data-expected-effect': 'ustawia poziom od razu, okienko zostaje otwarte', 'aria-checked': on ? 'true' : 'false', tabindex: on ? '0' : '-1', onclick: null },
          l === 'off' ? h('span', { 'class': 'bg-sound-level-ic' }, BG.icon((music ? 'music' : 'sound') + '-off', 22)) : h('span', { 'class': 'bg-sound-level-ic' }, levelBars(l)),
          h('span', { 'class': 'bg-sound-level-name' }, levelName(o.S, music, l)), h('span', { 'class': 'bg-sound-level-check', 'aria-hidden': 'true' }, '\u2713'));
      }));
    el.querySelectorAll('[role=radio]').forEach(function (r) { r.addEventListener('click', function () { if (o.onPick) o.onPick(r.getAttribute('data-level'), true); }); });
    if (o.onKey) el.addEventListener('keydown', o.onKey);
    return el;
  };
  /* component.no-moves-step (r5, Q128–Q131) — krok końca gry: warstwa na całą powierzchnię (stuknięcie, klik albo Esc pokazuje panel od razu)
     z komunikatem nad trójką. Komunikat ustawia layout() nad górną krawędzią trójki. */
  /* r8.4 (Q469, Q477): wariant with-cans — żaden klocek się nie mieści, ale gracz ma Konewki: ta sama tabliczka nad trójką z niebieską
     obwódką, tekstem „Żaden klocek się nie mieści — użyj Konewki” i ikoną Konewki (component.watering-can-icon); warstwa nie przyjmuje
     gestów (gra trwa), bez przygaszenia planszy i bez panelu końca. */
  BG.noMovesStep = function (o) {
    var cans = o.variant === 'with-cans';
    var msg = h('div', { 'class': 'bg-nomoves-msg', 'data-element-id': o.elementId + '.message', role: 'status', 'aria-live': cans ? 'polite' : 'assertive' },
      cans ? h('span', { 'class': 'bg-nomoves-text' }, o.S.no_fit_cans + '\u00a0', h('span', { 'class': 'bg-nomoves-can', 'aria-hidden': 'true', html: BG.canIcon() })) : (o.text || o.S.no_moves));
    var el = h('div', merge({ 'class': 'bg-nomoves' + (cans ? ' is-cans' : ''), 'data-component-id': 'component.no-moves-step', 'data-element-id': o.elementId, 'data-variant': cans ? 'with-cans' : null }, ia(o)), msg);
    el._msg = msg;
    return el;
  };
  /* Korekta Q366 (r7.3): napis i płatki Pustej grządki na planszy (BG.emptyGarden, BG.emptyBloomFrame) usunięte — efekt jest w karcie 4. */
  /* r7.3 (Q361; szczegóły Q363 czekają na Reprezentanta): drabina pochwał tylko z liczby linii naraz L:
     L = 1 bez pochwały, 2 „Świetnie!”, 3 „Wspaniale!”, 4 „Cudownie!”, ≥ 5 „Rajski ogród!” (r7: siła ruchu z serią). */
  BG.PRAISE = [null, 'great', 'wonderful', 'amazing', 'paradise'];
  BG.praiseRung = function (L) { return L >= 5 ? 4 : L === 4 ? 3 : L === 3 ? 2 : L === 2 ? 1 : 0; };
  /* Q234: jedna pochwała na ruch; pierwszeństwo: Pusta grządka, Kolorowa rabata (linia jednego koloru), drabina. */
  BG.praiseFor = function (mv, emptyBoard) {
    if (emptyBoard) return 'empty-garden';
    if (mv.lines.some(function (l) { return l.mono; })) return 'flowerbed';
    return BG.PRAISE[BG.praiseRung(mv.points.cleared)];
  };
  /* component.praise (r5, Q139; r7) — chwilowa pochwała nad środkiem planszy (ok. 800 ms), bez interakcji, nigdy na trójce.
     Warianty: great, wonderful, amazing, paradise (każdy szczebel większy i z mocniejszym blaskiem, paradise z rozbłyskiem płatków),
     flowerbed („Kolorowa rabata!”), empty-garden (BG.emptyGarden). */
  BG.praise = function (o) {
    var v = o.variant || (o.lines >= 3 ? 'wonderful' : 'great');
    var text = { great: o.S.praise_2, wonderful: o.S.praise_3, amazing: o.S.praise_4, paradise: o.S.praise_5, flowerbed: o.S.praise_flowerbed }[v];
    return h('div', { 'class': 'bg-praise', 'data-component-id': 'component.praise', 'data-element-id': o.elementId, 'data-variant': v, role: 'status', 'aria-live': 'polite' }, text);
  };
  /* Rozbłysk płatków wokół środka hosta (paradise) i płatki przez cały ekran (święto Pustej grządki). Dekoracja bez ID. */
  var PCOLS = ['berry', 'poppy', 'sun', 'drop', 'leaf'];
  BG.petalBurst = function (n) {
    var layer = h('div', { 'class': 'fx-burst', 'aria-hidden': 'true' });
    for (var i = 0; i < n; i++) {
      var a = i / n * Math.PI * 2, d = 70 + (i * 37) % 50;
      layer.append(h('img', { 'class': 'fx-burst-petal', src: 'assets/img/petal-' + PCOLS[i % 5] + '.webp', alt: '',
        style: { '--dx': Math.round(Math.cos(a) * d) + 'px', '--dy': Math.round(Math.sin(a) * d * 0.75) + 'px', '--rot': ((i % 2 ? 1 : -1) * (140 + i * 23 % 140)) + 'deg', animationDelay: (i % 4) * 30 + 'ms' } }));
    }
    return layer;
  };
  BG.screenPetals = function (n, animated) {
    var layer = h('div', { 'class': 'fx-screen-rain' + (animated ? ' is-anim' : ''), 'aria-hidden': 'true' });
    for (var i = 0; i < n; i++) {
      layer.append(h('img', { 'class': 'fx-screen-petal', src: 'assets/img/petal-' + PCOLS[i % 5] + '.webp', alt: '',
        style: { left: ((i * 37) % 100) + '%', top: animated ? '-30px' : ((i * 53) % 90 + 3) + '%', animationDelay: ((i * 71) % 900) + 'ms', '--rot': ((i % 2 ? 1 : -1) * (120 + i * 29 % 200)) + 'deg' } }));
    }
    return layer;
  };
  /* r7.3 (Q366, Q367): component.full-watering usunięty — komunikat „Pełne podlanie!” to karta 6 (component.move-card); promienie,
     poświata, płatki w tle, girlanda i osobny napis usunięte. Zostaje rozkwit kwiatka wskaźnika (element.game.combo) w czasie tej karty. */
  /* mac-wide 1,35×: największe powiększenie, przy którym kwiatek nie wchodzi na tabliczkę wyniku (prześwit ≥ 1 px). */
  BG.FW_SCALE = { wide: 1.35, phone: 2 };
  BG.FW_STAGES = [[0, 3], [300, 4], [600, 5]];
  /* Rozkwit kwiatka wskaźnika (ten sam element) w czasie karty „Pełne podlanie!”. mode 'anim': przez czas karty 6 (3000 ms) roślina rośnie od dna
     doniczki (0–900 ms, 30% czasu, do BG.FW_SCALE, ease-out), rozkwita — obraz pąk → kwiat → złoty kwiat (0 / 300 / 600 ms, wycinki 352×384,
     ostre przy powiększeniu), świeci złotą poświatą (pulsuje 2×), od 2400 ms (80%) wraca do zwykłego rozmiaru; potem zwykły obraz. 'still': stała klatka szczytu
     (powiększony złoty kwiat z poświatą). 'reduced': bez wzrostu i zmiany obrazu, tylko poświata (przezroczystość). Zwraca restore(). */
  BG.fwPill = function (pill, mode, timers, ms) {
    var pl = pill && pill.querySelector('.bg-plant'), img = pl && pl.querySelector('.bg-plant-grow');
    if (!pl || !img) return function () {};
    var src0 = img.getAttribute('src');
    /* Korekta Q366: rozkwit trwa tyle co karta 6 (data-duration-ms, domyślnie 3000 ms). */
    if (ms) { pill.style.animationDuration = ms + 'ms'; pl.style.animationDuration = ms + 'ms'; }
    pill.classList.add('is-fw', mode === 'still' ? 'is-fw-still' : mode === 'reduced' ? 'is-fw-reduced' : 'is-fw-anim');
    /* r8.2: rozkwit przechodzi przez stany rośliny do pełnego kwiatu (doniczka bez zmian). */
    if (mode === 'still') img.setAttribute('src', 'assets/img/plant-stage-4.webp');
    if (mode === 'anim') [[0, 3], [350, 4]].forEach(function (s) {
      var f = function () { img.setAttribute('src', 'assets/img/plant-stage-' + s[1] + '.webp'); };
      if (s[0]) timers.push(setTimeout(f, s[0])); else f();
    });
    return function () { pill.classList.remove('is-fw', 'is-fw-still', 'is-fw-reduced', 'is-fw-anim', 'is-fw-skip'); img.setAttribute('src', src0); };
  };
  /* component.level-label (r6, Q147, Q152; r8) — środek nagłówka gry: „Ogród n: nazwa miejsca” (r26; dawniej „Poziom n” i nazwa ogrodu podróży (r8 zamiast nazwy motywu r7);
     ta sama budowa co nazwa trybu wyzwania. set(n, nazwa ogrodu, id ogrodu, id krainy). */
  BG.levelLabel = function (o) {
    var num = h('span', { 'class': 'bg-level-num' }), name = h('span', { 'class': 'bg-level-name' });
    /* r26: „Ogród n: nazwa” jednym wierszem; gdy brak miejsca (mac-wide), łamie się po dwukropku. */
    var el = h('div', { 'class': 'bg-level', 'data-component-id': 'component.level-label', 'data-element-id': o.elementId, 'data-variant': o.random ? 'random' : 'level' }, num, o.random ? null : name);
    var api = { el: el, set: function (n, gardenName, gardenId, landId) {
      /* r16: wariant random — samo „Losowy ogród”, bez numeru i nazwy ogrodu podróży (data-garden mówi, czyje jest tło). */
      num.textContent = o.random ? o.S.home_random : BG.fmt(o.S.level, { n: n }) + ': '; name.textContent = gardenName || '';
      el.setAttribute('data-level', n); if (gardenId) el.setAttribute('data-garden', gardenId); if (landId) el.setAttribute('data-land', landId);
    } };
    api.set(o.level, o.gardenName, o.gardenId, o.landId);
    return api;
  };
  /* r7.3 (Q342): component.level-up-badge (plakietka awansu na wyniku) usunięty — awans jest wpisem karty ruchu (BG.moveCard). */
  /* component.menu-button */
  BG.menuButton = function (o) {
    return h('button', merge({ type: 'button', 'class': 'bg-menu-btn', 'data-component-id': 'component.menu-button', 'data-element-id': o.elementId, 'data-variant': o.variant || 'secondary', 'data-demo': o.demo, onclick: o.onClick }, ia(o)),
      h('span', { 'class': 'bg-menu-btn-ic' }, BG.icon(o.icon, 24)),
      h('span', { 'class': 'bg-menu-btn-text' }, h('span', { 'class': 'bg-menu-btn-label' }, o.label), o.meta ? h('span', { 'class': 'bg-menu-btn-meta' }, o.meta) : null));
  };
  /* component.button */
  BG.button = function (o) {
    return h('button', merge({ type: 'button', 'class': 'bg-btn', 'data-component-id': 'component.button', 'data-element-id': o.elementId, 'data-variant': o.variant || 'primary', 'data-demo': o.demo, onclick: o.onClick }, ia(o)), o.label);
  };
  /* component.wordmark (r17): nazwa gry jako malowany napis wprost na niebie obrazu ekranu startowego — bez tabliczki, znaku i hasła; dwa wyrównane wiersze. */
  BG.wordmark = function (o) {
    return h('h1', { 'class': 'bg-wordmark', 'data-component-id': 'component.wordmark', 'data-element-id': o.elementId, 'data-text': o.S.app_name, style: o.style || null }, o.S.app_name);
  };
  /* component.home-picture (r17): malowany obraz ekranu startowego na całe okno. Kadr liczony z wolnego miejsca, żeby ślimak i ogrodnik byli
     cali i niezasłonięci: pion (obraz pionowy) — między nazwą a przyciskami; poziomo (obraz szeroki) — przy prawej krawędzi, a menu w kolumnie po lewej.
     BG.homeCrop({ w, h, top, bottom }) zwraca położenie i szerokość obrazu oraz prostokąt postaci (subject) w pikselach okna. */
  BG.HOME_PICTURE = {
    portrait: { src: 'assets/img/bg-home-phone.webp', w: 1080, h: 2399, subject: [0.09, 0.4474, 0.92, 0.7717] },
    landscape: { src: 'assets/img/bg-home-wide.webp', w: 2200, h: 1075, subject: [0.597, 0.158, 0.996, 0.886] }
  };
  BG.homeCrop = function (o) {
    var land = o.w > o.h, p = land ? BG.HOME_PICTURE.landscape : BG.HOME_PICTURE.portrait, s = p.subject, r = p.h / p.w;
    var w = Math.max(o.w, o.h / r); /* obraz zawsze przykrywa całe okno */
    if (!land) w = Math.max(w, (o.h - o.bottom) / ((1 - s[3]) * r)); /* pion: dół obrazu przy dole okna, a koła nad przyciskami */
    if (!land) w = Math.max(w, Math.min((o.w - 16) / (s[2] - s[0]), (o.bottom - o.top) / ((s[3] - s[1]) * r)));
    var ih = w * r, x = land ? o.w - w : Math.min(0, Math.max(o.w - w, o.w / 2 - w * (s[0] + s[2]) / 2));
    var y = Math.min(0, Math.max(o.h - ih, (o.top + o.bottom) / 2 - ih * (s[1] + s[3]) / 2));
    return { picture: p, x: x, y: y, w: w, h: ih, subject: { left: x + w * s[0], top: y + ih * s[1], right: x + w * s[2], bottom: y + ih * s[3] } };
  };
  BG.homePicture = function (o) {
    var el = h('div', { 'class': 'bg-home-picture', 'data-component-id': 'component.home-picture', 'data-element-id': o.elementId, 'aria-hidden': 'true' });
    el.place = function (box) { var c = BG.homeCrop(box);
      el.style.backgroundImage = 'url(' + c.picture.src + ')'; el.style.backgroundSize = c.w.toFixed(1) + 'px ' + c.h.toFixed(1) + 'px'; el.style.backgroundPosition = c.x.toFixed(1) + 'px ' + c.y.toFixed(1) + 'px';
      el.setAttribute('data-subject', [c.subject.left, c.subject.top, c.subject.right, c.subject.bottom].map(Math.round).join(' ')); return c; };
    return el;
  };
  /* r8.5 (Q544): component.dialog (potwierdzenie końca podejścia wyzwania dnia, element.game.confirm) usunięty — wyjście z wyzwania dnia
     wraca na ekran startowy bez pytania, podejście zapisane (r8.1). */
  /* component.alert — komunikaty błędów: save-error (R-4.5), read-error (R-4.6), game-code-error (R-5.1, BLG-128), crash (R-5.3) */
  /* r9.9.13 (Reprezentant „r9.9.13 ODBIÓR”): komunikat z dwóch zdań łamie się na granicy zdań — każde zdanie w osobnym wierszu (span.bg-alert-line). */
  BG.sentenceLines = function (text) {
    var i = text.indexOf('. ');
    if (i < 0) return text;
    return [h('span', { 'class': 'bg-alert-line' }, text.slice(0, i + 1)), ' ', h('span', { 'class': 'bg-alert-line' }, text.slice(i + 2))];
  };
  BG.alert = function (o) {
    var S = o.S, v = o.variant;
    var text = { 'save-error': S.save_error, 'read-error': S.read_error, 'game-code-error': S.game_code_error, crash: S.crash }[v];
    /* r6 (Q201): wariant w jednym wierszu (krótki tekst) — na niskich oknach komunikat zapisu leży na wierszu wyniku. */
    var brief = v === 'save-error' && (o.line || o.short);
    if (brief) text = S.save_error_short;
    var action = null;
    if (v === 'save-error') action = BG.button({ elementId: o.elementId + '.retry', variant: 'secondary', label: S.retry, interactionId: o.interactionId, action: 'tap', expected: 'ponawia zapis gry; po udanym zapisie komunikat znika, po nieudanym zostaje; gra trwa', onClick: o.onAction, demo: o.demo });
    if (v === 'crash') action = BG.button({ elementId: o.elementId + '.restart', variant: 'light', label: S.restart, interactionId: o.interactionId, action: 'tap', expected: 'przeładowuje grę z ostatnim zapisem: ekran startowy (home.resume-available, gdy zapis gry klasycznej istnieje)', onClick: o.onAction, demo: o.demo });
    return h('div', { 'class': 'bg-alert' + (action ? '' : ' is-plain') + (o.line ? ' is-line' : o.short ? ' is-short' : ''), 'data-component-id': 'component.alert', 'data-element-id': o.elementId, 'data-variant': v, role: 'alert' },
      h('span', { 'class': 'bg-alert-ic' }, BG.icon('warn', 20)), h('span', { 'class': 'bg-alert-text', 'aria-hidden': brief ? 'true' : null }, v === 'game-code-error' ? BG.sentenceLines(text) : text),
      brief ? h('span', { 'class': 'bg-sr' }, S.save_error) : null, action);
  };

  /* r5 (Q135–Q139): animacje. Czasy i krzywe: responsive-spec.md, sekcja „Ruch”. Każda animacja leży na warstwie efektów
     albo na klasie elementu, którą zdejmuje timer — stan gry jest już końcowy, więc animacje nie blokują gry (Q136).
     reduced = prefers-reduced-motion: wyłącznie zmiana przezroczystości do 150 ms. mode=capture: animacji nie ma. */
  /* r7.3 (Q360, Q366, Q367): card — czas karty komunikatu z BG.cardMs (korekta Q366: 2000–3400 ms, min. 2000; card to wartość domyślna),
     zanik 300 ms na końcu; wejście i efekt własne dla karty (CSS .bg-mcard[data-art]). emptyGarden 2500, emptyWave usunięte (bez płatków na polach). Usunięte: praise 800, levelUp 1500, wither 400,
     cardDelay, fullWatering 3000, fullGrow, skip (święto pełnego podlania i jego pominięcie). */
  /* r9.4: kiełek i kępki mchu wyrastające przy ożyciu ziemi (ten sam kiełek co w darni C, w układzie pola 96×96). */
  BG.SPROUT_FX = '<svg viewBox="0 0 96 96" aria-hidden="true"><defs><linearGradient id="fxsl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C4F07A"/><stop offset="1" stop-color="#5DA332"/></linearGradient></defs>' +
    '<g class="fx-moss"><circle cx="22" cy="24" r="9" fill="#8FBF55"/><circle cx="72" cy="30" r="8" fill="#8FBF55"/><circle cx="30" cy="72" r="8.5" fill="#8FBF55"/><circle cx="76" cy="76" r="7.5" fill="#8FBF55"/></g>' +
    '<g class="fx-shoot"><path d="M48 64c0-8 .5-14 1-20" stroke="#4E8A2A" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<path d="M49 47c-9 1-15-4-17-11 8-1 15 2 17 11z" fill="url(#fxsl)" stroke="#2E5A17" stroke-width="1.5"/><path d="M49.5 44c4-8 11-11 18-9-2 8-9 11-18 9z" fill="url(#fxsl)" stroke="#2E5A17" stroke-width="1.5"/></g></svg>';
  /* r9.4: korzonki wrastające w przeszkodę od dołu (rysowane kreską), z rysą przy Kamieniu (is-crack). */
  BG.ROOTS_FX = '<svg viewBox="0 0 96 96" aria-hidden="true" fill="none" stroke-linecap="round">' +
    '<g class="fx-root" stroke="#F3E2B8" stroke-width="3.2"><path pathLength="1" d="M20 96c2-12-4-20 2-32s14-14 12-26"/><path pathLength="1" d="M60 96c-3-10 6-18 2-30s-12-16-6-30"/><path pathLength="1" d="M84 92c-8-6-10-16-20-20"/>' +
    '<path pathLength="1" d="M22 66c-8-2-12-8-16-6"/><path pathLength="1" d="M62 64c8-4 12-10 20-10"/></g>' +
    '<g class="fx-root" stroke="#7A4A22" stroke-width="1.6"><path pathLength="1" d="M20 96c2-12-4-20 2-32s14-14 12-26"/><path pathLength="1" d="M60 96c-3-10 6-18 2-30s-12-16-6-30"/><path pathLength="1" d="M84 92c-8-6-10-16-20-20"/>' +
    '<path pathLength="1" d="M22 66c-8-2-12-8-16-6"/><path pathLength="1" d="M62 64c8-4 12-10 20-10"/></g>' +
    '<path class="fx-rift" pathLength="1" stroke="#2A2622" stroke-width="2.6" d="M52 6l-6 18 9 10-12 16 8 12-7 14 5 14"/></svg>';
  BG.MOTION = { /* r12.3 Pszczoły: lot z postojem na starcie, odstęp kolejnych pszczół i największe spóźnienie */ bees: 1100, beesStep: 40, beesStepMax: 240, /* r9.9.14: lot zysku (Konewka Pustej grządki): postój po pokazaniu, lot, odstęp kolejnych; r9.9.16: bez kropelek z karty wygranej (winFull usunięte); bagMinus — „−1” nad workiem nasion */ gainHold: 900, bagMinus: 650, fly: 750, flyGap: 300, settle: 150, bloom: 450, mono: 600, pop: 250, countUp: 400, deal: 240, dealStep: 80, rain: 1000, dim: 300, step: 3000, stepHold: 1500, fade: 150, crossfade: 800, emptyCount: 1500, emptyDeal: 1900, emptySkip: 600, grow: 300, /* r9.4: pełna linia na poziomie (Q-N4-24) */ petalStart: 250, petalFall: 600, petalRest: 150, petalOut: 250, revive: 500, roots: 450, rootsRest: 100, lineStagger: 20, lineLevel: 1700, /* r10.2: wzrost sadzonki (Q-N4-67) */ growPlant: 1000, growLine: 400, /* r10: zasady etapu 2 */ ruleHold: 500, swirl: 700, /* r11: zasady krain 2–4 (krok ≤ 1,2 s, Ślizg ≤ 350 ms) */ spreadFly: 420, spreadGrow: 400, ring: 620, harvest: 700, /* r13: Jeż — rozgląda się, idzie do kwiatu (160 ms + 90 ms na pole, najwyżej 520), zbiera, odpoczywa i przechodzi; Grabie — pokazują się, stoją i zsuwają */ hogLook: 400, hogStep: 160, hogCell: 90, hogStepMax: 520, hogPick: 220, hogRest: 200, hogHome: 700, rakeShow: 500, rake: 1000, rakeOut: 250, /* r14: kula — przechył z postojem, obrót (razem 1,2 s) i osadzenie; Promień — rozbłysk na rzędy obok, zejście światła, powrót na górę; Gil — krąg wokół pola i przelot */ globeHold: 300, globeTurn: 900, globeLand: 160, sunFlare: 450, sunDrop: 600, sunWrap: 400, sunWait: 500, gilRing: 300, gilFly: 750, slide: 860, stepGap: 300,
    card: 2000, cardIn: 250, cardOut: 300, cardPraise: 350 };
  BG.fx = {
    reduced: function () { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); },
    /* Klasa animacji na elemencie, zdejmowana po czasie (restart przy powtórzeniu). */
    play: function (el, cls, ms, delay) {
      if (!el) return;
      el.classList.remove(cls); void el.offsetWidth;
      if (delay) el.style.animationDelay = delay + 'ms';
      el.classList.add(cls);
      setTimeout(function () { el.classList.remove(cls); if (delay) el.style.animationDelay = ''; }, ms + (delay || 0) + 30);
    },
    fade: function (el) { BG.fx.play(el, 'fx-fade', BG.MOTION.fade); },
    /* (1) Osadzenie: położone pola lekko sprężynują, 150 ms. */
    settle: function (cells, reduced) { cells.forEach(function (c) { if (reduced) BG.fx.fade(c); else BG.fx.play(c, 'fx-settle', BG.MOTION.settle); }); },
    /* r10.8 (Tomasz 2026-12-23 „wersja B”): kwiat z trójki siada na ziemi jako mała sadzonka, a potem cała roślina rośnie do pełnej wielkości (CSS gfl/gpl).
       Poza czyszczoną linią 1000 ms, w czyszczonej linii 400 ms przed sekwencją linii; warstwa rośliny pola ukryta na czas wzrostu (is-growing). Bez wzrostu przy
       ograniczeniu ruchu; wejście gracza nie jest blokowane. Kopia pola zbijanego następnym ruchem znika z początkiem jego rozkwitu (plantGrowEnd, Q-WZR-2). */
    plantGrowEnd: function (board, cells) {
      cells.forEach(function (i) {
        board.fx.querySelectorAll('.fx-plant-grow[data-cell="' + i + '"]').forEach(function (g) { g.remove(); });
        if (board.cells[i]) board.cells[i].classList.remove('is-growing');
      });
    },
    plantGrow: function (board, cells, colorOf, cleared) {
      var M = BG.MOTION;
      cells.forEach(function (i) {
        var b = board.cellBox(i), col = colorOf(i), ms = cleared[i] ? M.growLine : M.growPlant, cell = board.cells[i];
        if (!col) return;
        BG.fx.plantGrowEnd(board, [i]); /* nowa sadzonka zastępuje kopię wcześniejszej na tym polu */
        var g = h('div', { 'class': 'bg-cell fx-tile fx-plant-grow', 'data-cell': i, 'data-color': col, style: { left: b.x + 'px', top: b.y + 'px', width: b.s + 'px', height: b.s + 'px', '--cell': b.s + 'px', '--grow': ms + 'ms' } },
          h('div', { 'class': 'fx-grow-pl' }), h('div', { 'class': 'fx-grow-fl' }));
        board.fx.append(g);
        if (cell) cell.classList.add('is-growing'); /* warstwa rośliny pola ukryta na czas wzrostu (także w czyszczonej linii) */
        setTimeout(function () { if (g.parentNode) BG.fx.plantGrowEnd(board, [i]); }, ms + 30);
      });
    },
    /* (2) Rozkwit: kopia kafla na warstwie efektów rozchyla się i znika, 3 płatki w kolorze kafla opadają; 450 ms. */
    bloom: function (board, indices, colorOf, reduced, ms) {
      ms = ms || BG.MOTION.bloom;
      indices.forEach(function (i, n) {
        var b = board.cellBox(i), col = colorOf(i);
        var tile = h('div', { 'class': 'bg-cell fx-tile' + (reduced ? ' fx-fadeout' : ' fx-bloom'), 'data-variant': 'filled', 'data-color': col, style: { left: b.x + 'px', top: b.y + 'px', width: b.s + 'px', height: b.s + 'px', '--cell': b.s + 'px', animationDuration: (reduced ? BG.MOTION.fade : ms) + 'ms' } });
        board.fx.append(tile);
        setTimeout(function () { tile.remove(); }, (reduced ? BG.MOTION.fade : ms) + 40);
        if (reduced) return;
        for (var k = 0; k < 3; k++) {
          var a = ((i * 47 + k * 120 + n * 13) % 360) * Math.PI / 180, size = Math.round(b.s * 0.5);
          var pe = h('img', { 'class': 'fx-petal', src: BG.petalSrc(board.el, col), alt: '', style: { left: (b.x + b.s / 2) + 'px', top: (b.y + b.s / 2) + 'px', width: size + 'px', height: size + 'px', animationDuration: ms + 'ms',
            '--dx': Math.round(Math.cos(a) * b.s * 0.75) + 'px', '--dy': Math.round(Math.sin(a) * b.s * 0.35 + b.s * 0.8) + 'px', '--rot': ((k ? 1 : -1) * (90 + (i * 31) % 120)) + 'deg' } });
          board.fx.append(pe);
          (function (x) { setTimeout(function () { x.remove(); }, ms + 40); })(pe);
        }
      });
    },
    /* (3) Linia jednego koloru: złoty błysk przesuwa się wzdłuż linii; 600 ms (jeden błysk na linię). Korekta Q366 (Lider): bez plakietki „+500” po ruchu — premię pokazuje karta 3. */
    sweep: function (board, line, S, reduced, cls, ms) {
      var g = board.geo, pitch = g.cell + g.gap, start = g.pad + g.gap, len = 8 * g.cell + 7 * g.gap;
      var box = line.kind === 'row' ? { left: start, top: start + line.index * pitch, width: len, height: g.cell } : { left: start + line.index * pitch, top: start, width: g.cell, height: len };
      ms = ms || BG.MOTION.mono;
      if (!reduced) {
        var sw = h('div', { 'class': (cls || 'fx-sweep') + ' is-' + line.kind, style: { left: box.left + 'px', top: box.top + 'px', width: box.width + 'px', height: box.height + 'px', animationDuration: ms + 'ms' } });
        board.fx.append(sw); setTimeout(function () { sw.remove(); }, ms + 40);
      }
    },
    /* r9: kruszenie cegły i pękniętego Kamienia — kopia przeszkody zapada się, 7 okruchów w jej kolorze opada; 520 ms (reduced: zanik 150 ms). */
    crumble: function (board, indices, kindOf, reduced) {
      indices.forEach(function (i) {
        var b = board.cellBox(i), kind = kindOf(i), ms = reduced ? BG.MOTION.fade : 520;
        var tile = h('div', { 'class': 'bg-cell fx-tile ' + (reduced ? 'fx-fadeout' : 'fx-crumble'), 'data-variant': 'obstacle', 'data-color': kind, style: { left: b.x + 'px', top: b.y + 'px', width: b.s + 'px', height: b.s + 'px', '--cell': b.s + 'px', animationDuration: ms + 'ms' } });
        board.fx.append(tile); setTimeout(function () { tile.remove(); }, ms + 40);
        if (reduced) return;
        for (var k = 0; k < 7; k++) {
          var a = ((i * 53 + k * 51) % 360) * Math.PI / 180, sz = Math.round(b.s * (0.14 + (k % 3) * 0.06));
          var bit = h('span', { 'class': 'fx-shard is-' + (kind === 'brick' ? 'brick' : 'stone'), style: { left: (b.x + b.s / 2) + 'px', top: (b.y + b.s / 2) + 'px', width: sz + 'px', height: sz + 'px',
            '--dx': Math.round(Math.cos(a) * b.s * 0.6) + 'px', '--dy': Math.round(Math.abs(Math.sin(a)) * b.s * 0.5 + b.s * 0.7) + 'px', '--rot': ((k % 2 ? 1 : -1) * (120 + k * 37)) + 'deg', animationDuration: '620ms' } });
          board.fx.append(bit); (function (x) { setTimeout(function () { x.remove(); }, 680); })(bit);
        }
      });
    },
    /* r10 (Q-N4-45…47): zasada poziomu po zbiciu linii. Wywołanie po animacji linii i postoju (BG.MOTION.ruleHold ≥ 500 ms).
       Wir: nad każdym zmienianym kaflem kopia starego koloru obraca się i znika, a kafel w nowym kolorze wkręca się w tym samym kierunku
       (zgodnie ze wskazówkami zegara, jak koło kolorów); nad rzędem albo kolumną zmian przelatuje fala wody. Razem BG.MOTION.swirl (700 ms).
       Opadanie: ogniwo łańcucha = kafle osuwają się (przyspieszając, 160 ms + 90 ms na rząd, najwyżej 520 ms), lekkie odbicie, postój 150 ms,
       zbicie nowej linii (rozkwit 450 ms, ożywienie ziemi, kruszenie); następne ogniwo po 250 ms. Ogniwo ≤ 1,2 s.
       reduced-motion: każdy krok to przenikanie 150 ms bez ruchu. done() po końcu całej zasady. */
    rule: function (board, rule, reduced, done, finalBoard) {
      var M = BG.MOTION;
      if (rule.steps) { BG.fx.ruleSteps(board, rule.steps, reduced, done); return; } /* r11 */
      /* r10 P1 (Reprezentant 2026-12-17): każdy kafel Wiru obraca się sam — pierwsza połowa obrotu w starym kolorze, druga w nowym (kolor zmienia się
         w połowie, 350 ms), wokół kafla rozchodzi się krąg wody; bez pasów nad rzędem. Pod kaflami w czasie obrotu pole bez kwiatu (ziemia widoczna). */
      if (rule.swirl && rule.swirl.length) {
        if (reduced) { board.render(finalBoard, {}); rule.swirl.forEach(function (c) { BG.fx.fade(board.cells[c.i]); }); setTimeout(done, M.fade); return; }
        var under = finalBoard.slice(), half = M.swirl / 2, made = [];
        rule.swirl.forEach(function (c) { under[c.i] = null; });
        board.render(under, {});
        rule.swirl.forEach(function (c) {
          var b = board.cellBox(c.i), box = { left: b.x + 'px', top: b.y + 'px', width: b.s + 'px', height: b.s + 'px', '--cell': b.s + 'px' };
          var ring = h('div', { 'class': 'fx-ring', style: Object.assign({ animationDuration: (M.swirl - 100) + 'ms' }, box) });
          var a = h('div', { 'class': 'bg-cell fx-tile fx-swirl-a', 'data-variant': 'filled', 'data-color': c.from, style: Object.assign({ animationDuration: half + 'ms' }, box) });
          var z = h('div', { 'class': 'bg-cell fx-tile fx-swirl-b', 'data-variant': 'filled', 'data-color': c.to, style: Object.assign({ animationDuration: half + 'ms', animationDelay: half + 'ms' }, box) });
          board.fx.append(ring, a, z); made.push(ring, a, z);
        });
        setTimeout(function () { board.render(finalBoard, {}); made.forEach(function (e) { e.remove(); }); done(); }, M.swirl);
        return;
      }
      var chain = rule.chain || [], k = 0;
      function link() {
        if (k >= chain.length) { done(); return; }
        var st = chain[k++], fallMs = reduced ? M.fade : Math.min(520, 160 + 90 * Math.max.apply(null, st.moves.map(function (m) { return m.rows; }).concat([1])));
        /* r10 P4: w czasie spadku pola docelowe są puste (ziemia albo trawa widoczna), bez ukrywania pola — dawniej mignięcie ciemnego pasa. */
        if (reduced) { board.render(st.boardFallen, {}); st.moves.forEach(function (m) { BG.fx.fade(board.cells[m.to]); }); }
        else {
          var under = st.boardFallen.slice(), falling = [];
          st.moves.forEach(function (m) { under[m.to] = null; });
          board.render(under, {});
          st.moves.forEach(function (m) {
            var a = board.cellBox(m.from), z = board.cellBox(m.to);
            var t = h('div', { 'class': 'bg-cell fx-tile fx-fall', 'data-variant': 'filled', 'data-color': m.v, style: { left: a.x + 'px', top: a.y + 'px', width: a.s + 'px', height: a.s + 'px', '--cell': a.s + 'px', '--dy': (z.y - a.y) + 'px', animationDuration: fallMs + 'ms' } });
            board.fx.append(t); falling.push(t);
          });
          setTimeout(function () { board.render(st.boardFallen, {}); falling.forEach(function (t) { t.remove(); }); st.moves.forEach(function (m) { BG.fx.play(board.cells[m.to], 'fx-land', 160); }); }, fallMs);
        }
        var t1 = fallMs + (reduced ? 0 : 150 + 160);
        setTimeout(function () {
          if (!st.lines.length) { setTimeout(link, reduced ? 0 : 250); return; }
          board.render(st.boardAfter, {});
          var flowers = st.clearedCells.filter(function (i) { return R.isColor(st.boardFallen[i]); });
          if (flowers.length) BG.fx.bloom(board, flowers, function (i) { return st.boardFallen[i]; }, reduced);
          if (st.crumbled.length) BG.fx.crumble(board, st.crumbled, function (i) { return st.boardFallen[i]; }, reduced);
          if (st.greened.length) BG.fx.green(board, st.greened, reduced);
          if (!reduced) st.lines.forEach(function (l) { BG.fx.sweep(board, l, null, false, 'fx-chain', M.bloom); });
          setTimeout(link, (reduced ? M.fade : M.bloom) + (reduced ? 0 : 250));
        }, t1);
      }
      link();
    },
    /* r11 (Q-N4-100…105): kolejne kroki zasad poziomu; każdy zaczyna się od planszy `before` i kończy na `after`, między krokami postój 300 ms.
       Rozsiew: nasionka lecą z obu sąsiadów do luki i wyrasta sadzonka. Krąg: wszystko w kręgu płynie o jedno pole. Zbiór: złota ramka 3 × 3 nad
       skrzyżowaniem, a kwiaty z pól po skosie wpadają do koszyka. Jeż: idzie po swoim rzędzie, zbiera do trzech kwiatów i wraca przy następny rząd.
       Grabie: pokazują się przy prawym brzegu i zsuwają kwiaty rzędów obok w lewo.
       Ograniczenie ruchu: każdy krok to przenikanie 150 ms. */
    ruleSteps: function (board, steps, reduced, done) {
      var M = BG.MOTION, k = 0;
      function px(b) { return { left: b.x + 'px', top: b.y + 'px', width: b.s + 'px', height: b.s + 'px', '--cell': b.s + 'px' }; }
      function add(cls, style, ms, attrs) { var e = h('div', Object.assign({ 'class': cls, style: style }, attrs || {})); board.fx.append(e); setTimeout(function () { e.remove(); }, ms); return e; }
      function tile(cls, v, style, ms) { var o = { brick: 1, stone: 1, 'stone-cracked': 1 }[v]; return add('bg-cell fx-tile ' + cls, style, ms, { 'data-variant': o ? 'obstacle' : 'filled', 'data-color': v }); }
      function bloomStep(st, wait) { /* zakwitnięcie pól kroku (dodatkowe albo linia łańcucha) */
        setTimeout(function () {
          board.render(st.after, {});
          document.dispatchEvent(new CustomEvent('bg-rule-bloom', { detail: st })); /* r12.3: licznik celu dolicza kwiaty kroku w chwili rozkwitu */
          if (st.cleared.length) BG.fx.bloom(board, st.cleared, function (i) { return st.before[i]; }, reduced);
          if (st.crumbled.length) BG.fx.crumble(board, st.crumbled, function (i) { return st.before[i]; }, reduced);
          st.cracked.forEach(function (i) { BG.fx.play(board.cells[i], reduced ? 'fx-fade' : 'fx-crack', 420); });
          if (st.greened.length) BG.fx.green(board, st.greened, reduced);
        }, wait);
        return wait + (reduced ? M.fade : M.bloom + (st.greened.length ? 250 : 0));
      }
      var PLAY = {
        line: function (st) { if (!reduced) st.lines.forEach(function (l) { BG.fx.sweep(board, l, null, false, 'fx-chain', M.bloom); }); return bloomStep(st, 0); },
        harvest: function (st) {
          if (reduced) return bloomStep(st, 0);
          st.at.forEach(function (c) { var b = board.cellBox(c), pitch = board.cellBox(1).x - board.cellBox(0).x, y = Math.floor(c / 8), x = c % 8, x0 = Math.max(0, x - 1), x1 = Math.min(7, x + 1), y0 = Math.max(0, y - 1), y1 = Math.min(7, y + 1);
            add('fx-harvest', { left: b.x - (x - x0) * pitch - 3 + 'px', top: b.y - (y - y0) * pitch - 3 + 'px', width: (x1 - x0) * pitch + b.s + 6 + 'px', height: (y1 - y0) * pitch + b.s + 6 + 'px', transformOrigin: (x - x0) * pitch + b.s / 2 + 'px ' + ((y - y0) * pitch + b.s / 2) + 'px' }, M.harvest + 200); });
          /* Koszyk staje na skrzyżowaniu, kwiaty z 3 × 3 wpadają do niego falą od środka, a ziemia i gruz reagują jak przy rabacie. */
          var c0 = st.at[0], b0 = board.cellBox(c0), sz = b0.s * 1.7;
          st.at.forEach(function (c) { var b = board.cellBox(c); var e = add('fx-basket', { left: b.x + b.s / 2 - sz / 2 + 'px', top: b.y + b.s / 2 - sz / 2 + 'px', width: sz + 'px', height: sz + 'px' }, M.harvest + 560); e.innerHTML = '<img src="assets/img/rule-harvest-basket.webp" alt="">'; });
          setTimeout(function () {
            board.render(st.after, {});
            document.dispatchEvent(new CustomEvent('bg-rule-bloom', { detail: st })); /* r13: licznik celu dolicza kwiaty i ziemię z koszyka */
            st.cleared.forEach(function (i) { var b = board.cellBox(i), to = st.at.map(function (c) { return board.cellBox(c); }).sort(function (u, v) { return Math.hypot(u.x - b.x, u.y - b.y) - Math.hypot(v.x - b.x, v.y - b.y); })[0], far = Math.round(Math.hypot(to.x - b.x, to.y - b.y) / b.s);
              tile('fx-gather', st.before[i], Object.assign(px(b), { '--dx': to.x - b.x + 'px', '--dy': to.y - b.y + b.s * 0.15 + 'px', '--up': -b.s * 0.7 + 'px', animationDelay: far * 60 + 'ms' }), 620 + far * 60); });
            if (st.crumbled.length) BG.fx.crumble(board, st.crumbled, function (i) { return st.before[i]; }, reduced);
            st.cracked.forEach(function (i) { BG.fx.play(board.cells[i], 'fx-crack', 420); });
            if (st.greened.length) BG.fx.green(board, st.greened, reduced);
          }, 320);
          return M.harvest + 480;
        },
        /* r13: Jeż rozgląda się, idzie do kolejnych kwiatów swojego rzędu (każdy zakwita, gdy do niego dojdzie), a potem wraca do brzegu już przy następnym rzędzie.
           Licznik celu dolicza cały krok przy ostatnim kwiecie. Ruch przerwany nowym pokazem (hog.turn) niczego już nie zmienia. */
        hedgehog: function (st) {
          var hog = board.hog, mine;
          if (reduced) { var ms = bloomStep(st, 0); hog.reset(st.next); BG.fx.fade(hog.el); BG.fx.play(board.el, 'is-hogfade', M.fade); return ms; }
          hog.reset(st.row); mine = hog.turn;
          function later(ms, fn) { setTimeout(function () { if (hog.turn === mine) fn(); }, ms); }
          hog.el.classList.add('is-look');
          var t = M.hogLook, cur = st.before.slice(), x0 = -1;
          for (var c = 0; c < 8 && st.before[st.row * 8 + c] === 'void'; c++) x0 = c;
          st.cleared.forEach(function (i, n) {
            var ms = Math.min(M.hogStepMax, M.hogStep + M.hogCell * (i % 8 - x0)), last = n === st.cleared.length - 1; x0 = i % 8;
            later(t, function () { hog.walk(i, ms); }); t += ms;
            later(t, function () {
              cur[i] = null; board.render(last ? st.after : cur, {});
              if (last) document.dispatchEvent(new CustomEvent('bg-rule-bloom', { detail: st }));
              BG.fx.bloom(board, [i], function () { return st.before[i]; }, false);
              if (st.greened.indexOf(i) >= 0) BG.fx.green(board, [i], false);
            }); t += M.hogPick;
          });
          if (!st.cleared.length) document.dispatchEvent(new CustomEvent('bg-rule-bloom', { detail: st }));
          t += st.cleared.length ? M.hogRest : 0;
          later(t, function () { hog.home(st.next, M.hogHome); }); t += M.hogHome;
          later(t, hog.rest);
          return t;
        },
        /* r13: Grabie stają przy prawym brzegu nad zwolnionym rzędem i oboma rzędami obok, a potem jednym ruchem zsuwają kwiaty w lewo. */
        rake: function (st) {
          if (reduced) { board.render(st.after, {}); st.moves.forEach(function (m) { BG.fx.fade(board.cells[m.to]); }); return M.fade; }
          var pitch = board.cellBox(1).x - board.cellBox(0).x, s = board.cellBox(0).s, size = 3 * pitch, end = M.rakeShow + M.rake;
          st.rows.forEach(function (r) {
            var c, real = []; for (c = 0; c < 8; c++) if ([r - 1, r, r + 1].some(function (y) { return y >= 0 && y < 8 && st.before[y * 8 + c] !== 'void'; })) real.push(c);
            /* Zęby dojeżdżają tuż za ostatni kwiat rzędu, który zsuwa się najdalej, więc grabie pchają kwiaty, a nie jadą po nich. */
            var ends = [r - 1, r + 1].map(function (y) { return Math.max.apply(null, st.moves.filter(function (m) { return Math.floor(m.to / 8) === y; }).map(function (m) { return m.to % 8; })); }).filter(function (c) { return c >= 0; });
            if (!ends.length) return;
            var a = board.cellBox(r * 8 + real[real.length - 1]), z = board.cellBox(r * 8 + Math.min.apply(null, ends));
            var e = add('fx-rake', { left: a.x + s * 0.55 + 'px', top: a.y + s / 2 - size / 2 + 'px', width: size + 'px', height: size + 'px', '--dx': z.x - a.x + s * 0.4 + 'px', '--show': M.rakeShow + 'ms', '--go': M.rake + 'ms', '--out': M.rakeOut + 'ms' }, end + M.rakeOut);
            e.innerHTML = '<img src="assets/img/idea-rake.webp" alt="">';
          });
          setTimeout(function () {
            var under = st.before.slice(); st.moves.forEach(function (m) { under[m.from] = null; }); board.render(under, {});
            st.moves.forEach(function (m) { var a = board.cellBox(m.from), z = board.cellBox(m.to); tile('fx-raked', m.v, Object.assign(px(a), { '--dx': z.x - a.x + 'px', animationDuration: M.rake + 'ms' }), M.rake + 20); });
          }, M.rakeShow);
          setTimeout(function () { board.render(st.after, {}); }, end);
          return end + M.rakeOut;
        },
        /* r12.3: pszczoła wylatuje z kwiatu zbitej linii do każdego takiego samego kwiatu, siada, a kwiaty zakwitają naraz, gdy doleci ostatnia. */
        bees: function (st) {
          if (reduced) return bloomStep(st, 0);
          var late = 0;
          st.bees.forEach(function (b, n) {
            var a = board.cellBox(b.from), z = board.cellBox(b.i), d = Math.min(n * M.beesStep, M.beesStepMax), s = Math.max(20, a.s * 0.95); late = Math.max(late, d);
            var e = add('fx-bee', { left: a.x + (a.s - s) / 2 + 'px', top: a.y + (a.s - s) / 2 + 'px', width: s + 'px', height: s + 'px', '--dx': z.x - a.x + 'px', '--dy': z.y - a.y - a.s * 0.35 + 'px', '--up': -a.s * 0.9 + 'px', '--flip': z.x < a.x ? -1 : 1, '--fly': M.bees + 'ms', '--d': d + 'ms' }, M.bees + M.beesStepMax + 420);
            e.innerHTML = '<i><img src="assets/img/idea-bee.webp" alt=""></i>';
          });
          return bloomStep(st, M.bees + late);
        },
        /* r14 Promień: światło oświetlonego rzędu rozlewa się na rzędy obok, a potem oba zakwitają. Samo światło schodzi dopiero po całym ruchu (BG.play). */
        sunray: function (st) {
          if (reduced) return bloomStep(st, 0);
          var top = Math.min(st.row, st.rows[0]), bottom = Math.max(st.row, st.rows[st.rows.length - 1]), real = []; for (var i = top * 8; i < bottom * 8 + 8; i++) if (st.before[i] !== 'void') real.push(i);
          var x0 = Math.min.apply(null, real.map(function (i) { return i % 8; })), x1 = Math.max.apply(null, real.map(function (i) { return i % 8; })), a = board.cellBox(top * 8 + x0), z = board.cellBox(bottom * 8 + x1), m = board.cellBox(st.row * 8);
          if (board.sun) BG.fx.play(board.sun.el, 'is-lit', M.sunFlare + M.bloom);
          add('fx-sunflare', { left: a.x - 3 + 'px', top: a.y - 3 + 'px', width: z.x + z.s - a.x + 6 + 'px', height: z.y + z.s - a.y + 6 + 'px', transformOrigin: '50% ' + (m.y + m.s / 2 - a.y + 3) + 'px', '--from': m.s / (z.y + z.s - a.y), animationDuration: M.sunFlare + M.bloom + 'ms' }, M.sunFlare + M.bloom);
          return bloomStep(st, M.sunFlare);
        },
        /* r14 Gil: podrywa się nad swoim kwiatem, wokół pola rozchodzi się krąg, osiem pól zakwita, a Gil przelatuje na następny kwiat. */
        bullfinch: function (st) {
          var gil = board.gil;
          if (reduced) { var ms = bloomStep(st, 0); if (gil) gil.move(st.to, true); return ms; }
          if (gil) { gil.reset(st.from); gil.up(); }
          var y = Math.floor(st.from / 8), x = st.from % 8, a = board.cellBox(Math.max(0, y - 1) * 8 + Math.max(0, x - 1)), z = board.cellBox(Math.min(7, y + 1) * 8 + Math.min(7, x + 1)), m = board.cellBox(st.from), mine = gil && gil.turn;
          add('fx-gilring', { left: a.x - 3 + 'px', top: a.y - 3 + 'px', width: z.x + z.s - a.x + 6 + 'px', height: z.y + z.s - a.y + 6 + 'px', transformOrigin: m.x + m.s / 2 - a.x + 3 + 'px ' + (m.y + m.s / 2 - a.y + 3) + 'px', animationDuration: M.gilRing + M.bloom + 'ms' }, M.gilRing + M.bloom);
          var end = bloomStep(st, M.gilRing);
          if (st.hover) return end; /* pokaz: o przelocie mówi osobny podpis */
          setTimeout(function () { if (gil && gil.turn === mine) gil.fly(st.to, M.gilFly); }, end);
          return end + M.gilFly;
        },
        /* r14 Śnieżna kula: kula się przechyla (postój), a potem cała grządka obraca się o ćwierć obrotu. Pola i ziemia obracają się razem, kwiaty i przeszkody jadą
           po łuku i cały czas stoją prosto; w połowie drogi grządka maleje, żeby jej rogi nie wyszły za ramę. st.map: dokąd trafia pole (pokaz ma mniejszą planszę). */
        globe: function (st) {
          var globe = board.globe, map = st.map || R.turned, mine = board.turnId = (board.turnId || 0) + 1;
          function finish() { board.groundHold = null; board.render(st.after, {}); }
          if (reduced) { finish(); BG.fx.play(board.grid, 'is-turnfade', M.fade); return M.fade; }
          if (globe) globe.turn(true);
          setTimeout(function () {
            if (board.turnId !== mine) return;
            var real = []; for (var i = 0; i < 64; i++) if (st.before[i] !== 'void') real.push(i);
            var a = board.cellBox(real[0]), z = board.cellBox(real[real.length - 1]), side = z.x + z.s - a.x;
            var inner = h('div', { 'class': 'bg-turn-in' }), wrap = h('div', { 'class': 'bg-turn', 'aria-hidden': 'true', style: { left: a.x + 'px', top: a.y + 'px', width: side + 'px', height: side + 'px', '--turn': M.globeTurn + 'ms' } }, inner);
            function tileAt(i, cls, attrs) { var b = board.cellBox(i); inner.append(h('div', Object.assign({ 'class': 'bg-cell ' + cls, style: { left: b.x - a.x + 'px', top: b.y - a.y + 'px', width: b.s + 'px', height: b.s + 'px', '--cell': b.s + 'px' } }, attrs))); }
            real.forEach(function (i) { tileAt(i, 'is-base', { 'data-variant': 'empty', 'data-ground': board.cells[i].getAttribute('data-ground') }); });
            real.forEach(function (i) { var v = st.before[i]; if (v) tileAt(i, 'fx-tile is-up', { 'data-variant': R.isColor(v) ? 'filled' : 'obstacle', 'data-color': v }); });
            board.el.insertBefore(wrap, board.fx); board.grid.classList.add('is-turning'); board.turnEl = wrap;
            setTimeout(function () {
              if (board.turnId !== mine) return;
              board.turnOff(); finish(); real.forEach(function (i) { if (st.before[i]) BG.fx.play(board.cells[map(i)], 'fx-land', M.globeLand); });
            }, M.globeTurn);
          }, M.globeHold);
          return M.globeHold + M.globeTurn + M.globeLand;
        },
        /* r36: psota kota. Kwiaty lecą, ziemia pęka i wysycha pole po polu, a licznik celu rośnie razem z nią (st.shown). */
        cat: function (st) {
          var cur = st.before.slice(), soil = st.groundBefore ? st.groundBefore.slice() : null, cat = board.cat; st.shown = 0;
          function draw() { board.groundHold = soil; board.render(cur, {}); }
          function tell() { document.dispatchEvent(new CustomEvent('bg-rule-bloom', { detail: st })); }
          function dry(i) { soil[i] = 'soil'; draw(); st.shown++; tell(); var b = board.cellBox(i);
            if (reduced) { BG.fx.fade(board.cells[i]); return; }
            BG.fx.play(board.cells[i], 'fx-catdry', 500); for (var k = 0; k < 5; k++) add('fx-catdust', { left: b.x + b.s * (0.12 + 0.17 * k) + 'px', top: b.y + b.s * 0.78 + 'px', width: b.s * 0.16 + 'px', height: b.s * 0.16 + 'px', '--dx': (k - 2) * 6 + 'px', '--dy': -(8 + k % 2 * 8) + 'px' }, 620); }
          cat.lift = function (m) { cur[m.from] = null; };
          draw();
          return cat.prank(st, function (m) { cur[m.from] = null; cur[m.to] = m.v; draw(); BG.fx.play(board.cells[m.to], reduced ? 'fx-fade' : 'fx-land', 200); }, dry, function () { board.groundHold = st.groundAfter; board.render(st.after, {}); if (!st.dried.length) tell(); });
        },
        swirl: function (st) { return { fn: function (next) { BG.fx.rule(board, { swirl: st.swirl }, reduced, next, st.after); } }; },
        spread: function (st) {
          if (reduced) { board.render(st.after, {}); st.seeds.forEach(function (c) { BG.fx.fade(board.cells[c.i]); }); return M.fade; }
          st.seeds.forEach(function (c) {
            var z = board.cellBox(c.i);
            c.from.forEach(function (f) { var a = board.cellBox(f); add('fx-seed', { left: a.x + a.s / 2 + 'px', top: a.y + a.s / 2 + 'px', '--dx': z.x - a.x + 'px', '--dy': z.y - a.y + 'px', '--up': -a.s * 0.55 + 'px', animationDuration: M.spreadFly + 'ms' }, M.spreadFly); });
            setTimeout(function () { tile('fx-sprout', c.v, Object.assign(px(z), { animationDuration: M.spreadGrow + 'ms' }), M.spreadGrow + 30); }, M.spreadFly);
          });
          setTimeout(function () { board.render(st.after, {}); }, M.spreadFly + M.spreadGrow);
          return M.spreadFly + M.spreadGrow;
        },
        ring: function (st) {
          if (reduced) { board.render(st.after, {}); st.moves.forEach(function (m) { BG.fx.fade(board.cells[m.to]); }); return M.fade; }
          var under = st.before.slice(); st.moves.forEach(function (m) { under[m.from] = null; }); board.render(under, {});
          R.RING.forEach(function (i, n) { add('fx-ripple', Object.assign(px(board.cellBox(i)), { animationDelay: n * 22 + 'ms' }), M.ring + 300); });
          st.moves.forEach(function (m) { var a = board.cellBox(m.from), z = board.cellBox(m.to); tile('fx-flow', m.v, Object.assign(px(a), { '--dx': z.x - a.x + 'px', '--dy': z.y - a.y + 'px', animationDuration: M.ring + 'ms' }), M.ring + 20); });
          setTimeout(function () { board.render(st.after, {}); }, M.ring);
          return M.ring;
        },
        fall: function (st) { return { fn: function (next) { BG.fx.rule(board, { chain: [{ moves: st.moves, boardFallen: st.after, lines: [] }] }, reduced, next, st.after); } }; }
      };
      (function next() {
        if (k && steps[k - 1].kind === 'cat') board.groundHold = null; /* r36 */
        if (k >= steps.length) { done(); return; }
        var st = steps[k++]; board.render(st.before, {}); BG.fx.ruleCue(st.kind);
        var r = PLAY[st.kind](st), gap = k < steps.length ? (reduced ? 0 : M.stepGap) : 0;
        if (r.fn) r.fn(function () { setTimeout(next, gap); }); else setTimeout(next, r + gap);
      })();
    },
    /* r14: kończy obrót od razu (pokaz zasady puszczony od początku). */
    turnStop: function (board) { board.turnId = (board.turnId || 0) + 1; board.groundHold = null; if (board.turnOff) board.turnOff(); },
    /* r11: znak początku zasady dla dźwięku (strona zasady.html gra próbkę do animacji). */
    ruleCue: function (kind) { document.dispatchEvent(new CustomEvent('bg-rule', { detail: kind })); },
    /* r11: Ślizg — sadzonka stoi chwilę w miejscu puszczenia (160 ms), potem zjeżdża 75 ms na pole (najwyżej MOTION.slide razem z postojem) i lekko się odbija. */
    slideMs: function (sl) { var n = Math.max(Math.abs(sl.to.r - sl.from.r), Math.abs(sl.to.c - sl.from.c)); return n ? Math.min(BG.MOTION.slide, 160 + 160 + 75 * n) : 0; },
    slide: function (board, cells, slide, colorOf, reduced, greened) {
      if (reduced || !slide) return 0;
      BG.fx.ruleCue('slide');
      var dy = slide.to.r - slide.from.r, dx = slide.to.c - slide.from.c, pitch = board.cellBox(1).x - board.cellBox(0).x, ms = BG.fx.slideMs(slide), hold = 160;
      cells.forEach(function (i) { var b = board.cellBox(i); var under = h('div', { 'class': 'bg-cell fx-tile', 'data-variant': 'empty', 'data-ground': (greened || []).indexOf(i) >= 0 ? 'soil' : board.cells[i].getAttribute('data-ground'), style: { left: b.x + 'px', top: b.y + 'px', width: b.s + 'px', height: b.s + 'px', '--cell': b.s + 'px' } }); board.fx.append(under); board.cells[i].style.visibility = 'hidden'; setTimeout(function () { under.remove(); }, ms);
        var t = h('div', { 'class': 'bg-cell fx-tile fx-slide', 'data-variant': 'filled', 'data-color': colorOf(i), style: { left: b.x + 'px', top: b.y + 'px', width: b.s + 'px', height: b.s + 'px', '--cell': b.s + 'px', '--dx': -dx * pitch + 'px', '--dy': -dy * pitch + 'px', '--bx': -Math.sign(dx) * 3 + 'px', '--by': -Math.sign(dy) * 3 + 'px', animationDuration: ms - hold + 'ms', animationDelay: hold + 'ms' } });
        board.fx.append(t); setTimeout(function () { t.remove(); board.cells[i].style.visibility = ''; }, ms); });
      return ms;
    },
    /* r9: zielenienie. r10.1 (Q-N4-48/49): pole ożywione jest zwykłym polem — kopia ziemi nad nim rozstępuje się od środka (500 ms, start 250 ms
       po ruchu) i odsłania zwykłe dno; przy ograniczeniu ruchu ziemia znika przezroczystością w 150 ms. Bez trawy i kiełka. */
    green: function (board, indices, reduced) {
      var M = BG.MOTION;
      indices.forEach(function (i, n) {
        var b = board.cellBox(i), d = reduced ? 0 : 250 + (n % 8) * 18, dur = reduced ? M.fade : M.revive;
        var soil = h('div', { 'class': 'bg-cell fx-tile ' + (reduced ? 'fx-soil-fade' : 'fx-soil'), 'data-variant': 'empty', 'data-ground': 'soil', style: { left: b.x + 'px', top: b.y + 'px', width: b.s + 'px', height: b.s + 'px', '--cell': b.s + 'px', animationDelay: d + 'ms', animationDuration: dur + 'ms' } });
        board.fx.append(soil); setTimeout(function () { soil.remove(); }, d + dur + 50);
      });
    },
    /* r9.4 (Q-N4-24): pełna linia na poziomie z celem — sens „ożywiania”. Kolejność (bez reduced-motion):
       0–450 ms rozkwit kwiatów linii (jak w grze klasycznej); od 250 ms płatki opadają z kołysaniem na pole pod kwiatem (600 ms) i leżą na nim;
       postój 150 ms; potem pole ziemi ożywa — ziemia rozstępuje się od środka i odsłania zwykłe dno (500 ms; r10.1 bez mchu i kiełka), a płatki wsiąkają;
       na zwykłym pustym polu płatki po postoju znikają (250 ms). Cegła i Kamień w linii: 0–450 ms wrastają korzonki (Kamień pęka rysą),
       postój 100 ms, potem kruszenie (cegła, pęknięty Kamień) albo pęknięcie (cały Kamień). Kolejne pola linii startują co 20 ms.
       reduced-motion: tylko przezroczystość (rozkwit i zielenienie jak dotąd). Razem najwyżej BG.MOTION.lineLevel. */
    lineLevel: function (board, mv, isColor, reduced) {
      var M = BG.MOTION, flowers = mv.clearedCells.filter(function (i) { return isColor(mv.placedBoard[i]); }), green = {}, lineSet = {};
      (mv.greened || []).forEach(function (i) { green[i] = true; });
      if (reduced) {
        if (flowers.length) BG.fx.bloom(board, flowers, function (i) { return mv.placedBoard[i]; }, true);
        if (mv.crumbled && mv.crumbled.length) BG.fx.crumble(board, mv.crumbled, function (i) { return mv.placedBoard[i]; }, true);
        if (mv.greened && mv.greened.length) BG.fx.green(board, mv.greened, true);
        return;
      }
      var order = {}; mv.lines.forEach(function (l) { l.cells.forEach(function (i, k) { if (order[i] == null) order[i] = k; lineSet[i] = true; }); });
      var lag = function (i) { return (order[i] || 0) * M.lineStagger; };
      var later = function (fn, ms) { setTimeout(fn, ms); };
      /* 1. Ziemia pod linią: kopia pola ziemi leży nad zazielenionym polem do chwili ożycia, potem rozstępuje się od środka. */
      (mv.greened || []).forEach(function (i) {
        var b = board.cellBox(i), t0 = M.petalStart + M.petalFall + M.petalRest + lag(i);
        var soil = h('div', { 'class': 'bg-cell fx-tile fx-soil', 'data-variant': 'empty', 'data-ground': 'soil', style: { left: b.x + 'px', top: b.y + 'px', width: b.s + 'px', height: b.s + 'px', '--cell': b.s + 'px', animationDelay: t0 + 'ms', animationDuration: M.revive + 'ms' } });
        board.fx.append(soil); /* r10.1 (Q-N4-49): bez mchu i kiełka — ziemia rozstępuje się i odsłania zwykłe dno */
        later(function () { soil.remove(); }, t0 + M.revive + 300);
      });
      /* 2. Przeszkody: korzonki (i rysa Kamienia) na kopii przeszkody, potem kruszenie albo pęknięcie. */
      var rootsOn = function (i, kind, crack) {
        var b = board.cellBox(i), d = lag(i);
        var tile = h('div', { 'class': 'bg-cell fx-tile fx-rooted', 'data-variant': 'obstacle', 'data-color': kind, style: { left: b.x + 'px', top: b.y + 'px', width: b.s + 'px', height: b.s + 'px', '--cell': b.s + 'px' } });
        var svg = h('div', { 'class': 'fx-roots' + (crack ? ' is-crack' : ''), style: { '--d': d + 'ms' } }); svg.innerHTML = BG.ROOTS_FX;
        tile.append(svg); board.fx.append(tile);
        return { tile: tile, at: M.roots + M.rootsRest + d };
      };
      (mv.crumbled || []).forEach(function (i) {
        var r = rootsOn(i, mv.placedBoard[i], mv.placedBoard[i] !== 'brick');
        later(function () { r.tile.remove(); BG.fx.crumble(board, [i], function () { return mv.placedBoard[i]; }, false); }, r.at);
      });
      (mv.cracked || []).forEach(function (i) {
        var r = rootsOn(i, 'stone', true);
        later(function () { r.tile.classList.add('fx-crack-out'); BG.fx.play(board.cells[i], 'fx-crack', 420); }, r.at);
        later(function () { r.tile.remove(); }, r.at + 460);
      });
      /* 3. Kwiaty: rozkwit, płatki opadają na pole i leżą; na ziemi wsiąkają przy ożyciu, na zwykłym polu znikają. */
      flowers.forEach(function (i, n) {
        var b = board.cellBox(i), col = mv.placedBoard[i], d = lag(i);
        var tile = h('div', { 'class': 'bg-cell fx-tile fx-bloom', 'data-variant': 'filled', 'data-color': col, style: { left: b.x + 'px', top: b.y + 'px', width: b.s + 'px', height: b.s + 'px', '--cell': b.s + 'px', animationDuration: M.bloom + 'ms', animationDelay: d + 'ms' } });
        board.fx.append(tile); later(function () { tile.remove(); }, M.bloom + d + 40);
        var soilUnder = !!green[i], total = M.petalFall + M.petalRest + (soilUnder ? M.revive : M.petalOut);
        for (var k = 0; k < 3; k++) {
          var seed = (i * 37 + k * 71) % 100, size = Math.round(b.s * (0.34 + (k % 2) * 0.06));
          var lx = Math.round(((k - 1) * 0.26 + (seed % 9 - 4) * 0.012) * b.s), ly = Math.round((0.1 + ((seed >> 2) % 5) * 0.05 - (k === 1 ? 0.12 : 0)) * b.s);
          var pe = h('img', { 'class': 'fx-petal-land' + (soilUnder ? ' is-soil' : ''), src: BG.petalSrc(board.el, col), alt: '',
            style: { left: (b.x + b.s / 2) + 'px', top: (b.y + b.s / 2) + 'px', width: size + 'px', height: size + 'px', animationDuration: total + 'ms', animationDelay: (M.petalStart + d + k * 40) + 'ms',
              '--lx': lx + 'px', '--ly': ly + 'px', '--sw': Math.round(b.s * (k % 2 ? 0.18 : -0.18)) + 'px', '--up': Math.round(-b.s * 0.32) + 'px', '--rot': ((k % 2 ? 1 : -1) * (40 + seed)) + 'deg' } });
          board.fx.append(pe);
          (function (x, t) { later(function () { x.remove(); }, t); })(pe, M.petalStart + d + k * 40 + total + 40);
        }
      });
    },
    /* (4) Plakietka serii wyskakuje, 250 ms. */
    pop: function (el, reduced) { if (reduced) BG.fx.fade(el); else BG.fx.play(el, 'fx-pop', BG.MOTION.pop); },
    /* (7) Nowa trójka wjeżdża do slotów kolejno: start co 80 ms, każdy wjazd 240 ms. */
    deal: function (pieces, reduced) {
      pieces.forEach(function (pe, i) { if (!pe) return; if (reduced) BG.fx.fade(pe); else BG.fx.play(pe, 'fx-deal', BG.MOTION.deal, i * BG.MOTION.dealStep); });
    },
    /* r7.3: karta ruchu (Q340) — wejście 250 ms (8 px w górę, skala 0,96 → 1; pochwała w niej wyskakuje 0,7 → 1,08 → 1 w 350 ms),
       postój, zanik w ostatnich 300 ms; razem 2400 ms. Przy „Rajski ogród!” rozbłysk 16 płatków z pochwały. Zwraca uchwyt { el, stop }:
       stop() zdejmuje kartę od razu (zastąpienie kartą następnego ruchu, bez kolejki). reduced-motion: tylko przezroczystość 150 ms. */
    card: function (host, el, reduced, place, onEnd) {
      host.append(el);
      if (place) place(el);
      /* Korekta Q366: każda karta ma własne wejście i efekt (klasa is-play, CSS .bg-mcard[data-art]) i własny czas (data-duration-ms);
         w ostatnich 300 ms klasa is-play schodzi (ilustracja w klatce szczytowej) i karta gaśnie. reduced-motion: tylko przezroczystość 150 ms. */
      el.classList.add(reduced ? 'fx-card-in-reduced' : 'is-play');
      var M = BG.MOTION, timers = [], ms = +el.getAttribute('data-duration-ms') || M.card;
      var outAt = ms - (reduced ? M.fade : M.cardOut);
      timers.push(setTimeout(function () { el.classList.remove('is-play'); el.classList.add(reduced ? 'fx-card-out-reduced' : 'fx-card-out'); }, outAt));
      var end = function () { timers.forEach(clearTimeout); el.remove(); if (onEnd) onEnd(); };
      timers.push(setTimeout(end, ms + 20));
      /* skip(): pominięcie stuknięciem (Pusta grządka, Q241) — karta znika od razu i rusza następny krok kolejki. */
      return { el: el, ms: ms, stop: function () { timers.forEach(clearTimeout); el.remove(); }, skip: end };
    },
    /* Podlewanie: nowy stopień — skok i rozbłysk 300 ms; utrata — więdnięcie i opadnięcie 400 ms, potem usunięcie. */
    grow: function (el, reduced) {
      if (reduced) { BG.fx.fade(el); return; }
      BG.fx.play(el, 'fx-grow', BG.MOTION.grow);
    },
    /* r7.3 (Q358, Q362): więdnięcie (wither) usunięte — kwiatek nie traci kropelek. */
    /* (12) Święto Pustej grządki (r7, ok. 2,5 s, największe w grze): rozkwit planszy falą od środka, płatki przez cały ekran, duża pochwała
       „Pusta grządka! +2500” z doliczaniem wyniku (1,5 s); o.after() po napisie (wjazd nowej trójki, 1,9 s).
       reduced-motion: bez fali i lotu płatków — płatki na planszy i pochwała tylko przezroczystość, wynik od razu. */
    /* r7.3 (Q366, Q367, korekta Q366): święto Pustej grządki to karta 4 w kolejce. Poza kartą nie ma efektów (bez płatków na polach,
       napisu na planszy i płatków przez ekran); zostaje zwykły rozkwit czyszczonych linii, doliczanie wyniku (1500 ms) i pauza trójki
       (Q241, wyjątek od Q136): nowa trójka pojawia się po 1900 ms, także przy reduced-motion (Q254); stuknięcie albo klik w ekran gry
       po 600 ms kończy pauzę od razu (o.skip — karta 4 znika i rusza następny krok kolejki). */
    emptyGarden: function (board, cleared, colorOf, reduced, o) {
      o = o || {};
      /* r9.9.10 (BLG-116, Q4): w próbie poziomu rozkwit linii robi BG.fx.lineLevel (o.noBloom). */
      if (cleared.length && !o.noBloom) BG.fx.bloom(board, cleared, colorOf, reduced, BG.MOTION.bloom);
      var t0 = Date.now(), done = false, tm = null, host = o.screen;
      var release = function (tapped) {
        if (done) return; done = true; clearTimeout(tm);
        if (host) { host.removeEventListener('pointerdown', onTap, true); ['data-interaction-id', 'data-action', 'data-expected-effect'].forEach(function (k) { host.removeAttribute(k); }); }
        if (o.after) o.after();
        if (tapped && o.skip) o.skip();
      };
      var onTap = function () { if (Date.now() - t0 >= BG.MOTION.emptySkip) release(true); };
      if (host) {
        host.addEventListener('pointerdown', onTap, true);
        host.setAttribute('data-interaction-id', 'interaction.game.empty-garden-skip'); host.setAttribute('data-action', 'tap / klik w ekran gry (po 600 ms)');
        host.setAttribute('data-expected-effect', 'kończy pauzę Pustej grządki: karta „Pusta grządka!” znika, nowa trójka wjeżdża od razu, rusza następna karta kolejki');
      }
      tm = setTimeout(function () { release(false); }, BG.MOTION.emptyDeal);
    },
    /* r7.3 (Q366, Q367): święto pełnego podlania (warstwy, napis, pominięcie stuknięciem) usunięte — karta 6 i rozkwit kwiatka (BG.fwPill). */
    /* (11) Przenikanie tła przy awansie (Q150): stare tło na warstwie nad tłem powierzchni gaśnie w 800 ms (reduced: 150 ms). */
    crossfade: function (surface, setNew, reduced) {
      var old = h('div', { 'class': 'bg-bgfade', 'aria-hidden': 'true' });
      var cs = getComputedStyle(surface);
      old.style.backgroundImage = cs.backgroundImage; old.style.backgroundSize = cs.backgroundSize; old.style.backgroundPosition = cs.backgroundPosition; old.style.backgroundColor = cs.backgroundColor;
      surface.insertBefore(old, surface.firstChild);
      setNew();
      var ms = reduced ? BG.MOTION.fade : BG.MOTION.crossfade;
      old.style.animationDuration = ms + 'ms';
      old.classList.add('fx-bgfade');
      setTimeout(function () { old.remove(); }, ms + 40);
    },
    /* (8) Nowy rekord: deszcz płatków na panelu, 1 s. r6 (Q176): droga spadku = wysokość karty + 48 px, więc płatki są widoczne
       na karcie przez cały czas animacji na każdym targecie (w r5 stała droga 520 px przechodziła przez niską kartę mac-wide w ~60% czasu). */
    rain: function (card, reduced) {
      if (reduced) return;
      var layer = h('div', { 'class': 'fx-rain', 'aria-hidden': 'true', style: { '--fall': (card.offsetHeight + 48) + 'px' } });
      var cols = ['berry', 'poppy', 'sun', 'drop', 'leaf'];
      for (var i = 0; i < 18; i++) {
        layer.append(h('img', { 'class': 'fx-rain-petal', src: 'assets/img/petal-' + cols[i % 5] + '.webp', alt: '', style: { left: ((i * 53) % 100) + '%', animationDelay: ((i * 37) % 400) + 'ms', animationDuration: (600 - (i * 37) % 400 + 400) + 'ms', '--rot': ((i % 2 ? 1 : -1) * (120 + i * 17 % 160)) + 'deg' } }));
      }
      card.append(layer);
      setTimeout(function () { layer.remove(); }, BG.MOTION.rain + 60);
    }
  };

  /* r8 „Podróż przez krainy” (Q432–Q436): 4 krainy × 4 ogrody × 5 poziomów (assets/lands/world.json). Poziom gry klasycznej L (1–80, liczony
     w całej podróży; R-2.11: 1 + ⌊wynik / 800⌋, nowa gra od progu najwyższego poziomu, Q418–Q423) → kraina ⌊(L−1)/20⌋, ogród ⌊(L−1)/5⌋ mod 4,
     ukończone poziomy ogrodu (L−1) mod 5 (places). Wejście do poziomu L to krok step = places + 1 sceny ogrodu (ogrod.html), który odsłania miejsce
     step — na poziomie L odsłonięte są miejsca 1 … step (revealed). */
  BG.LAND_KEYS = { 'spring-meadow': 'spring', 'summer-rose-garden': 'summer', 'golden-orchard': 'autumn', 'frost-garden': 'winter' };
  /* Napis w jednej linii (Tomasz 2026-11-28: długie nazwy na wąskim telefonie): gdy się zawija, czcionka maleje co 0,5 px do minimum. */
  BG.fitLine = function (el, min) {
    if (!el) return; el.style.fontSize = ''; el.style.whiteSpace = 'nowrap';
    var fs = parseFloat(getComputedStyle(el).fontSize), box = el.parentElement;
    var over = function () { var s = 0; [].forEach.call(box.children, function (c) { s += c.offsetWidth; }); return s + 8 > box.clientWidth; };
    while (over() && fs > min) { fs -= 0.5; el.style.fontSize = fs + 'px'; }
    return !over();
  };
  BG.journeyPos = function (world, level) {
    var i = Math.max(0, level - 1), li = Math.floor(i / 20) % world.lands.length, land = world.lands[li];
    var gi = Math.floor(i / 5) % land.gardens.length;
    return { land: land, landIndex: li, landKey: BG.LAND_KEYS[land.id], garden: land.gardens[gi], gardenIndex: gi, places: i % 5, step: i % 5 + 1, revealed: i % 5 + 1, level: level };
  };
  /* Nazwy krain i ogrodów z fixture (strings.lands, land_titles, gardens; pl i en), klucze z world.json. */
  BG.landName = function (S, land) { return (S.lands && S.lands[land.id]) || land.name; };
  BG.landTitle = function (S, land) { return (S.land_titles && S.land_titles[land.id]) || land.name; };
  /* r26: własna nazwa ogrodu (miejsca) — fixtures `places`; step 1–5 w obrębie miejsca zbiorczego. */
  BG.placeName = function (S, g, step) { return ((S.places && S.places[g.id]) || [])[step - 1] || ''; };
  BG.gardenName = function (S, g) { return (S.gardens && S.gardens[g.id]) || g.name; };

  /* component.place-fog (r8): jedna mgła — ten sam element w scenach ogrodu i krainy (ogrod.html), na tle gry (component.garden-backdrop)
     i na mapie podróży (component.journey-map). box [cx, cy, rx, ry] w polu mapy 1376×768.
     Warianty: place — mgła nieodkrytego miejsca na mapie ogrodu (gęsta, z poświatą); land — mgła ogrodu albo miejsca na mapie krainy (lżejsza). */
  BG.fog = function (box, variant) {
    return h('div', { 'class': 'bg-fog', 'data-component-id': 'component.place-fog', 'data-variant': variant || 'place', 'aria-hidden': 'true',
      style: { left: (box[0] - box[2]) + 'px', top: (box[1] - box[3]) + 'px', width: 2 * box[2] + 'px', height: 2 * box[3] + 'px' } });
  };

  /* component.gardener (r8): ogrodnik — ta sama postać w scenach (marsz: arkusz gardener-walk, 6 klatek; postoje i obrót: gardener-turn, 4 klatki)
     i na mapie podróży. Pole 38×92 px mapy ogrodu; sceny ustawiają klatki animacjami na .spr i .pose; o.frame (0 bokiem, 1 w pół obrotu, 2 przodem,
     3 z ręką w górze) daje stałą klatkę postoju (wariant still). */
  BG.gardener = function (o) {
    o = o || {};
    var spr = h('div', { 'class': 'spr' }), pose = h('div', { 'class': 'pose' });
    var el = h('div', { 'class': 'bg-gardener' + (o.cls ? ' ' + o.cls : ''), 'data-component-id': 'component.gardener', 'data-variant': o.frame != null ? 'still' : 'scene' },
      h('div', { 'class': 'bg-gardener-shadow' }), h('div', { 'class': 'body', role: o.label === false ? null : 'img', 'aria-label': o.label === false ? null : (o.label || 'ogrodnik') }, spr, pose));
    if (o.frame != null) { spr.style.opacity = '0'; pose.style.opacity = '1'; pose.style.backgroundPosition = (o.frame * 100 / 3).toFixed(3) + '% 0'; }
    return el;
  };

  /* component.garden-backdrop (r8, Q435): tło gry klasycznej — mapa bieżącego ogrodu wokół ostatnio odsłoniętego miejsca, mgła (component.place-fog
     place) nad miejscami jeszcze nieodkrytymi, przygaszenie pod planszą. Kadr: telefon 1,5 wysokości ekranu, komputer 1,5 szerokości; miejsce
     w środku, kadr nie wychodzi poza mapę. o: { pos, gm (garden-<id>.json), width, height, wide, elementId } */
  BG.gardenBackdrop = function (o) {
    var W = 1376, H = 768, gm = o.gm, n = o.pos.revealed, e = n > 0 ? gm.elements[n - 1] : null, at = e ? e.at : (gm.entrance || [688, 700]);
    var sw = o.width, sh = o.height, k = o.wide ? 1.5 * sw / W : 1.5 * sh / H;
    var x = Math.min(0, Math.max(sw - W * k, sw / 2 - at[0] * k)), y = Math.min(0, Math.max(sh - H * k, sh / 2 - at[1] * k));
    var cam = h('div', { 'class': 'bg-gmap-cam', style: { width: W + 'px', height: H + 'px', backgroundImage: 'url(' + o.pos.garden.img + ')', transform: 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px) scale(' + k + ')' } });
    gm.elements.forEach(function (el) { if (el.n <= n) return; (el.fog || []).forEach(function (b) { cam.append(BG.fog(b, 'place')); }); });
    var out = h('div', { 'class': 'bg-gmap', 'data-component-id': 'component.garden-backdrop', 'data-element-id': o.elementId || null, 'data-garden': o.pos.garden.id, 'data-land': o.pos.land.id, 'data-revealed': String(n), 'aria-hidden': 'true' }, cam);
    out.windView = { x: Math.round(x), y: Math.round(y), k: k, w: sw, h: sh };
    return out;
  };

  /* component.watering-can-icon (r8): jedna konewka — przycisk Konewki, konewka nad podlewanym polem, samouczek, karta 5 (kropelki) i karta 9
     (Pełne podlanie → +1 Konewka). o: { cls, plus (napis na brzuścu, np. „+1”) }; rozmiar i przechylenie daje miejsce użycia (CSS). */
  BG.canIcon = function (o) {
    o = o || {};
    return '<svg class="bg-can-icon' + (o.cls ? ' ' + o.cls : '') + '" viewBox="0 0 64 46" aria-hidden="true"><path d="M10 15h26l4 25H14z" fill="#5FB0E8" stroke="#145C9E" stroke-width="2.5" stroke-linejoin="round"/><path d="M36 21l20-10 3 4-21 13" fill="#5FB0E8" stroke="#145C9E" stroke-width="2.5" stroke-linejoin="round"/><circle cx="58" cy="12" r="4" fill="#8FD0F8" stroke="#145C9E" stroke-width="2"/><path d="M14 15c0-9.5 18-9.5 18 0" fill="none" stroke="#145C9E" stroke-width="3" stroke-linecap="round"/><path d="M16 23h16" stroke="#fff" stroke-width="2" opacity=".6" stroke-linecap="round"/>'
      + (o.plus ? '<text x="25" y="36" text-anchor="middle" font-size="11" font-weight="900" fill="#fff" stroke="#145C9E" stroke-width=".8" paint-order="stroke">' + o.plus + '</text>' : '') + '</svg>';
  };
  /* Przycisk Konewki (element.game.watering-can) w pigułce Podlewania (component.combo-badge, wariant with-can): ikona, „×N”;
     aria-pressed = podlewanie włączone; bez Konewek nieaktywny. Ten sam przycisk w grze i w samouczku (tam bez ID i bez interakcji). */
  BG.canButton = function (o) {
    var n = h('span', { 'class': 'bg-can-n' }, '×' + (o.count || 0));
    var b = h('button', merge({ type: 'button', 'class': 'bg-can', 'data-element-id': o.elementId || null, 'aria-pressed': o.pressed ? 'true' : 'false', tabindex: o.inert ? '-1' : null }, ia(o)),
      h('span', { 'class': 'bg-can-art', html: BG.canIcon() }), n);
    b.setCount = function (c, S) { n.textContent = '×' + c; b.disabled = !o.inert && c === 0; b.setAttribute('data-count', String(c)); if (S) b.setAttribute('aria-label', BG.fmt(S.can_sr, { n: c })); };
    /* r8.4: wariant attention — żaden klocek się nie mieści, a są Konewki: złota pulsująca poświata (tabela „Ruch”, wiersz 16). */
    b.setAttention = function (on) { if (on) b.setAttribute('data-variant', 'attention'); else b.removeAttribute('data-variant'); };
    b.setCount(o.count || 0, o.S);
    return b;
  };
  /* Konewka nad polem (podlewanie w grze i w samouczku): konewka przechyla się, z dzióbka kapią krople, na polu rozchodzi się kółko wody,
     potem pole rozkwita i znika. layer — warstwa efektów nad polami, box { x, y, s } pola w tej warstwie. */
  /* r9.9.14: lot zysku do wskaźnika (BG.fx.fly) — ikona startuje ze środka elementu from i łukiem w górę ląduje na środku to (lekko maleje),
     w warstwie host (powierzchnia produktu, skala jak w Rozkwicie). still: t (0–1) — stała klatka lotu w capture. Ograniczony ruch: przezroczystość 150 ms. */
  BG.fx.fly = function (o) {
    var host = o.host, hr = host.getBoundingClientRect(), kk = hr.width / host.offsetWidth || 1, a = o.from.getBoundingClientRect(), b = o.to.getBoundingClientRect(), sz = o.size || 28;
    var x0 = (a.left + a.width / 2 - hr.left) / kk - sz / 2, y0 = (a.top + a.height / 2 - hr.top) / kk - sz / 2;
    var dx = (b.left + b.width / 2 - hr.left) / kk - sz / 2 - x0, dy = (b.top + b.height / 2 - hr.top) / kk - sz / 2 - y0, lift = Math.min(90, 30 + Math.abs(dx) * 0.25);
    var at = function (t) { return 'translate(' + (dx * t) + 'px,' + (dy * t - Math.sin(Math.PI * t) * lift) + 'px) scale(' + (1 + 0.2 * Math.sin(Math.PI * t) - 0.15 * t) + ')'; };
    var el = h('span', { 'class': 'fx-fly', 'aria-hidden': 'true', html: o.html, style: { left: x0 + 'px', top: y0 + 'px', width: sz + 'px', height: sz + 'px' } });
    host.append(el);
    if (o.still != null) { el.style.transform = at(o.still); return el; }
    if (BG.fx.reduced()) { el.style.transform = at(1); el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150 }).onfinish = function () { el.remove(); if (o.onArrive) o.onArrive(); }; return el; }
    var frames = [0, .25, .5, .75, 1].map(function (t) { return { transform: at(t), offset: t }; });
    el.animate(frames, { duration: o.ms || BG.MOTION.fly, easing: 'cubic-bezier(.45,0,.35,1)', fill: 'forwards' }).onfinish = function () { el.remove(); if (o.onArrive) o.onArrive(); };
    return el;
  };
  BG.fx.pour = function (layer, box) {
    var cw = Math.round(box.s * 1.9), cx = box.x + box.s / 2;
    var can = h('div', { 'class': 'fx-can', html: BG.canIcon(), style: { left: Math.round(cx - cw * 0.92) + 'px', top: Math.round(box.y - cw * 0.62) + 'px', width: cw + 'px' } });
    layer.append(can); setTimeout(function () { can.remove(); }, 760);
    [0, 1, 2, 3].forEach(function (k) {
      var d = h('span', { 'class': 'fx-can-drop', style: { left: Math.round(cx - 3 + (k - 1.5) * box.s * 0.12) + 'px', top: Math.round(box.y - box.s * 0.25) + 'px', animationDelay: (200 + k * 60) + 'ms', '--fall': Math.round(box.s * 0.6) + 'px' } });
      layer.append(d); setTimeout(function () { d.remove(); }, 800);
    });
    var ring = h('span', { 'class': 'fx-can-splash', style: { left: box.x + 'px', top: box.y + 'px', width: box.s + 'px', height: box.s + 'px' } });
    layer.append(ring); setTimeout(function () { ring.remove(); }, 900);
  };

  /* component.panel (r8): wspólne okno nad ekranem — zasłona (.bg-scrim), karta z ramą z obrazu (.bg-card), tytuł, treść, przyciski
     (component.button). Używają go: component.game-over-panel, okno „od nowa” (element.home.restart-panel)
     i samouczek Konewki (element.game.can-tutorial). o: { elementId, componentId, variant, role, title, titleId, titleCls, label, describedBy,
     body: [węzły], actions: [component.button], row, cls, scrim } */
  BG.panel = function (o) {
    var tid = o.titleId || (o.elementId ? o.elementId + '.title' : null);
    var card = h('div', { 'class': 'bg-card' + (o.cls ? ' ' + o.cls : '') + (o.row ? ' is-row' : ''), 'data-component-id': o.componentId || 'component.panel', 'data-element-id': o.elementId || null, 'data-variant': o.variant || null,
      role: o.role || 'dialog', 'aria-modal': 'true', 'aria-labelledby': o.title != null ? tid : null, 'aria-label': o.title == null ? o.label : null, 'aria-describedby': o.describedBy || null },
      o.title != null ? h('h2', { id: tid, 'class': o.titleCls || null }, o.title) : null, o.body || null, o.actions ? h('div', { 'class': 'bg-actions' }, o.actions) : null);
    return o.scrim === false ? card : h('div', { 'class': 'bg-scrim' }, card);
  };

  /* Samouczek Konewki (r8; szkic 2026-11-28): przy pierwszej Konewce gra pokazuje na przykładowej planszy, jak działa: 3 Konewki, stuknięcie
     Konewki, zbicie 2 pól, wyłączenie Konewki. Ręka pokazuje stuknięcia; „Pokaż jeszcze raz” i „Graj”. Okno: component.panel; pigułka:
     component.combo-badge z przyciskiem Konewki; pola: component.board-cell; podlewanie: BG.fx.pour.
     o.still = true (capture): stała klatka chwili po pierwszym polu — „Każde pole zużywa jedną Konewkę.”, ×2, podlewanie włączone, ręka nad drugim polem. */
  BG.canTutorial = function (o) {
    var S = o.S, host = o.host, timers = [], cell = 46;
    var HAND = '<svg viewBox="0 0 40 48" aria-hidden="true"><path d="M14 4c2.2 0 4 1.8 4 4v14l2-.3V18c0-2 1.6-3.4 3.5-3.4S27 16 27 18v4.5l1.2-.2c1.9-.3 3.8 1 3.8 3v1.2c1.9-.2 3.6 1.2 3.6 3.1V36c0 6-4.6 10-10.6 10h-4.4c-3.4 0-6.4-1.8-8-4.7L5 31.5c-1-1.8-.4-4 1.4-5 1.6-.9 3.6-.5 4.7.9l.9 1.2V8c0-2.2 1.8-4 4-4z" fill="#FFE3C8" stroke="#6B3E1E" stroke-width="2.2" stroke-linejoin="round"/></svg>';
    var LAYOUT = ['.pl.', 'sbbd', 'lsdp', 'bp.s'], COL = { p: 'poppy', s: 'sun', l: 'leaf', d: 'drop', b: 'berry' };
    var caption = h('p', { 'class': 'bg-tut-caption', 'aria-live': 'polite', 'data-element-id': 'element.game.can-tutorial.caption' });
    var stage = h('div', { 'class': 'bg-tut-stage' });
    var can = BG.canButton({ count: 3, inert: true });
    var pill = BG.comboBadge({ drops: 3, S: S, elementId: null, can: can }); /* „Za 3 kropelki dostajesz Konewkę”: pełne kropelki i rozkwit */
    var grid = h('div', { 'class': 'bg-tut-grid', style: { '--cell': cell + 'px' } });
    var cells = [];
    LAYOUT.join('').split('').forEach(function (ch) { var c = BG.cell({ color: COL[ch] }); c.style.width = cell + 'px'; c.style.height = cell + 'px'; c.style.setProperty('--cell', cell + 'px'); cells.push(c); grid.append(c); });
    var fxl = h('div', { 'class': 'bg-tut-fx' });
    var boardBox = h('div', { 'class': 'bg-tut-board' }, grid, fxl);
    var hand = h('div', { 'class': 'bg-tut-hand', html: HAND });
    stage.append(h('div', { 'class': 'bg-tut-pillrow' }, pill), boardBox, hand);
    var again = BG.button({ elementId: 'element.game.can-tutorial.replay', variant: 'secondary', label: S.tut_again, interactionId: 'interaction.game.can-tutorial.replay', action: 'tap', expected: 'odtwarza samouczek od początku (przykładowa plansza, 3 Konewki)', onClick: function () { run(); } });
    var play = BG.button({ elementId: 'element.game.can-tutorial.play', variant: 'primary', label: S.tut_play, interactionId: 'interaction.game.can-tutorial.play', action: 'tap / Escape', expected: 'zamyka samouczek; gra trwa z Konewkami gracza, podlewanie wyłączone', onClick: function () { close(); } });
    var overlay = BG.panel({ elementId: 'element.game.can-tutorial', title: S.tut_title, cls: 'bg-tut', row: true, body: [caption, stage], actions: [again, play] });
    var btns = overlay.querySelector('.bg-actions');
    host.append(overlay);
    function at(ms, f) { timers.push(setTimeout(f, ms)); }
    function rel(el) { var s = stage.getBoundingClientRect(), r = el.getBoundingClientRect(), k = s.width / stage.offsetWidth || 1; return { x: (r.left - s.left) / k, y: (r.top - s.top) / k, w: r.width / k, h: r.height / k }; }
    var handOn = null;
    function moveHand(el) { handOn = el; var r = rel(el); hand.style.transform = 'translate(' + Math.round(r.x + r.w * 0.45) + 'px,' + Math.round(r.y + r.h * 0.5) + 'px)'; }
    function tap() { BG.fx.play(hand, 'is-tap', 380); }
    function aim(on) { can.setAttribute('aria-pressed', on ? 'true' : 'false'); boardBox.classList.toggle('is-watering', on); }
    function empty(c) { c.setAttribute('data-variant', 'empty'); c.removeAttribute('data-color'); }
    function pour(c) {
      var r = rel(c), g = rel(grid), x = r.x - g.x, y = r.y - g.y, col = c.getAttribute('data-color');
      BG.fx.pour(fxl, { x: x, y: y, s: cell });
      setTimeout(function () {
        var bl = h('div', { 'class': 'bg-cell fx-tile fx-bloom', 'data-variant': 'filled', 'data-color': col, style: { position: 'absolute', left: x + 'px', top: y + 'px', width: cell + 'px', height: cell + 'px', '--cell': cell + 'px', animationDuration: '600ms' } });
        fxl.append(bl);
        for (var k = 0; k < 4; k++) { var a = (k * 90 + 30) * Math.PI / 180; fxl.append(h('img', { 'class': 'fx-petal', src: BG.petalSrc(host, col), alt: '', style: { left: (x + cell / 2) + 'px', top: (y + cell / 2) + 'px', width: '22px', height: '22px', animationDuration: '600ms', '--dx': Math.round(Math.cos(a) * 34) + 'px', '--dy': Math.round(Math.sin(a) * 16 + 30) + 'px', '--rot': (k * 70) + 'deg' } })); }
        empty(c);
      }, 380);
      setTimeout(function () { fxl.replaceChildren(); }, 1000);
    }
    var steps = [
      [0, S.tut_1, function () { pill.classList.add('is-lit'); moveHand(pill.querySelector('.bg-drops')); }],
      [2200, S.tut_2, function () { pill.classList.remove('is-lit'); moveHand(can); }],
      [3000, null, function () { tap(); aim(true); }],
      [4200, S.tut_3, function () { moveHand(cells[5]); }],
      [5000, null, function () { tap(); pour(cells[5]); can.setCount(2); }],
      [6400, S.tut_4, function () { moveHand(cells[10]); }],
      [7200, null, function () { tap(); pour(cells[10]); can.setCount(1); }],
      [8600, S.tut_5, function () { moveHand(can); }],
      [9400, null, function () { tap(); aim(false); }],
      [10600, null, function () { hand.classList.add('is-away'); btns.classList.add('is-on'); }]
    ];
    function reset() {
      timers.forEach(clearTimeout); timers = [];
      LAYOUT.join('').split('').forEach(function (ch, i) { var c = cells[i]; if (COL[ch]) { c.setAttribute('data-variant', 'filled'); c.setAttribute('data-color', COL[ch]); } else empty(c); });
      can.setCount(3); aim(false); hand.classList.remove('is-away'); btns.classList.remove('is-on'); pill.classList.remove('is-lit');
    }
    function run() { reset(); steps.forEach(function (s) { at(s[0], function () { if (s[1]) caption.textContent = s[1]; s[2](); }); }); }
    function close() { timers.forEach(clearTimeout); overlay.remove(); if (o.onClose) o.onClose(); }
    overlay.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.preventDefault(); close(); } });
    if (o.still) { reset(); caption.textContent = S.tut_4; aim(true); empty(cells[5]); can.setCount(2); btns.classList.add('is-on'); overlay.setAttribute('data-capture-frame', 'second-cell'); }
    else requestAnimationFrame(function () { BG.fx.play(overlay.querySelector('.bg-card'), 'fx-panel', 250); run(); });
    return { el: overlay, close: close, layout: function () { if (o.still) moveHand(cells[10]); else if (handOn) moveHand(handOn); } };
  };

  /* Rozgrywka na żywo: plansza + trójka + wynik + seria + punkty ruchu, przeciąganie (R-1.4, R-1.5, R-1.8). */
  BG.play = function (o) {
    var g = o.geo, S = o.S, loc = o.loc, st = o.state, next = R.rng(o.seed), surface = o.surface, ids = o.ids;
    var board = o.board, tray = o.tray, strip = o.strip;
    /* r9: teren poziomu (ziemia, trawa) czytany przy każdym renderze planszy ze stanu gry. */
    board.groundRef = function () { return st.ground || null; };
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var busy = false, drag = null;
    /* r8.6: emptyHold — pauza Pustej grządki trwa; razem z kolejką kart i krokiem końca daje game.locked.
       Q565: zwykłe położenie klocka bez karty nie ustawia blokady. */
    var emptyHold = false, ruleHold = false; /* r10: ruleHold — trwa animacja zasady poziomu (Wir, Opadanie) */
    /* r7.3: w pasku zostaje tylko Podlewanie; punkty ruchu są w karcie ruchu (o.card: { host, place(el) }; bez o.card karta stoi pod paskiem). */
    var comboHost = h('div', { 'class': 'bg-strip-left' }), pointsHost = h('div', { 'class': 'bg-strip-right' });
    strip.replaceChildren(comboHost, pointsHost);
    var cardCfg = o.card || { host: pointsHost, place: null }, cardNow = null, fwNow = null;
    var cardIds = o.cardIds || { card: ids.card || 'element.game.move-card', praise: ids.praise || 'element.game.praise', points: ids.points, drops: ids.drops || 'element.game.drops-gain' };
    /* r7.3 (Q356, Q360, Q366): kolejka komunikatów — każdy krok to ta sama karta (2000 ms), nigdy kilka naraz; kroki następnego
       ruchu dołączają na koniec kolejki; gra się nie zatrzymuje. Kropelki w pigułce zmieniają się, gdy zaczyna się krok kropelek;
       w kroku „Pełne podlanie!” kwiatek wskaźnika rozkwita (BG.fwPill) przez czas karty, potem zaczyna od nowa. */
    var queue = [], running = false;
    function cardEl(spec) { return BG.moveCard({ S: S, loc: loc, step: spec.step, praise: spec.praise, points: spec.points, greened: spec.greened, monoColor: spec.monoColor, gain: spec.gain, dropsAfter: spec.dropsAfter, count: spec.count, cansGain: spec.cansGain, emptyCan: spec.emptyCan, ids: cardIds }); }
    function enqueue(steps) { queue = queue.concat(steps); if (!running) nextStep(); }
    function nextStep() {
      cardNow = null;
      var s = queue.shift();
      if (!s) { running = false; return; }
      running = true;
      var after = nextStep, el = cardEl(s), ms = +el.getAttribute("data-duration-ms");
      if (s.step === 'full') {
        paintCombo(3, false);
        var rs = BG.fwPill(comboHost.firstChild, reduced ? "reduced" : "anim", [], ms);
        fwNow = { stop: function () { rs(); fwNow = null; } };
        after = function () { if (fwNow) fwNow.stop(); paintCombo(s.dropsAfter, true); nextStep(); };
        /* Konewka przybywa z kartą „Pełne podlanie” (i pierwsza otwiera samouczek); cansAfter z kroku, inaczej stan po ruchu. */
        if (s.can || s.cansAfter != null) paintCan(s.cansAfter != null ? s.cansAfter : (st.cans || 0), true);
      }
      if (s.step === 'drops') paintCombo(s.dropsAfter, true);
      cardNow = BG.fx.card(cardCfg.host, el, reduced, cardCfg.place, after);
      /* r9.9.14: Pusta grządka z +1 Konewką — najpierw widać wiersz na karcie, postój, potem Konewka dolatuje do licznika (×n), który podskakuje. */
      if (s.step === 'points' && s.emptyCan && o.animate) {
        var gEl = el.querySelector('.bg-mcard-gain');
        setTimeout(function () {
          if (!gEl || !gEl.isConnected || !canBtn) { paintCan(shownCans + 1, true); return; }
          BG.fx.fly({ host: o.surface, from: gEl.querySelector('.bg-mcard-gain-ic'), to: canBtn, html: BG.canIcon(), size: 30, onArrive: function () { paintCan(Math.min(R.CANS_MAX, shownCans + 1), true); } });
        }, BG.MOTION.gainHold);
      }
    }
    /* Stała klatka (capture i stany bez odtwarzania): jeden krok kolejki; w user_preview znika po swoim czasie. */
    function showStatic(spec) {
      var el = cardEl(spec);
      cardCfg.host.append(el); if (cardCfg.place) cardCfg.place(el);
      cardNow = { el: el, stop: function () { el.remove(); } };
      if (o.animate) { var tm = setTimeout(function () { el.classList.add(reduced ? 'fx-card-out-reduced' : 'fx-card-out'); setTimeout(function () { el.remove(); }, BG.MOTION.cardOut); }, (+el.getAttribute("data-duration-ms") || BG.MOTION.card) - BG.MOTION.cardOut);
        cardNow.stop = function () { clearTimeout(tm); el.remove(); }; }
    }
    /* Karta przygasa, gdy przeciągany klocek jest nad obszarem pod nią (Q348): podgląd i wyróżnienie linii (R-1.4) zostają czytelne. */
    function dimCard(gh) {
      var el = cardNow && cardNow.el; if (!el || !el.isConnected) return;
      var on = false;
      if (gh) { var a = gh.getBoundingClientRect(), b = el.getBoundingClientRect(); on = a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top; }
      el.classList.toggle('is-dimmed', on);
    }
    /* Stała klatka kroku „Pełne podlanie!”: kwiatek wskaźnika w szczycie rozkwitu (r7.3, Q367: bez osobnego święta). */
    function fullWatering(still) {
      if (fwNow) fwNow.stop();
      var rs = BG.fwPill(comboHost.firstChild, 'still', []);
      fwNow = { stop: function () { rs(); fwNow = null; } };
    }

    function expected(i) {
      return 'przeciąganie: klocek w rozmiarze pól planszy (dotyk: nad palcem); nad miejscem, gdzie się mieści, podświetla pola i linie do wyczyszczenia (×2 inaczej); puszczenie tam kładzie klocek, inaczej wraca do slotu ' + (i + 1);
    }
    function makePiece(p, i) {
      var pe = BG.piece({ piece: p, cell: g.pc, gap: g.pg, S: S, elementId: ids.piece + (i + 1), variant: o.interactive ? 'tray' : 'static', interactionId: ids.drag + (i + 1), action: 'drag (dotyk albo mysz)', expected: expected(i) });
      if (o.interactive) pe.addEventListener('pointerdown', function (e) { start(e, i, pe); });
      return pe;
    }
    /* r7.3: Podlewanie — kwiatek z kropelkami (0–3); nowy stopień: skok i rozbłysk (300 ms), ten sam stopień: podbicie (250 ms). */
    var shownDrops = st.drops || 0;
    function paintCombo(d, bump) {
      var old = comboHost.firstChild, oldStage = old ? +old.getAttribute('data-stage') : 0;
      shownDrops = d;
      var cb = BG.comboBadge({ drops: d, S: S, elementId: ids.combo, can: canBtn });
      comboHost.replaceChildren(cb);
      if (bump && o.animate) { if (+cb.getAttribute('data-stage') !== oldStage) BG.fx.grow(cb, reduced); else BG.fx.pop(cb, reduced); }
    }
    /* r8 (Q425, korekta Tomasza 2026-11-28: czyści wybrane pola po jednym). Konewka w pigułce Podlewania (component.combo-badge with-can):
       stuknięcie włącza podlewanie (plansza czeka na pola), każde stuknięcie w zajęte pole zużywa jedną Konewkę i czyści to jedno pole z rozkwitem
       (R.CAN_CELLS = 1); ponowne stuknięcie Konewki albo brak Konewek kończy podlewanie. */
    var canBtn = null, aiming = false, shownCans = st.cans || 0, firstCanSeen = !!(st.cans);
    function paintCan(n, bump) {
      if (!canBtn) return;
      shownCans = n;
      var pours = st.pours || 0, total = n + (pours ? 1 : 0);
      canBtn.setCount(total, S);
      if (bump && o.animate) BG.fx.play(canBtn, 'fx-can-gain', 700);
      if (total > 0 && !firstCanSeen) { firstCanSeen = true; if (o.onFirstCan && bump) o.onFirstCan(); }
    }
    function setAim(on) {
      aiming = on && !!canBtn && !canBtn.disabled;
      if (canBtn) canBtn.setAttribute('aria-pressed', aiming ? 'true' : 'false');
      board.el.classList.toggle('is-watering', aiming);
      if (o.onHint) o.onHint(aiming ? S.can_hint : '');
      reportStuck();
    }
    /* r8.4 (Q469, Q477): brak ruchu z Konewkami — żaden klocek trójki się nie mieści, ale zostały Konewki (gra trwa, R-1.7).
       Gra zgłasza go o.onStuck(on, aiming) (komunikat component.no-moves-step with-cans i oznaczenie trójki) i wyróżnia przycisk Konewki
       (wariant attention), dopóki podlewanie jest wyłączone. Po podlaniu pola, przez które klocek znów się mieści, oznaczenie znika. */
    function stuckNow() { return !!o.cans && !st.over && R.isOver(st.board, st.tray) && ((st.cans || 0) + (st.pours || 0)) > 0; }
    function reportStuck() {
      if (!o.cans || st.over) return;
      var s = stuckNow();
      if (canBtn) canBtn.setAttention(s && !aiming);
      if (o.onStuck) o.onStuck(s, aiming);
    }
    function pour(i) {
      if (st.board[i] === null) { BG.fx.play(board.cells[i], 'fx-can-miss', 300); return; }
      if (!st.pours) { if (!shownCans && !st.cans) { setAim(false); return; } st.cans = Math.max(0, (st.cans || 0) - 1); st.pours = R.CAN_CELLS; }
      var res = R.waterCell(st, i), b = board.cellBox(i);
      var pours = st.pours - 1, cans = st.cans;
      st = res.state; st.pours = pours; st.cans = cans;
      st.over = R.isOver(st.board, st.tray) && !(cans > 0 || pours > 0);
      var reducedNow = reduced || !o.animate;
      /* Konewka (1,9 pola) nad polem przechyla się, z dzióbka kapią krople, na polu rozchodzi się kółko wody (BG.fx.pour, wspólne z samouczkiem). */
      if (!reducedNow) BG.fx.pour(board.fx, b);
      setTimeout(function () {
        board.render(st.board, {});
        BG.fx.bloom(board, [i], function () { return res.color; }, reducedNow, BG.MOTION.mono);
        if (board.gil && board.gil.at !== st.bullfinch) board.gil.move(st.bullfinch, reducedNow); /* r14: Konewka zebrała kwiat Gila */
      }, reducedNow ? 0 : 330);
      paintCan(cans, false);
      /* Podlewanie trwa, dopóki gracz go nie wyłączy (drugie stuknięcie Konewki) albo nie skończą się Konewki. */
      if (!pours && !cans) setAim(false);
      reportStuck();
      if (o.onMove) o.onMove(st, st.score, {});
      if (st.over && o.onOver) { busy = true; setTimeout(function () { o.onOver(st, tray); }, 900); }
    }
    if (o.cans) {
      st.cans = st.cans || 0; st.pours = st.pours || 0;
      canBtn = BG.canButton({ elementId: 'element.game.watering-can', S: S, count: st.cans, interactionId: 'interaction.game.watering-can', action: 'tap',
        expected: 'aria-pressed false → true: podlewanie włączone (obwódka planszy, podpowiedź); każde stuknięcie zajętego pola zużywa jedną Konewkę i czyści to pole z rozkwitem, bez punktów i kropelek; ponowne stuknięcie albo brak Konewek: aria-pressed false; bez Konewek przycisk nieaktywny. Gdy żaden klocek się nie mieści (game.no-fit-with-cans): przycisk wyróżniony (data-variant=attention), stuknięcie włącza podlewanie i chowa komunikat element.game.no-fit-cans; gdy po podlaniu klocek się mieści — komunikat i oznaczenie trójki znikają; gdy Konewki się skończą, a klocek dalej się nie mieści — krok końca gry (element.game.no-moves)' });
      canBtn.addEventListener('click', function () { if (busy || ruleHold || (o.blocked && o.blocked())) return; clearStatic(); setAim(!aiming); });
      /* Jeden element z Podlewaniem (Tomasz 2026-11-28): kwiatek, kropelki, strzałka i Konewka w jednej pigułce (paintCombo). */
      board.grid.addEventListener('pointerdown', function (e) {
        if (!aiming || busy) return;
        var ce = e.target.closest('.bg-cell'), i = board.cells.indexOf(ce);
        if (i < 0) return;
        e.preventDefault(); pour(i);
      });
      paintCan(shownCans, false);
    }
    var markTurn = 0;
    var staticGhost = null, staticView = false;
    /* Widok stanu z fixture: zwykła plansza, klatka czyszczenia (frame) albo statyczne przeciąganie (drag). */
    function paintAll() {
      var v = o.view || {};
      if (v.frame) board.render(v.frame.placedBoard, { clearing: v.frame.clearing, bonusLines: v.frame.lines });
      else board.render(st.board, {});
      tray.render(st.tray, makePiece);
      paintCombo(v.drops != null ? v.drops : (st.drops || 0), false);
      if (v.card) showStatic(v.card);
      if (v.drag) staticDrag(v.drag);
      staticView = !!(v.frame || v.drag);
    }
    /* Pierwsza interakcja w user_preview zastępuje statyczną klatkę stanem gry. */
    function clearStatic() {
      if (!staticView) return;
      staticView = false; staticGone = true;
      if (staticGhost) { staticGhost.remove(); staticGhost = null; dimCard(null); }
      if (fwNow && (o.view || {}).fullWatering) { fwNow.stop(); fwNow = null; }
      board.render(st.board, {});
      tray.render(st.tray, makePiece);
    }
    /* r7.3: punkty ruchu z dopiskami w pasku (r5–r7.2, reguła Q203 i zwarte Podlewanie is-tight na pasku) zastąpiła karta ruchu.
       Stała klatka święta (capture) liczy położenia z gotowego układu, więc powstaje w layout(). */
    function relayout() {
      if (cardNow && cardNow.el.isConnected && cardCfg.place) cardCfg.place(cardNow.el);
      if ((o.view || {}).fullWatering && !staticGone) fullWatering(true);
      if (staticGhostPos) staticGhostPos();
    }
    var staticGone = false, staticGhostPos = null;

    function local(e) {
      var r = surface.getBoundingClientRect(), k = r.width / surface.offsetWidth;
      return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k, k: k, r: r };
    }
    function gridOrigin(L) {
      var gr = board.grid.getBoundingClientRect();
      return { x: (gr.left - L.r.left) / L.k + g.gap, y: (gr.top - L.r.top) / L.k + g.gap };
    }
    function ghostFor(p) {
      return BG.piece({ piece: p, cell: g.cell, gap: g.gap, S: S, elementId: null, variant: 'dragging' });
    }
    function size(sh) { return { w: sh.w * g.cell + (sh.w - 1) * g.gap, h: sh.h * g.cell + (sh.h - 1) * g.gap }; }
    /* r11: na lodzie podgląd stoi w miejscu końcowym (lekki ślad w miejscu chwycenia). */
    function analyzeAt(sh, color, row, col) {
      var ld = o.levelN ? R.levelData(o.levelN) : null, dir = R.slideDir(ld);
      var gilTo = function (a) { if (a && st.bullfinch !== undefined) a.gilTo = R.previewGil(st, a, ld); return a; }; /* r14: piórko tam, dokąd poleci Gil — z tej samej reguły co ruch */
      if (!dir) return gilTo(R.analyze(st.board, sh, color, row, col));
      if (!R.canPlace(st.board, sh, row, col)) return null;
      var e = R.slideEnd(st.board, sh, row, col, dir), a = R.analyze(st.board, sh, color, e.r, e.c);
      if (e.r !== row || e.c !== col) a.ghost = sh.cells.map(function (q) { return (row + q[0]) * 8 + col + q[1]; });
      return gilTo(a);
    }
    function locate(tl, origin, sh, p) {
      var pitch = g.cell + g.gap;
      var col = Math.round((tl.x - origin.x) / pitch), row = Math.round((tl.y - origin.y) / pitch);
      var a = analyzeAt(sh, p.color, row, col);
      return a ? { row: row, col: col, a: a } : null;
    }
    /* Statyczne przeciąganie (stany capture): klocek narysowany nad polami docelowymi, bez wskaźnika (R-1.8: palec jest pod klockiem). */
    function staticDrag(d) {
      /* r7.3: d.carry — klocek niesiony poza planszą (bez podglądu), np. nad kartą ruchu (game.dragging-under-card). */
      var p = st.tray[d.slot], sh = R.shape(p.shape), a = d.carry ? null : analyzeAt(sh, p.color, d.row, d.col);
      tray.pieces[d.slot].setAttribute('data-variant', 'lifted');
      board.render(st.board, a ? { preview: a, previewColor: p.color } : {});
      var gh = ghostFor(p); surface.append(gh); staticGhost = gh;
      var pos = function () {
        var sr = surface.getBoundingClientRect(), k = sr.width / surface.offsetWidth, gr = board.grid.getBoundingClientRect();
        var pitch = g.cell + g.gap;
        /* Klocek podąża za palcem bez przyciągania; w klatce stoi 0,3 pola w lewo i w górę od pól docelowych, które pozostają widoczne. */
        gh.style.left = ((gr.left - sr.left) / k + g.gap + (d.col - 0.3) * pitch) + 'px';
        gh.style.top = ((gr.top - sr.top) / k + g.gap + (d.row - 0.3) * pitch) + 'px';
        dimCard(gh);
      };
      o.afterLayout = pos;
    }

    function start(e, i, pe) {
      if (busy || ruleHold || drag || e.button > 0 || (o.blocked && o.blocked())) return; /* r14: do końca fazy zasad nie można podnieść sadzonki (R-9.24) */
      e.preventDefault();
      clearStatic();
      if (aiming) setAim(false);
      pe = tray.pieces[i];
      var p = st.tray[i]; if (!p || !pe) return;
      var sh = R.shape(p.shape), L = local(e), sz = size(sh), touch = e.pointerType !== 'mouse';
      var off;
      if (touch) off = { x: sz.w / 2, y: sz.h + g.lift };
      else {
        var pr = pe.getBoundingClientRect(), tpitch = g.pc + g.pg, bpitch = g.cell + g.gap;
        off = { x: ((e.clientX - pr.left) / L.k) / tpitch * bpitch, y: ((e.clientY - pr.top) / L.k) / tpitch * bpitch };
      }
      var gh = ghostFor(p); surface.append(gh);
      try { pe.setPointerCapture(e.pointerId); } catch (_) {}
      pe.setAttribute('data-variant', 'lifted');
      drag = { i: i, p: p, sh: sh, pe: pe, gh: gh, off: off, id: e.pointerId, origin: gridOrigin(L), hit: null };
      move(e);
      pe.addEventListener('pointermove', move);
      pe.addEventListener('pointerup', up);
      pe.addEventListener('pointercancel', cancel);
      pe.addEventListener('lostpointercapture', cancel);
    }
    function move(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var L = local(e), tl = { x: L.x - drag.off.x, y: L.y - drag.off.y };
      drag.gh.style.left = tl.x + 'px'; drag.gh.style.top = tl.y + 'px';
      dimCard(drag.gh);
      drag.hit = locate(tl, drag.origin, drag.sh, drag.p);
      board.render(st.board, drag.hit ? { preview: drag.hit.a, previewColor: drag.p.color } : {});
    }
    function end() {
      var d = drag; drag = null;
      d.pe.removeEventListener('pointermove', move);
      d.pe.removeEventListener('pointerup', up);
      d.pe.removeEventListener('pointercancel', cancel);
      d.pe.removeEventListener('lostpointercapture', cancel);
      d.gh.remove();
      dimCard(null);
      return d;
    }
    function cancel(e) {
      if (!drag || (e && e.pointerId !== drag.id)) return;
      var d = end();
      d.pe.setAttribute('data-variant', 'tray');
      board.render(st.board, {});
      reportStuck();
    }
    function up(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var d = end();
      if (!d.hit) { d.pe.setAttribute('data-variant', 'tray'); board.render(st.board, {}); reportStuck(); return; } /* R-1.5 */
      var res = R.play(st, d.i, d.hit.row, d.hit.col, next, { cans: !!o.cans, refill: !!o.refill, levelN: o.levelN });
      if (o.cans) { res.state.pours = st.pours || 0; if (res.state.pours) res.state.over = false; }
      commit(res);
    }
    /* r5: stan po ruchu jest od razu końcowy (plansza po czyszczeniu, nowa trójka, wynik), a animacje grają na warstwie efektów (Q136). */
    function commit(res, x) {
      x = x || {};
      var mv = res.move, before = st.score, was = st;
      st = res.state;
      /* r14: znaki zasad startują z miejsc sprzed ruchu, a po animacji zgadzają się ze stanem próby. */
      if (board.sun) board.sun.reset(o.animate ? was.sunray : st.sunray);
      if (board.gil) board.gil.reset(o.animate ? was.bullfinch : st.bullfinch);
      var mark = ++markTurn, lightMove = function () { if (mark === markTurn && board.sun && mv.light) board.sun.move(st.sunray, reduced); };
      /* r10: zasada poziomu (Wir, Opadanie) — plansza najpierw w stanie po zbiciu linii gracza, zasada po animacji linii i postoju. */
      var ruleNow = mv.rule && ((mv.rule.steps && mv.rule.steps.length) || (mv.rule.swirl && mv.rule.swirl.length) || (mv.rule.chain && mv.rule.chain.length)) ? mv.rule : null;
      var preRule = null;
      if (ruleNow) {
        if (ruleNow.steps && ruleNow.steps.length) preRule = ruleNow.steps[0].before;
        else if (ruleNow.chain.length) preRule = ruleNow.chain[0].boardBefore;
        else { preRule = st.board.slice(); ruleNow.swirl.forEach(function (c) { preRule[c.i] = c.from; }); }
      }
      /* r10.2 (Q-N4-67): przy czyszczonej linii plansza najpierw w stanie po położeniu (sadzonki linii podrastają 400 ms), potem stan po zbiciu i sekwencja linii. */
      var slideMs = o.animate && !reduced && mv.slide ? BG.fx.slideMs(mv.slide) : 0;
      var growLag = o.animate && !reduced && mv.clearedCells.length && mv.placedBoard ? BG.MOTION.growLine + slideMs : 0; /* r11: na lodzie wzrost zaczyna się po ślizgu */
      var afterBoard = preRule && o.animate ? preRule : st.board;
      var turnStep = ruleNow && o.animate && (ruleNow.steps || []).filter(function (s) { return s.kind === 'globe' || s.kind === 'cat'; })[0]; /* r14; r36: ziemia sprzed psoty */
      if (turnStep) board.groundHold = turnStep.groundBefore;
      board.render(growLag ? mv.placedBoard : afterBoard, {});
      if (ruleNow && o.animate) {
        ruleHold = true;
        setTimeout(function () { if (!ruleNow.steps) BG.fx.ruleCue(ruleNow.swirl && ruleNow.swirl.length ? 'swirl' : 'fall'); /* r14.3 */ BG.fx.rule(board, ruleNow, reduced, function () { board.render(st.board, {}); ruleHold = false; reportStuck(); lightMove(); }, st.board); },
          growLag + (reduced ? BG.MOTION.fade : (o.onLevelCheck ? BG.MOTION.lineLevel : BG.MOTION.bloom)) + BG.MOTION.ruleHold);
      }
      if (o.animate) {
        var plantMs = reduced ? BG.MOTION.fade : slideMs + BG.MOTION.sunWait;
        if (mv.light && !ruleNow) setTimeout(lightMove, mv.clearedCells.length ? growLag + (reduced ? BG.MOTION.fade : o.onLevelCheck ? BG.MOTION.lineLevel : BG.MOTION.bloom) : plantMs);
        if (board.gil && !reduced && was.bullfinch != null && mv.clearedCells.indexOf(was.bullfinch) >= 0) setTimeout(function () { if (mark === markTurn) board.gil.up(); }, growLag);
        if (board.gil && mv.gil) setTimeout(function () { if (mark === markTurn) board.gil.move(mv.gil.to, reduced); }, mv.clearedCells.length ? growLag + BG.MOTION.bloom : plantMs);
      }
      tray.render(st.tray, makePiece);
      var anim = !!o.animate;
      var emptyPts = mv.points.empty || 0;
      var clearedSet = {}; mv.clearedCells.forEach(function (i) { clearedSet[i] = true; });
      var growNow = function () { BG.fx.plantGrow(board, mv.cells, function (i) { return (mv.placedBoard || st.board)[i]; }, clearedSet); };
      if (anim && !reduced) { if (slideMs) { BG.fx.slide(board, mv.cells, mv.slide, function (i) { return mv.placedBoard[i]; }, reduced, mv.greened); setTimeout(growNow, slideMs); } else growNow(); }
      /* Sekwencja linii startuje po wzroście (growLag); do tej chwili plansza pokazuje stan po położeniu. */
      var lineFx = function (fn) { if (!growLag) { fn(); return; } setTimeout(function () { board.render(afterBoard, {}); BG.fx.plantGrowEnd(board, mv.clearedCells); fn(); }, growLag); };
      if (anim && emptyPts) {
        /* r7 / korekta Q366, r7.4: Pusta grządka (premia z reguły R-2.10 w R.play) — komunikat to karta 4; nowa trójka po 1900 ms albo po stuknięciu (od 600 ms). */
        var hid = tray.pieces.filter(Boolean); hid.forEach(function (pe) { pe.style.visibility = 'hidden'; });
        emptyHold = true;
        BG.fx.settle(mv.cells.map(function (i) { return board.cells[i]; }).filter(Boolean), reduced);
        lineFx(function () {
        /* r9.9.10 (BLG-116, Q4): Pusta grządka w próbie poziomu — sekwencja ożywiania jak każda linia próby, pauza trójki bez zmian (R-2.10). */
        if (o.onLevelCheck) BG.fx.lineLevel(board, mv, R.isColor, reduced);
        BG.fx.emptyGarden(board, mv.clearedCells, function (i) { return mv.placedBoard[i]; }, reduced,
          { noBloom: !!o.onLevelCheck, screen: surface, after: function () { emptyHold = false; hid.forEach(function (pe) { pe.style.visibility = ''; }); if (mv.dealt) BG.fx.deal(tray.pieces, reduced); },
            skip: function () { if (cardNow && cardNow.el.getAttribute('data-art') === '4' && cardNow.skip) cardNow.skip(); } });
        });
      } else if (anim) {
        var cleared = {}; mv.clearedCells.forEach(function (i) { cleared[i] = true; });
        BG.fx.settle(mv.cells.filter(function (i) { return !cleared[i]; }).map(function (i) { return board.cells[i]; }), reduced);       /* (1) */
        var monoLines = mv.lines.filter(function (l) { return l.mono; });
        var flowerCells = mv.clearedCells.filter(function (i) { return R.isColor(mv.placedBoard[i]); });
        lineFx(function () {
        if (o.onLevelCheck) BG.fx.lineLevel(board, mv, R.isColor, reduced); /* r9.4: poziom z celem — ożywianie ziemi (Q-N4-24) */
        else {
        if (flowerCells.length) BG.fx.bloom(board, flowerCells, function (i) { return mv.placedBoard[i]; }, reduced, monoLines.length ? BG.MOTION.mono : BG.MOTION.bloom); /* (2) */
        /* r9: cegła i pęknięty Kamień kruszą się w okruchy, cały Kamień pęka, ziemia pod linią zielenieje (500 ms, po rozkwicie). */
        if (mv.crumbled && mv.crumbled.length) BG.fx.crumble(board, mv.crumbled, function (i) { return mv.placedBoard[i]; }, reduced);
        if (mv.cracked && mv.cracked.length) mv.cracked.forEach(function (i) { BG.fx.play(board.cells[i], reduced ? 'fx-fade' : 'fx-crack', 420); });
        if (mv.greened && mv.greened.length) BG.fx.green(board, mv.greened, reduced);
        }
        monoLines.forEach(function (l) { BG.fx.sweep(board, l, S, reduced); });                                                   /* (3) */
        });
        if (mv.dealt) BG.fx.deal(tray.pieces, reduced);                                                                          /* (7) */
        if (mv.dealtSlot != null) BG.fx.play(tray.pieces[mv.dealtSlot], 'fx-refill', 420);
      }
      /* r7.3 (Q356, Q360): kroki tego ruchu na koniec kolejki komunikatów (najwyżej 2: karta ruchu → kropelki albo Pełne podlanie). */
      var steps = BG.stepsFor(mv, { cansAfter: st.cans, empty: emptyPts });
      if (o.cans) steps.forEach(function (s) { if (s.step === 'full') s.cansAfter = st.cans; });
      /* r7.3 (Q366, Q367): Pusta grządka to karta 4 jak każda inna — kolejka startuje od razu. */
      if (anim) enqueue(steps);
      else {
        paintCombo(st.drops || 0, false); paintCan(st.cans || 0, false);
      }
      if (o.onMove) o.onMove(st, before, x, mv);
      /* r9: poziom z celem — gra poziomu rozstrzyga wygraną albo pusty worek sama (o.onLevelCheck), zanim zgłosi koniec z braku miejsca. */
      if (o.onLevelCheck && o.onLevelCheck(st, mv)) { busy = true; return; }
      /* Koniec gry (Q128): krok końca zaczyna się po animacji ruchu. */
      var wait = !anim ? 0 : growLag + (reduced ? BG.MOTION.fade : !mv.clearedCells.length ? BG.MOTION.settle : o.onLevelCheck ? BG.MOTION.lineLevel : mv.lines.some(function (l) { return l.mono; }) ? BG.MOTION.mono : BG.MOTION.bloom);
      if (st.over && o.onOver) {
        busy = true;
        setTimeout(function () { o.onOver(st, tray); }, wait);
      } else if (stuckNow()) setTimeout(reportStuck, wait); /* r8.4: komunikat brak ruchu z Konewkami — po animacji ruchu, jak krok końca */
      else reportStuck();
    }
    paintAll();
    reportStuck();
    /* r7: „Odtwórz” w user_preview — stan zaczyna się sprzed ruchu i prototyp sam wykonuje ruch ze scenariusza, więc widać jego animacje.
       r7.4: premię Pustej grządki liczy R.play z reguły (R-2.10), bez danych stanu. */
    function playMove(m, x) {
      x = x || {};
      clearStatic();
      var res = R.play(st, m.slot, m.row, m.col, next, { cans: !!o.cans, refill: !!o.refill, levelN: o.levelN });
      if (o.cans) { res.state.pours = st.pours || 0; if (res.state.pours) res.state.over = false; }
      commit(res, x);
    }
    staticGhostPos = function () { if (o.afterLayout) o.afterLayout(); };
    function addCan() { if (!o.cans) return; st.cans = Math.min(R.CANS_MAX, (st.cans || 0) + 1); st.over = false; busy = false; paintCan(st.cans, true); reportStuck(); }
    /* busy: kolejka kart ruchu jeszcze trwa (karta na ekranie albo następne w kolejce) — samouczek i pokaz czekają na jej koniec. */
    /* r8.6, Q565: locked — od położenia klocka, po którym przychodzi karta (kolejka startuje w commit() od razu, więc
       także animacja tego ruchu), do końca kolejki kart; karta stałej klatki stanu; pauza Pustej grządki; od ruchu kończącego grę (busy).
       Położenie klocka bez karty nie ustawia blokady. */
    function locked() { return busy || running || queue.length > 0 || emptyHold || ruleHold || !!(cardNow && cardNow.el.parentNode); }
    return { get state() { return st; }, get busy() { return running || queue.length > 0; }, get locked() { return locked(); }, get ruling() { return ruleHold; }, playMove: playMove, layout: relayout, addCan: addCan, comboEl: function () { return comboHost; }, canEl: function () { return canBtn; }, aim: function (on) { setAim(on); } };
  };

  /* Pasek narzędzi podglądu (standard paczki) — narzędzie prototypu poza element.product-work-surface; tylko user_preview i katalog. */
  var NOTES_KEY = 'bloomgrid.prototype.notes';
  function readNotes() { try { return JSON.parse(localStorage.getItem(NOTES_KEY) || '{}') || {}; } catch (_) { return {}; } }
  function writeNotes(n) { try { localStorage.setItem(NOTES_KEY, JSON.stringify(n)); } catch (_) {} }
  BG.previewToolbar = function (o) {
    var states = o.states || null, noteKey = o.noteStateId + '|' + o.targetId;
    var bar = h('div', { 'class': 'pt-bar', 'data-prototype-tool': 'preview-toolbar', role: 'region', 'aria-label': 'Pasek narzędzi podglądu' });
    var row1 = h('div', { 'class': 'pt-row' });
    row1.append(h('a', { 'class': 'pt-link', href: o.catalogHref, 'aria-current': o.catalogCurrent ? 'page' : null }, 'Katalog komponentów'));
    /* r8: sceny podróży (16 ogrodów × 6 przejść, zmiany krain) z osią czasu — podroz.html i ogrod.html. */
    row1.append(h('a', { 'class': 'pt-link', href: 'podroz.html' }, 'Podróż (sceny)'));
    if (o.backHref) row1.append(h('a', { 'class': 'pt-link', href: o.backHref }, 'Prototyp'));
    /* r7: „Odtwórz” — stany z animacją (pochwała, Podlewanie, Kolorowa rabata, święto, awans) zaczynają od nowa i odtwarzają ruch. */
    if (o.replay) row1.append(h('button', { type: 'button', 'class': 'pt-btn', 'data-prototype-tool': 'replay', onclick: function () { location.reload(); } }, '▶ Odtwórz animację'));
    if (states) {
      var idx = states.map(function (s) { return s.state_id; }).indexOf(o.stateId);
      var groups = {}, order = [];
      states.forEach(function (s) { var k = s.screen_id || ''; if (!groups[k]) { groups[k] = []; order.push(k); } groups[k].push(s); });
      var sel = h('select', { id: 'pt-state', 'class': 'pt-select', onchange: function (e) { o.onState(e.target.value); } },
        order.map(function (k) { return h('optgroup', { label: k }, groups[k].map(function (s) { return h('option', { value: s.state_id, selected: s.state_id === o.stateId }, s.state_id); })); }));
      var go = function (d) { var n = states.length; o.onState(states[(idx + d + n) % n].state_id); };
      row1.append(h('span', { 'class': 'pt-group' },
        h('label', { 'for': 'pt-state', 'class': 'pt-label' }, 'Ekran / stan'), sel,
        h('button', { type: 'button', 'class': 'pt-btn pt-arrow', 'aria-label': 'Poprzedni stan', onclick: function () { go(-1); } }, '‹'),
        h('button', { type: 'button', 'class': 'pt-btn pt-arrow', 'aria-label': 'Następny stan', onclick: function () { go(1); } }, '›'),
        h('span', { 'class': 'pt-count', 'aria-label': 'Stan ' + (idx + 1) + ' z ' + states.length }, (idx + 1) + ' / ' + states.length)));
    }
    var row2 = h('div', { 'class': 'pt-row', role: 'group', 'aria-label': 'Profil podglądu' },
      o.targets.map(function (t) {
        var on = t.target_id === o.targetId;
        return h('button', { type: 'button', 'class': 'pt-btn pt-profile', 'aria-pressed': on ? 'true' : 'false', onclick: function () { if (!on) o.onTarget(t.target_id); } }, t.target_id + ' ' + t.width + '×' + t.height);
      }));
    var ta = h('textarea', { id: 'pt-notes', 'class': 'pt-notes', rows: '1', placeholder: o.noteStateId + ' · ' + o.targetId });
    ta.value = readNotes()[noteKey] || '';
    ta.addEventListener('input', function () { var n = readNotes(); if (ta.value) n[noteKey] = ta.value; else delete n[noteKey]; writeNotes(n); });
    var copyBtn = h('button', { type: 'button', 'class': 'pt-btn', onclick: function () {
      var n = readNotes(), keys = Object.keys(n).sort();
      var text = keys.length ? keys.map(function (k) { var p = k.split('|'); return 'state_id: ' + p[0] + '\ntarget_id: ' + p[1] + '\n' + n[k]; }).join('\n\n') : '(brak uwag)';
      var done = function (ok) { copyBtn.textContent = ok ? 'Skopiowano' : 'Nie skopiowano'; setTimeout(function () { copyBtn.textContent = 'Kopiuj'; }, 1500); };
      var fallback = function () { var t = h('textarea', { style: { position: 'fixed', opacity: '0' } }); t.value = text; document.body.append(t); t.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (_) {} t.remove(); done(ok); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, fallback); else fallback();
    } }, 'Kopiuj');
    var row3 = h('div', { 'class': 'pt-row pt-row-notes' },
      h('label', { 'for': 'pt-notes', 'class': 'pt-label' }, 'Uwagi do tego stanu'), ta,
      h('span', { 'class': 'pt-group' },
        h('button', { type: 'button', 'class': 'pt-btn', onclick: function () { ta.value = ''; var n = readNotes(); delete n[noteKey]; writeNotes(n); ta.focus(); } }, 'Wyczyść'),
        copyBtn));
    bar.append(row1, row2, row3);
    return bar;
  };

  window.BG = BG;
})();
