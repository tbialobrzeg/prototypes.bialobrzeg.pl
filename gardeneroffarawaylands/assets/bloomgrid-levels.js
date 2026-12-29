/* Bloomgrid r9 — poziomy z celem, etap 1 (poziomy 1–10; Reprezentant produktu 2026-12-11, Q-N4-1…Q-N4-10).
   Komponenty: component.level-goal (licznik celu i worek nasion), component.level-goal-card, component.level-result (wygrana, porażka),
   component.level-map (mapa poziomów z miejscami-przyciskami), efekt Rozkwitu nasion i warstwa kształtu planszy. Reguły: BGRules (bloomgrid-rules.js). */
(function () {
  'use strict';
  var BG = window.BG, R = window.BGRules, h = BG.h;

  /* Odmiana polska: 1 — one, 2–4 (bez 12–14) — few, reszta — many; angielska: 1 — one, reszta — many. */
  BG.plural = function (S, n, base) {
    var one = S[base + '_1'], few = S[base + '_few'], many = S[base + '_many'];
    if (n === 1) return one;
    if (few && n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)) return few;
    return many;
  };
  function cls(n) { return n === 1 ? 'one' : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)) ? 'few' : 'many'; }

  /* ===== Ikony (SVG ręczne, w stylu kafli: gradient, połysk, ciemny obrys) ===== */
  /* r9.8: kopczyk ikony ożywiania w barwie ziemi T-5 B (sucha szarobrązowa ze spękaniami). */
  var SPROUT = '<svg viewBox="0 0 48 48" aria-hidden="true"><defs><radialGradient id="gs-s" cx="45%" cy="35%" r="70%"><stop offset="0" stop-color="#8A7560"/><stop offset="1" stop-color="#5E4C3C"/></radialGradient>' +
    '<linearGradient id="gs-l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#B6E36E"/><stop offset="1" stop-color="#4E9A2A"/></linearGradient></defs>' +
    '<ellipse cx="24" cy="36" rx="20" ry="9" fill="url(#gs-s)" stroke="#2A1C10" stroke-width="2"/><path d="M10 37l5-2 3 3M30 33l4 3 5-1M20 41l4-2" stroke="#3A2C20" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>' +
    '<path d="M24 35c0-7 .4-12 1-17" stroke="#3E7A20" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<path d="M25 21c-8 1-13-3-15-9 7-1 13 2 15 9z" fill="url(#gs-l)" stroke="#264F12" stroke-width="1.6"/><path d="M25.4 18c3.5-7 9.5-9.5 15.5-8-1.8 7-8 9.5-15.5 8z" fill="url(#gs-l)" stroke="#264F12" stroke-width="1.6"/>' +
    '<path d="M14 13c3 0 6 2 8 5" stroke="#E6F7C2" stroke-width="1.4" fill="none" opacity=".8"/></svg>';
  var EMPTY = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="9" width="34" height="34" rx="8" fill="#4A2412" stroke="#2A1206" stroke-width="2.4"/><rect x="11" y="13" width="26" height="26" rx="6" fill="#2F140B"/>' +
    '<path d="M24 2l2.2 5.4L32 9l-5.8 1.6L24 16l-2.2-5.4L16 9l5.8-1.6z" fill="#FFE070" stroke="#B5730E" stroke-width="1.2" stroke-linejoin="round"/><path d="M40 20l1.3 3 3.2.9-3.2.9L40 28l-1.3-3.2-3.2-.9 3.2-.9z" fill="#FFF3B0"/></svg>';
  var BAG = '<svg viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="gb-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2DDB2"/><stop offset="1" stop-color="#C79E62"/></linearGradient></defs>' +
    '<path d="M16 15c-7 6-10 13-9 20 1 7 8 10 17 10s16-3 17-10c1-7-2-14-9-20z" fill="url(#gb-b)" stroke="#5A3414" stroke-width="2.2" stroke-linejoin="round"/>' +
    '<path d="M15 15c3 2 15 2 18 0" stroke="#5A3414" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M18 14c-2-4-1-8 2-9 2 2 1 5 4 6 3-1 2-4 4-6 3 1 4 5 2 9" fill="#E9CC93" stroke="#5A3414" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M30 15l6-4" stroke="#B5552F" stroke-width="2.4" stroke-linecap="round"/>' +
    '<g fill="#D9A23A" stroke="#7A4A10" stroke-width="1"><ellipse cx="19" cy="31" rx="2.4" ry="3.4" transform="rotate(-25 19 31)"/><ellipse cx="27" cy="34" rx="2.4" ry="3.4" transform="rotate(20 27 34)"/><ellipse cx="23" cy="26" rx="2.2" ry="3.1"/></g>' +
    '<path d="M12 28c0-5 3-9 6-11" stroke="#fff" stroke-width="2" fill="none" opacity=".45" stroke-linecap="round"/></svg>';
  var LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="10" width="15" height="11" rx="2.5" fill="#6E655A" stroke="#3A332B" stroke-width="1.5"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10" fill="none" stroke="#3A332B" stroke-width="2.2"/><circle cx="12" cy="15" r="1.8" fill="#EDEAE3"/></svg>';
  var fid = 0;
  /* Złota stokrotka (r9.1 B4: złota i błyszcząca jak kafle). r9.9.16 (Tomasz 2026-12-16: worek to tylko ograniczenie poziomu, bez oceny):
     nie jest już kwiatem oceny — zostaje jako ozdoba ukończonego miejsca na mapie (z zielonym znakiem „ukończone”) i jako obrazek karty
     „Kolejne ogrody wkrótce”; szary wariant „niezdobyty” usunięty. */
  BG.goldFlowerSVG = function () {
    var k = 'rf' + (++fid), petals = '';
    for (var i = 0; i < 8; i++) petals += '<g transform="rotate(' + (i * 45) + ' 24 24)"><ellipse cx="24" cy="11" rx="5.8" ry="10.2" fill="url(#' + k + 'p)" stroke="#9A5A00" stroke-width="1.3"/><ellipse cx="22.6" cy="7.5" rx="1.6" ry="3.6" fill="#FFFDF0" opacity=".85"/></g>';
    return '<svg viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="' + k + 'p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3A8"/><stop offset=".5" stop-color="#FFC81E"/><stop offset="1" stop-color="#E38B00"/></linearGradient>' +
      '<radialGradient id="' + k + 'c" cx="38%" cy="32%" r="72%"><stop offset="0" stop-color="#FFB24A"/><stop offset=".7" stop-color="#D2640E"/><stop offset="1" stop-color="#8E3A05"/></radialGradient></defs>' + petals +
      '<circle cx="24" cy="24" r="8.2" fill="url(#' + k + 'c)" stroke="#6E2A04" stroke-width="1.4"/><circle cx="21.2" cy="21.2" r="2.6" fill="#FFF0C8" opacity=".9"/>' +
      '<path d="M40 5l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2z" fill="#FFFDE8"/></svg>';
  };
  /* r9.9.16: znak „ukończone” na ozdobie miejsca mapy — zielone kółko z białym ptaszkiem (prosty SVG, bez nowej grafiki). */
  var DONE_TICK = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.6" fill="#3E9B3A" stroke="#1F5A1C" stroke-width="1.6"/><path d="M5.8 10.4l2.9 2.8 5.5-6" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  BG.seedBagSVG = function () { return BAG; }; /* r10.1: worek nie jest już ikoną licznika (zostaje tylko jako historyczny rysunek) */
  /* r10.2 (Q-N4-58, Tomasz 2026-12-18 „nie powinno byc klockow tylko sadzonek, i to powinny byc kolorowe sadzonki, i licznik sadzonek”, „a sadzonki powinny
     wygladac bardziej jak sadzonki”): ikona licznika sadzonek (zastępuje klocek L z r10.1) — dwie sadzonki z liśćmi i kolorowym pąkiem (mak, chaber) w grudce
     ziemi albo kostkach rozsady; bez doniczki (doniczka z różą = Podlewanie), bez złota; inna niż ikona celu ziemi (kopczyk z kiełkiem bez kwiatu). Ręczny SVG. */
  /* r10.3: ikona licznika to skrzynka z sadzonkami (CSS .bg-seedling-ic, assets/img/seedling-tray-icon.webp). */
  BG.seedlingIcon = function () { return h('span', { 'class': 'bg-goal-ic bg-seedling-ic', 'aria-hidden': 'true' }); };
  /* r10.2 (Q-N4-59): odmiana przez Intl.PluralRules języka strony (pl: one | few | many, en: one | other → many). */
  BG.pluralCat = function (n) { var c = new Intl.PluralRules(document.documentElement.lang || 'pl').select(n); return c === 'one' || c === 'few' ? c : 'many'; };
  BG.seedlingWord = function (S, n) { return S['seedling_' + BG.pluralCat(n)]; };
  BG.lockSVG = function () { return LOCK; };

  /* Ikona celu: green — kiełek na ziemi; color — mały kafel koloru (paleta krainy z data-land); empty — puste pole z iskrą. */
  BG.goalIcon = function (it, size) {
    var box = h('span', { 'class': 'bg-goal-ic', 'aria-hidden': 'true', style: size ? { width: size + 'px', height: size + 'px' } : null });
    if (it.kind === 'green') box.innerHTML = SPROUT;
    else if (it.kind === 'empty') box.innerHTML = EMPTY;
    else box.append(h('span', { 'class': 'bg-cell', 'data-variant': 'filled', 'data-color': it.color, style: { '--cell': '100%', width: '100%', height: '100%', display: 'block', borderRadius: '20%' } }));
    return box;
  };

  /* Zdanie celu („Ożyw 16 pól ziemi”, „Zbierz bukiet: 8 maków i 8 chabrów”, „Pusta grządka…”). */
  BG.goalText = function (S, goal) {
    if (goal.kind === 'green') return BG.fmt(S.goal_green, { n: goal.n, w: BG.plural(S, goal.n, 'field') });
    if (goal.kind === 'empty') return S.goal_empty;
    if (goal.kind === 'both') return BG.fmt(S.goal_both, { n: goal.n, w: BG.plural(S, goal.n, 'field'), list: Object.keys(goal.colors).map(function (c) { return goal.colors[c] + '\u00a0' + S.colors_gen[c]; }).join(S.and) }); /* r11: cel złożony */
    return BG.fmt(S.goal_color, { list: Object.keys(goal.colors).map(function (c) { return goal.colors[c] + '\u00a0' + S.colors_gen[c]; }).join(S.and) }); /* r9.4: liczba nie odrywa się od nazwy kwiatu */
  };
  /* Brakująca część celu („Zostały 3 pola ziemi do ożywienia”, „Do bukietu brakuje 3 maków”, „Na grządce zostało 5 kafli”). */
  BG.missingText = function (S, pr) {
    var it0 = pr.items[0];
    if (it0.kind === 'green') return BG.fmt(S['missing_green_' + cls(it0.left)], { n: it0.left, w: BG.plural(S, it0.left, 'field') });
    if (it0.kind === 'empty') return BG.fmt(S['missing_empty_' + cls(it0.left)], { n: it0.left }); /* r9.9.8: R-9.11-a „Zostało 14 zajętych pól” */
    return BG.fmt(S.missing_color, { list: pr.items.filter(function (i) { return i.left > 0; }).map(function (i) { return i.left + '\u00a0' + (i.left === 1 ? S.colors_gen_one : S.colors_gen)[i.color]; }).join(S.and) }); /* r9.9.8: „brakuje 1 maku” */
  };
  BG.seedlingsText = function (S, n) { return BG.fmt(S.card_bag, { n: n, w: BG.seedlingWord(S, n) }); }; /* r10.2: „Masz 24 sadzonki” */

  /* ===== component.level-goal — licznik celu i worek nasion (Q-N4-2) =====
     o: { S, loc, progress (R.goalProgress), seeds (null = poziom bez worka), elementId } → { el, bag, set(progress, seeds, bump), done(), bagTick(t) }
     r9.9.16 (Tomasz 2026-12-16 „nie róbmy logiki do tych nasion, to po prostu ograniczenie poziomu, przeszkoda”; Reprezentant: licznik przy
     trójce): worek (element.game.seed-bag) nie leży już obok celu w nagłówku próby — api.bag wstawia ekran gry nad prawym slotem trójki
     (index.html). Nazwa dostępna mówi, czym są nasiona: „Worek nasion: N klocków do położenia”. Każde położenie klocka: liczba podskakuje
     i obok worka (po lewej) pojawia się „−1”, odpływa w lewo i znika (650 ms). */
  BG.levelGoal = function (o) {
    var S = o.S, p = o.elementId;
    var box = h('div', { 'class': 'bg-goal-box', 'data-element-id': p + '.counter', role: 'status', 'aria-live': 'polite' });
    var bag = h('div', { 'class': 'bg-bag', 'data-element-id': 'element.game.seed-bag' });
    var bagN = h('span', { 'class': 'bg-bag-n' });
    var bagIc = BG.seedlingIcon();
    /* r10.3 (Tomasz 2026-12-18 „3. skrzynka + słowo „sadzonek””): za liczbą słowo w poprawnej odmianie (nazwa dostępna osobno, w aria-label). */
    var bagW = h('span', { 'class': 'bg-bag-w', 'aria-hidden': 'true' });
    bag.append(bagIc, bagN, bagW);
    var el = h('div', { 'class': 'bg-goal', 'data-component-id': 'component.level-goal', 'data-element-id': p }, box);
    var nums = [];
    function build(pr) {
      box.replaceChildren(); nums = [];
      pr.items.forEach(function (it, k) {
        if (k) box.append(h('span', { 'class': 'bg-goal-sep', 'aria-hidden': 'true' }));
        var n = h('span', { 'class': 'bg-goal-n' });
        var item = h('span', { 'class': 'bg-goal-item', 'data-element-id': p + '.item-' + (it.kind === 'color' ? it.color : it.kind) }, BG.goalIcon(it), n);
        nums.push({ n: n, item: item }); box.append(item);
      });
    }
    var api = { el: el, bag: bag, last: null, seeds: null };
    /* „−1” nad workiem: t = null — animacja na żywo (BG.MOTION.bagMinus ms); t ∈ [0, 1] — stała klatka (capture, stan game.level-bag-tick). */
    api.bagTick = function (t) {
      var old = bag.querySelector('.bg-bag-minus'); if (old) old.remove();
      var m = h('span', { 'class': 'bg-bag-minus', 'aria-hidden': 'true' }, '\u22121');
      bag.append(m);
      if (t == null) { m.style.animationDuration = BG.MOTION.bagMinus + 'ms'; m.addEventListener('animationend', function () { m.remove(); }); }
      else { m.style.animation = 'none'; m.style.opacity = '1'; m.style.transform = 'translate(' + Math.round(8 - 22 * t) + 'px,-50%)'; }
    };
    api.set = function (pr, seeds, bump) {
      if (!api.last || api.last.items.length !== pr.items.length) build(pr);
      pr.items.forEach(function (it, k) {
        var was = api.last && api.last.items[k] ? api.last.items[k].left : null;
        nums[k].n.textContent = String(it.left);
        nums[k].item.setAttribute('data-done', it.left === 0 ? 'true' : 'false');
        if (bump && was !== null && was !== it.left) BG.fx.play(nums[k].item, 'fx-goal-tick', 350);
      });
      /* r9.4 (Q-N4-25): nazwa dostępna licznika mówi językiem ożywiania i bukietu. */
      var it0 = pr.items[0];
      box.setAttribute('aria-label', it0.kind === 'green' ? BG.fmt(S.goal_sr_green, { n: it0.left, w: BG.plural(S, it0.left, 'field') })
        : it0.kind === 'color' ? BG.fmt(S.goal_sr_color, { list: pr.items.filter(function (i) { return i.left > 0; }).map(function (i) { return BG.fmt(S.goal_sr_color_item, { n: i.left, c: S.colors_gen[i.color] }); }).join(S.and) })
        : S.goal_sr + ': ' + BG.missingText(S, pr));
      if (seeds === null || seeds === undefined) bag.hidden = true;
      else {
        bag.hidden = false; bagN.textContent = String(seeds); bagW.textContent = BG.seedlingWord(S, seeds);
        bag.setAttribute('data-variant', seeds <= 5 ? 'low' : 'normal');
        bag.setAttribute('aria-label', BG.fmt(S['bag_sr_' + BG.pluralCat(seeds)], { n: seeds, w: BG.seedlingWord(S, seeds) })); /* r10.2: „Zostało N sadzonek do posadzenia” */
        if (bump && api.seeds !== null && seeds < api.seeds) { BG.fx.play(bagN, 'fx-goal-tick', 350); api.bagTick(null); }
      }
      api.seeds = seeds === undefined ? null : seeds;
      api.last = pr;
    };
    /* Cel spełniony: licznik zmienia się w „Gotowe!” (Q-N4-4). */
    api.done = function () {
      box.replaceChildren(h('span', { 'class': 'bg-goal-item', 'data-done': 'true' }, BG.goalIcon(api.last.items[0]), h('span', { 'class': 'bg-goal-done', 'data-element-id': p + '.done' }, S.goal_done)));
      el.setAttribute('data-state', 'done');
    };
    api.set(o.progress, o.seeds, false);
    return api;
  };

  /* ===== component.level-goal-card — karta celu na starcie poziomu (Q-N4-3) =====
     (r9.9.18: do przycisku „Start”, dawniej 2,5 s albo do stuknięcia); ikona celu przelatuje do licznika w nagłówku. o: { S, level, data, goal, seeds, still, onClose, flyTo }
     r9.7 (Q-N4-35, Tomasz: „ekran wyjaśniający coś nie może znikać […], musi być button dalej”): karta z drugim wierszem — historią (poziom 1)
     albo nowością (3, 6, 7, 9) — nie zamyka się sama ani stuknięciem w tło, tylko przyciskiem „Dalej” (element.game.level-goal-card.next,
     fokus po pokazaniu, Enter i spacja); bez wskazówki „Stuknij, aby zacząć”. Zamknięcie przyciskiem — ten sam przelot ikony do licznika.
     r9.9.18 (Tomasz 2026-12-17 „cel znika sam, powinien być button start, bo znika za szybko”, Reprezentant): każda karta (plain, story, novelty)
     czeka na jedyny przycisk „Start” (element.game.level-goal-card.start, dawniej .next „Dalej”); bez 2,5 s i bez zamykania stuknięciem w tło. */
  BG.NOVELTY_ART = { shape: '<svg viewBox="0 0 48 48"><rect width="48" height="48" fill="#2F140B"/><path d="M14 4h20v10h10v20H34v10H14V34H4V14h10z" fill="#6B5846" stroke="#E9C98E" stroke-width="2"/><path d="M14 20l4 3 1 5M30 26l4-2 2 4M22 36l3-2" stroke="#3A2C20" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".8"/></svg>',
    brick: '<img src="assets/levels/brick.svg?v=r93" alt="">', stone: '<img src="assets/levels/stone.svg" alt="">',
    /* r10 P3 (Reprezentant 2026-12-17): ikony z prawdziwych kafli gry (malowane webp) — Wir: pięć kafli w kolejności koła wokół strzałki zgodnej ze wskazówkami zegara na wodzie; Opadanie: kafel spada ze smugami nad rząd kafli. */
    swirl: '<div class="bg-nov-art bg-small-tiles is-swirl"><svg viewBox="0 0 52 52"><path d="M26 19a7 7 0 1 1-6.66 4.84" fill="none" stroke="#0E3248" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M26 19a7 7 0 1 1-6.66 4.84" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.4 21.6l3.1 2.9 2.6-3.7" fill="none" stroke="#0E3248" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.4 21.6l3.1 2.9 2.6-3.7" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="bg-cell" data-variant="filled" data-color="poppy" style="--cell:15px;left:18.5px;top:0.5px"></span><span class="bg-cell" data-variant="filled" data-color="sun" style="--cell:15px;left:35.6px;top:12.9px"></span><span class="bg-cell" data-variant="filled" data-color="leaf" style="--cell:15px;left:29.1px;top:33.1px"></span><span class="bg-cell" data-variant="filled" data-color="drop" style="--cell:15px;left:7.9px;top:33.1px"></span><span class="bg-cell" data-variant="filled" data-color="berry" style="--cell:15px;left:1.4px;top:12.9px"></span></div>',
    fall: '<div class="bg-nov-art bg-small-tiles is-fall"><svg viewBox="0 0 52 52"><path d="M19 3v6M26 1.5v7M33 3v6" stroke="#F4E3B8" stroke-opacity=".6" stroke-width="1.8" stroke-linecap="round"/><path d="M20.5 26.5l5.5 5 5.5-5" fill="none" stroke="#2C1A0E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M20.5 26.5l5.5 5 5.5-5" fill="none" stroke="#FFE9A8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="bg-cell" data-variant="filled" data-color="drop" style="--cell:20px;left:16px;top:5px"></span><span class="bg-cell" data-variant="filled" data-color="sun" style="--cell:15px;left:2px;top:35px"></span><span class="bg-cell" data-variant="filled" data-color="poppy" style="--cell:15px;left:18.5px;top:35px"></span><span class="bg-cell" data-variant="filled" data-color="leaf" style="--cell:15px;left:35px;top:35px"></span></div>',
    /* r11: obrazki sześciu nowych zasad z kwiatów krainy */
    spread: '<div class="bg-nov-art is-painted is-spread"><img src="assets/img/rule-icon-spread.webp" alt=""></div>',
    ring: '<div class="bg-nov-art is-painted is-ring"><img src="assets/img/rule-icon-ring.webp" alt=""></div>',
    harvest: '<div class="bg-nov-art is-painted is-harvest"><img src="assets/img/rule-icon-harvest.webp" alt=""></div>',
    hedgehog: '<div class="bg-nov-art is-painted is-hedgehog"><img src="assets/img/rule-icon-hedgehog.webp" alt=""></div>',
    rake: '<div class="bg-nov-art is-painted is-rake"><img src="assets/img/rule-icon-rake.webp" alt=""></div>',
    bees: '<div class="bg-nov-art is-painted is-bees"><img src="assets/img/rule-icon-bees.webp" alt=""></div>',
    slide: '<div class="bg-nov-art is-painted is-slide"><img src="assets/img/rule-icon-slide.webp" alt=""></div>',
    /* r14: Śnieżna kula, Gil, Promień */
    globe: '<div class="bg-nov-art is-painted is-globe"><img src="assets/img/rule-icon-globe.webp" alt=""></div>',
    bullfinch: '<div class="bg-nov-art is-painted is-bullfinch"><img src="assets/img/rule-icon-bullfinch.webp" alt=""></div>',
    cat: '<div class="bg-nov-art is-painted is-cat"><img src="assets/img/cat-swat.webp" alt=""></div>', /* r36 */
    sunray: '<div class="bg-nov-art is-painted is-sunray"><img src="assets/img/rule-icon-sunray.webp" alt=""></div>' };
  BG.levelGoalCard = function (o) {
    var S = o.S, d = o.data, goal = o.goal, p = 'element.game.level-goal-card';
    var items = goal.kind === 'color' || goal.kind === 'both' ? (goal.kind === 'both' ? [{ kind: 'green' }] : []).concat(Object.keys(goal.colors).map(function (c) { return { kind: 'color', color: c }; })) : [{ kind: goal.kind }];
    var ics = items.length > 1 ? h('div', { 'class': 'bg-goalcard-ics' }, items.map(function (it) { return h('div', { 'class': 'bg-goalcard-ic' }, BG.goalIcon(it, null)); }))
      : h('div', { 'class': 'bg-goalcard-ic', 'data-element-id': p + '.icon' }, BG.goalIcon(items[0], null));
    var nov = d.novelty || (goal.kind === 'color' && d.n === 6 ? 'color' : null);
    var ruleArt = function (k) { return h('div', { 'class': 'bg-goalcard-newimg', 'aria-hidden': 'true', html: BG.NOVELTY_ART[k] }); };
    /* r12: znak zasady na karcie otwiera jej pokaz (component.rule-demo); trójkąt mówi „obejrzyj”. */
    var watch = function (k, kid, cls) { return o.onRule && BG.RULE_DEMOS[k] ? h('button', { type: 'button', 'class': 'bg-rule-watch' + (cls ? ' ' + cls : ''), 'data-element-id': p + '.rule-' + k, 'aria-label': BG.demoLabel(S, k),
      'data-interaction-id': 'interaction.game.rule-demo.open', 'data-action': 'tap', 'data-expected-effect': 'otwiera pokaz zasady (element.game.rule-demo); po zamknięciu wraca ta sama karta', onclick: function () { o.onRule(k); } }, kid, h('i', { 'class': 'bg-rule-play', 'aria-hidden': 'true' })) : kid; };
    var newRow = null;
    if (nov) {
      var art = h('div', { 'class': 'bg-goalcard-newimg', 'aria-hidden': 'true' });
      if (nov === 'color') art.append(h('span', { 'class': 'bg-cell', 'data-variant': 'filled', 'data-color': Object.keys(goal.colors)[0], style: { '--cell': '52px' } }));
      else if (BG.NOVELTY_ART[nov]) art.innerHTML = BG.NOVELTY_ART[nov];
      if (nov !== 'color') art = watch(nov, art, 'is-art');
      newRow = h('div', { 'class': 'bg-goalcard-new', 'data-element-id': p + '.novelty' }, art, h('div', {}, h('b', {}, S.novelty_head + ': ' + S['novelty_' + nov + '_name']), h('span', {}, S['novelty_' + nov])));
    }
    /* r11: zasady krain 2–4 — „Dwie zasady” (dwa obrazki, dwa zdania), „Wraca …” (obrazek i zdanie), a na kolejnych poziomach sam znak i nazwa zasady. */
    var kinds = (d.rules || []).map(function (r) { return r.kind; });
    if (d.back) newRow = h('div', { 'class': 'bg-goalcard-new', 'data-element-id': p + '.novelty' }, watch(d.back, ruleArt(d.back), 'is-art'), h('div', {}, h('b', {}, BG.fmt(S.novelty_back, { r: S['novelty_' + d.back + '_name'] })), h('span', {}, S['novelty_' + d.back])));
    else if (nov === 'two') newRow = h('div', { 'class': 'bg-goalcard-new is-two', 'data-element-id': p + '.novelty' }, h('b', {}, S.novelty_two_head),
      kinds.map(function (k) { return h('div', { 'class': 'bg-goalcard-rule' }, watch(k, ruleArt(k), 'is-art'), h('span', {}, h('strong', {}, S['novelty_' + k + '_name'] + '. '), S['novelty_' + k])); }));
    else if (nov === 'goals') newRow = h('div', { 'class': 'bg-goalcard-new is-text', 'data-element-id': p + '.novelty' }, h('div', {}, h('b', {}, S.novelty_head + ': ' + S.novelty_goals_name), h('span', {}, S.novelty_goals)));
    var signs = kinds.filter(function (k) { return k !== d.back; }); /* „Wraca …”: znak drugiej zasady pod spodem (R-9.37, BLG-217) */
    if (signs.length && (!newRow || nov === 'goals' || d.back)) { var chips = h('div', { 'class': 'bg-goalcard-rules', 'data-element-id': p + '.rules' }, signs.map(function (k) { return watch(k, h('span', { 'class': 'bg-goalcard-chip' }, ruleArt(k), S['novelty_' + k + '_name'])); })); newRow = newRow ? h('div', {}, newRow, chips) : chips; }
    var story = S['card_story_' + d.n]; /* r10.6 (Reprezentant 2026-12-18): drugi wiersz historii także na poziomie 5 — sadzonki startowe ktoś posadził */
    var next = BG.button({ elementId: p + '.start', variant: 'primary', label: S.card_start, interactionId: 'interaction.game.level-goal-card.start', action: 'tap / Enter / spacja',
      expected: 'zamyka kartę celu; ikona celu przelatuje do licznika w nagłówku (element.game.level-goal); gra czeka na pierwszy ruch (karta nie zamyka się sama ani stuknięciem w tło, r9.9.18)', onClick: function () { close(); } });
    var card = h('div', { 'class': 'bg-card bg-goalcard', 'data-component-id': 'component.level-goal-card', 'data-element-id': p, 'data-variant': nov || d.back ? 'novelty' : story ? 'story' : 'plain', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': p + '.title' },
      h('div', { 'class': 'bg-goalcard-level', 'data-element-id': p + '.level' }, d.random ? S.home_random : BG.fmt(S.level_n, { n: d.n }) + ': ' + (d.place || '')),
      ics,
      h('h2', { id: p + '.title', 'data-element-id': p + '.goal' }, BG.goalText(S, goal)),
      story ? h('p', { 'class': 'bg-goalcard-story', 'data-element-id': p + '.story' }, story) : null, /* r9.4 (Q-N4-23): zdanie o ogrodzie na karcie poziomu 1 */
      h('div', { 'class': 'bg-goalcard-bag', 'data-element-id': p + '.bag' }, o.seeds ? [BG.seedlingIcon(), h('span', {}, BG.seedlingsText(S, o.seeds))] : S.card_no_bag),
      newRow,
      h('div', { 'class': 'bg-goalcard-actions' }, next));
    var scrim = h('div', { 'class': 'bg-goalcard-scrim is-next', 'data-element-id': p + '.backdrop' }, card);
    var closed = false;
    function close() {
      if (closed) return; closed = true;
      var reduced = BG.fx.reduced();
      if (!reduced && o.flyTo) {
        var src = card.querySelector('.bg-goalcard-ic'), dst = o.flyTo();
        if (src && dst) {
          var host = scrim.parentNode, hr = host.getBoundingClientRect(), k = hr.width / host.offsetWidth || 1, a = src.getBoundingClientRect(), b = dst.getBoundingClientRect();
          var fly = src.cloneNode(true); fly.className = 'bg-goal-fly';
          fly.style.left = (a.left - hr.left) / k + 'px'; fly.style.top = (a.top - hr.top) / k + 'px'; fly.style.width = a.width / k + 'px'; fly.style.height = a.height / k + 'px';
          host.append(fly);
          requestAnimationFrame(function () { fly.style.transform = 'translate(' + ((b.left - a.left) / k) + 'px,' + ((b.top - a.top) / k) + 'px) scale(' + (b.width / a.width) + ')'; fly.style.opacity = '.3'; });
          setTimeout(function () { fly.remove(); }, 600);
        }
      }
      card.classList.add(reduced ? 'fx-fadeout' : 'fx-goalcard-out');
      setTimeout(function () { scrim.remove(); if (o.onClose) o.onClose(); }, reduced ? 150 : 300);
    }
    if (!o.still) {
      card.classList.add(BG.fx.reduced() ? 'fx-fade' : 'fx-goalcard-in');
      requestAnimationFrame(function () { next.focus({ preventScroll: true }); }); /* r9.9.18: tylko „Start” zamyka kartę */
    }
    return { el: scrim, close: close };
  };

  /* ===== Rozkwit (Q-N4-4; r9.9.14, Reprezentant 2026-12-16 „Rozkwit po wygranej”) — po wygranej kwiat wyrasta na każdym polu kształtu
     planszy (także zajętym i na poziomie bez worka), falą rząd po rzędzie od dołu ku górze, łącznie najwyżej 3 s; liczba kwiatów nie zależy
     od nasion, a licznik worka się nie zmienia (nasiona, które zostały, liczy karta wygranej). Krok fali = min(280 ms, (3000 − 700) / (rzędy − 1)),
     wzrost kwiatu 700 ms; stuknięcie przyspiesza resztę ×3. Dźwięk seed-bloom (aplikacja) gra raz na krok fali, coraz wyżej — prototyp gry nie gra dźwięków.
     o: { board, host (powierzchnia), state, onRow(k, rows), onEnd(), still (stała klatka: k pierwszych rzędów fali) } */
  BG.fx.seedBloom = function (o) {
    var board = o.board, st = o.state, rows = [];
    for (var r = 7; r >= 0; r--) { var row = []; for (var c = 0; c < 8; c++) if (st.board[r * 8 + c] !== 'void') row.push(r * 8 + c); if (row.length) rows.push(row); }
    var colors = R.COLORS, n = rows.length, grow = 700, step = n > 1 ? Math.min(280, (3000 - grow) / (n - 1)) : 0, speed = 1, k = 0, ended = false;
    function flower(i, still) {
      var b = board.cellBox(i), col = colors[((i % 8) * 2 + Math.floor(i / 8)) % colors.length];
      var f = h('div', { 'class': still ? 'fx-seedflower is-still' : 'fx-seedflower', style: { left: b.x + 'px', top: b.y + 'px', width: b.s + 'px', height: b.s + 'px', animationDuration: still ? '0s' : null } },
        h('i', { 'class': 'bg-seedflower-img', 'data-color': col }));
      board.fx.append(f);
      return f; /* r9.9.7: bez „+80” — Rozkwit nie pokazuje liczby kwiatów ani punktów (R-9.9). */
    }
    if (o.still != null) { for (var s = 0; s < Math.min(o.still, n); s++) rows[s].forEach(function (i) { flower(i, true); }); return { skip: function () {}, rows: n }; }
    function wave() {
      if (ended) return;
      if (k >= n) { ended = true; setTimeout(function () { if (o.onEnd) o.onEnd(); }, grow / speed); return; }
      var kk = k++; rows[kk].forEach(function (i) { flower(i); });
      if (o.onRow) o.onRow(kk, n);
      setTimeout(wave, step / speed);
    }
    wave();
    return { skip: function () { speed = 3; }, rows: n };
  };

  /* ===== component.level-result — wygrana i porażka (Q-N4-4, Q-N4-5) ===== */
  /* Rząd złotych stokrotek — r9.9.16 już tylko obrazek karty „Kolejne ogrody wkrótce” (dawniej kwiaty oceny na karcie wygranej). */
  BG.goldFlowers = function (n, elementId) {
    return h('div', { 'class': 'bg-flowers', 'data-element-id': elementId, 'aria-hidden': 'true' }, Array.apply(null, Array(n)).map(function (_, k) {
      return h('span', { 'class': 'bg-flowers-f', html: BG.goldFlowerSVG(), style: { animationDelay: (k * 400) + 'ms' } }); }));
  };
  /* o: { S, loc, kind: 'win' | 'fail', level, goalKind, progress, reason: 'bag' | 'space', canNote, row, onNext, onAgain, onHome } */
  BG.levelResult = function (o) {
    var S = o.S, loc = o.loc, win = o.kind === 'win', p = win ? 'element.game.level-win' : 'element.game.level-fail', ip = p.replace('element.', 'interaction.');
    var body = [], actions, rnd = o.random;
    /* r16: „Losowy ogród” — ta sama karta; wygrana z licznikiem ożywionych ogrodów i „Następny ogród”, porażka z „Inny ogród”, bez Konewki za porażki. */
    if (win) {
      /* r9.5 (rezygnacja z punktów): tytuł „Poziom n ukończony!” zostaje (spójny z mapą i panelem „Prawie!”), podtytuł mówi, co gracz
         zrobił z ogrodem — „Ogród ożywiony!” (cel ziemi), „Bukiet zebrany!” (kolory), „Grządka uprzątnięta!” (Pusta grządka).
         r9.9.16 (Tomasz 2026-12-16: worek to tylko ograniczenie poziomu): bez kwiatów oceny, bez „Zostało w worku”, bez „+k kropelek”
         i bez zdania o nasionach na poziomie 2 — karta ma tytuł, podtytuł i „Dalej”. */
      /* r26: tytuł „Ogród n ożywiony!” mówi już o ogrodzie, więc podtytuł przy celu ziemi mówi o ziemi; losowy ogród bez zmian. */
      var sub = (!rnd && S[{ green: 'win_soil_level', both: 'win_both_level' }[o.goalKind || 'green']]) || S['win_sub_' + (o.goalKind || 'green')] || S.win_sub_green;
      body.push(rnd ? h('div', { 'class': 'bg-result-revived', 'data-element-id': 'element.game.win.revived' }, h('span', { 'class': 'bg-result-revived-ic', 'aria-hidden': 'true', html: BG.goldFlowerSVG() }), h('span', {}, BG.fmt(S.revived_n, { n: BG.num(rnd.revived, loc) })))
        : h('div', { 'class': 'bg-result-level is-sub', 'data-element-id': p + '.subtitle' }, sub));
      actions = [BG.button({ elementId: p + '.next', variant: 'primary', label: rnd ? S.next_garden : S.next, interactionId: ip + '.next', action: 'tap', expected: o.nextExpected || 'scena przejścia na mapie, potem karta celu następnego poziomu (po poziomie 10: mapa z „Kolejne ogrody wkrótce”)', onClick: o.onNext })]; 
      if (rnd) actions.push(BG.button({ elementId: p + '.home', variant: 'secondary', label: S.to_home, interactionId: ip + '.home', action: 'tap', expected: 'navigate screen.home (home.random-progress): licznik ożywionych ogrodów większy o 1', onClick: o.onHome }));
      /* r9.7 (Q-N4-37): karta wygranej ma tylko „Dalej” — bez „Jeszcze raz” (powtórek ukończonych poziomów nie ma, Q-N4-36). */
    } else {
      /* r23 (Tomasz 2026-12-27): przyczynę mówi raz szyld nad trójką; karta ma tytuł i to, czego zabrakło. */
      body.push(h('div', { 'class': 'bg-result-missing', 'data-element-id': p + '.missing', id: p + '.missing' }, BG.goalIcon(o.progress.items.filter(function (i) { return i.left > 0; })[0] || o.progress.items[0]), h('span', {}, BG.missingText(S, o.progress))),
        o.canNote ? h('div', { 'class': 'bg-result-can', 'data-element-id': p + '.can-note' }, h('span', { 'class': 'bg-can-ic', 'aria-hidden': 'true', html: BG.canIcon({ plus: '+1' }) }), h('span', {}, S.can_note)) : null);
      actions = [BG.button({ elementId: p + '.again', variant: 'primary', label: S.again, interactionId: ip + '.again', action: 'tap', expected: (rnd ? 'nowa próba tego samego ogrodu' : 'nowa próba tego samego poziomu') + ' od razu (ta sama plansza, nowe losowe klocki, karta celu)' + (o.canNote ? '; próba zaczyna się z +1 Konewką' : '') + '; bez żyć i czekania', onClick: o.onAgain }),
        /* r9.7 (Q-N4-36): „Ekran startowy” zamiast „Mapa” — mapa nie służy już do wybierania poziomów. */
        rnd ? BG.button({ elementId: 'element.game.fail.other-garden', variant: 'secondary', label: S.other_garden, interactionId: 'interaction.game.fail.other-garden', action: 'tap', expected: 'karta celu następnego ogrodu z listy gracza; ten ogród wraca dopiero po końcu listy', onClick: o.onOther }) : null,
        BG.button({ elementId: p + '.home', variant: 'secondary', label: S.to_home, interactionId: ip + '.home', action: 'tap', expected: rnd ? 'navigate screen.home (home.random-progress)' : 'navigate screen.home (home.levels-progress): „Graj · Poziom n” wraca do tego poziomu', onClick: o.onHome })].filter(Boolean);
    }
    var title = win ? (rnd ? sub : BG.fmt(S.win_title, { n: o.level })) : (o.progress.ratio >= 0.5 ? S.fail_almost : S.fail_title);
    return BG.panel({ componentId: 'component.level-result', elementId: p, variant: win ? 'win' : (o.progress.ratio >= 0.5 ? 'almost' : 'fail'), cls: 'bg-result bg-over', row: o.row, title: title, titleCls: 'bg-result-title', describedBy: win ? null : p + '.missing', body: body, actions: actions });
  };

  /* ===== Kształt planszy (Q-N4-8): listwa i ziemia pod istniejącymi polami (warstwa pod polami), gdy plansza ma pola „void” ===== */
  /* r9.1 (B1, Q-N4-8): rama planszy w kształcie idzie po obrysie kształtu — prostokątna rama z obrazu znika (CSS [data-shape]), a warstwa
     .bg-shape składa ramę z prostokątów wokół istniejących pól: obrys (ciemny brąz), listwa (pomarańczowe drewno, jeden gradient na całą
     planszę, bez szwów), wewnętrzna krawędź i ziemia skrzyni pod polami. Szerokość listwy = odstęp + --pad + --frame-out, jak rama prostokątna. */
  BG.shapeLayer = function (board, cells) {
    var g = board.geo, pitch = g.cell + g.gap, any = cells.some(function (v) { return v === 'void'; });
    var old = board.grid.querySelector('.bg-shape'); if (old) old.remove();
    if (!any) { board.el.removeAttribute('data-shape'); return; }
    board.el.setAttribute('data-shape', '');
    var fo = board.el.closest('.bg-wide') ? 10 : 8, pad = g.pad, gw = 8 * pitch + g.gap;
    var lay = h('div', { 'class': 'bg-shape', 'aria-hidden': 'true' }), layers = { o: [], b: [], u: [], i: [] };
    var ext = { o: g.gap + pad + fo + 1.5, b: g.gap + pad + fo - 1, u: g.gap + pad * 0.45, i: g.gap };
    var rad = { o: 12, b: 11, u: 7, i: 4 };
    cells.forEach(function (v, n) {
      if (v === 'void') return;
      var x = g.gap + (n % 8) * pitch, y = g.gap + Math.floor(n / 8) * pitch;
      Object.keys(layers).forEach(function (k) {
        var e = ext[k], l = x - e, t = y - e;
        layers[k].push(h(k === 'i' ? 'i' : 'b', { 'class': 'bg-shape-' + k, style: { left: l + 'px', top: t + 'px', width: (g.cell + 2 * e) + 'px', height: (g.cell + 2 * e) + 'px', borderRadius: rad[k] + 'px',
          backgroundSize: (gw + 2 * e) + 'px ' + (gw + 2 * e) + 'px', backgroundPosition: (-(l + e)) + 'px ' + (-(t + e)) + 'px' } }));
      });
    });
    ['o', 'b', 'u', 'i'].forEach(function (k) { layers[k].forEach(function (e) { lay.append(e); }); });
    board.grid.insertBefore(lay, board.grid.firstChild);
  };


  /* ===== component.level-map — mapa poziomów (Q-N4-9) =====
     Widok mapy jednego ogrodu (obraz mapy ogrodu z prototypu r8). r9.7 (Q-N4-36): podróż do oglądania, bez wybierania poziomów — ukończone
     miejsca z ozdobą kwiatów oceny, ogrodnik przy bieżącym, mgła nad dalszymi; ogrody 3–4 krainy przygaszone, we mgle, „Wkrótce” przy miejscu 11.
     r20: gardenerAt — poziom miejsca, przy którym stoi ogrodnik (0 = jeszcze go nie ma), gdy inny niż bieżący.
     o: { S, world, GM, gardenIndex, progress: { current }, gardenerAt, elementId } */
  BG.DONE_TICK = DONE_TICK;
  BG.levelMapView = function (o) {
    var S = o.S, land = o.world.lands[0], g = land.gardens[o.gardenIndex], gm = o.GM[g.id], W = 1376, H = 768;
    var soon = o.gardenIndex >= (o.progress.max || 10) / 5, base = o.gardenIndex * 5; /* r10: levels.max = 20 — ogrody 3 i 4 mają poziomy */
    var cam = h('div', { 'class': 'bg-lmap-cam', 'data-soon': soon ? 'true' : null, style: { width: W + 'px', height: H + 'px', backgroundImage: 'url(' + g.img + ')' } });
    var blur = h('div', { 'class': 'bg-lmap-blur', 'aria-hidden': 'true', style: { backgroundImage: 'url(' + g.img + ')' } });
    var track = h('div', { 'class': 'bg-lmap-track' }, cam);
    var view = h('div', { 'class': 'bg-lmap-view', 'data-element-id': o.elementId, 'data-component-id': 'component.level-map', 'data-garden': g.id }, blur, track);
    /* r9.7 (Q-N4-36): mapa bez wybierania poziomów — miejsca nie są przyciskami. Ukończone: r9.9.16 jedna ozdoba „ukończone” — złota
       stokrotka ze znakiem ukończenia (element.journey.done-n; dawniej 1–3 kwiaty oceny, element.journey.rating-n); bieżące: ogrodnik na postoju; dalsze i ogrody „Wkrótce”: mgła nad miejscem (component.place-fog, jak w r8). */
    var pins = [];
    gm.elements.slice(0, 5).forEach(function (e, k) {
      var n = base + k + 1, at = e.at, kind = soon ? 'soon' : n < o.progress.current ? 'done' : n === o.progress.current ? 'current' : 'future';
      if (o.progress.current > (o.progress.max || 10) && !soon) kind = 'done';
      if (kind === 'done') {
        var deco = h('span', { 'class': 'bg-lplace', 'data-variant': 'done', 'data-element-id': 'element.journey.done-' + n, role: 'img', 'aria-label': BG.fmt(S.pin_done_sr, { n: n }),
          style: { left: at[0] + 'px', top: at[1] + 'px' } }, h('span', { 'class': 'bg-lplace-f', html: BG.goldFlowerSVG() }), h('span', { 'class': 'bg-lplace-tick', html: DONE_TICK }));
        cam.append(deco); pins.push(deco);
      } else if (kind === 'future' || kind === 'soon') {
        (e.fog || []).forEach(function (b) { cam.append(BG.fog(b, 'place')); });
      }
      /* r9.9.19 (Tomasz 2026-12-17 „ogrodnik nachodzi na drzwi”): ogrodnik stoi stopami w punkcie `stand` miejsca (garden-<id>.json; ogrody etapu 1 dobrane na zrzutach: trawa albo ścieżka obok rysunku, nad dolnym murem i przyciskiem „Graj”), a bez `stand` w postoju `stop` ze scen podróży; nie na rysunku miejsca. */
      if (n === (o.gardenerAt == null ? o.progress.current : o.gardenerAt) && !soon) { var st = e.stand || e.stop || at; var gd = h('span', { 'class': 'bg-lmap-gardener', 'data-element-id': 'element.journey.gardener', role: 'img', 'aria-label': BG.fmt(S.pin_current_sr, { n: n }), style: { left: st[0] + 'px', top: st[1] + 'px' } }, BG.gardener({ frame: 2, label: false })); cam.append(gd); }
      if (soon && k === 0) cam.append(h('span', { 'class': 'bg-lpin-soon', 'data-element-id': 'element.journey.soon', style: { left: at[0] + 'px', top: at[1] + 'px' } }, S.soon));
    });
    return {
      el: view, img: g.img, garden: g,
      layout: function () {
        var vw = view.clientWidth, vh = view.clientHeight; if (!vw) return;
        /* Kadr: mapa wypełnia widok (cover), chyba że wtedy miejsca 1–5 nie mieszczą się z marginesem 70 px — wtedy mapa maleje tak, żeby
           wszystkie miejsca były widoczne, a resztę widoku wypełnia rozmyta mapa (jak tło powitania, R-3.9). */
        var pts = gm.elements.slice(0, 5).reduce(function (a, e) { var st = e.stand || e.stop; return a.concat([e.at], st ? [st] : []); }, []); /* r9.9.19: kadr obejmuje też miejsce ogrodnika */
        var x0 = Math.min.apply(null, pts.map(function (p) { return p[0]; })), x1 = Math.max.apply(null, pts.map(function (p) { return p[0]; }));
        var y0 = Math.min.apply(null, pts.map(function (p) { return p[1]; })), y1 = Math.max.apply(null, pts.map(function (p) { return p[1]; }));
        var kCover = Math.max(vw / W, vh / H), kFit = Math.min((vw - 140) / Math.max(1, x1 - x0), (vh - 150) / Math.max(1, y1 - y0));
        var k = Math.min(kCover, kFit);
        var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
        /* r26: głowa ogrodnika (92 px na ekranie) nie wystaje ponad mapę: mapa rośnie, najwyżej tak, żeby najniższe miejsce zostało w `room`. */
        var GH = 92, gEl = soon ? null : gm.elements[(o.gardenerAt == null ? o.progress.current : o.gardenerAt) - 1 - base], gSt = gEl && (gEl.stand || gEl.stop || gEl.at);
        var headK = function (k0, room) { return Math.max(k0, Math.min(GH / gSt[1], room / y1)); };
        /* Telefon w pionie: mapa na całą wysokość widoku, przewijana w poziomie (palcem), kadr startowy na bieżącym miejscu. */
        if (vh > vw * 1.1) {
          k = Math.max(vh / H, gSt ? GH / gSt[1] : 0);
          var cur = gm.elements[Math.max(0, Math.min(4, (o.gardenerAt || o.progress.current) - 1 - base))] || gm.elements[0];
          var focus = soon ? gm.elements[0].at[0] : (cur.at[0] + (cur.stand || cur.stop || cur.at)[0]) / 2; /* r9.9.19: miejsce i ogrodnik w kadrze */
          track.style.width = Math.round(W * k) + 'px'; track.style.height = vh + 'px';
          cam.style.transform = 'scale(' + k + ')'; cam.style.setProperty('--inv', String(1 / k));
          view.classList.add('is-scroll');
          view.scrollLeft = Math.max(0, Math.min(W * k - vw, focus * k - vw / 2));
          /* r9.1 (N5): wskazówki przewijania — strzałki przy krawędzi, gdy w tę stronę są dalsze miejsca (dekoracja, aria-hidden). */
          if (!view.__hint) {
            view.__hint = true;
            var hl = h('span', { 'class': 'bg-lmap-hint is-l', 'aria-hidden': 'true' }, '‹'), hr = h('span', { 'class': 'bg-lmap-hint is-r', 'aria-hidden': 'true' }, '›');
            view.parentNode && view.parentNode.append(hl, hr);
            var upd = function () { hl.hidden = view.scrollLeft < 8; hr.hidden = view.scrollLeft > view.scrollWidth - view.clientWidth - 8; };
            view.addEventListener('scroll', upd, { passive: true }); view.__upd = upd;
          }
          if (view.__upd) view.__upd();
          return;
        }
        view.classList.remove('is-scroll'); track.style.width = ''; track.style.height = '';
        /* r9.7: miejsce na przycisk „Graj · Poziom n” pod mapą (o.bottomPad) — miejsca mieszczą się nad nim. */
        var pb = o.bottomPad ? o.bottomPad() : 0;
        if (pb) { vh -= pb; kFit = Math.min((vw - 140) / Math.max(1, x1 - x0), (vh - Math.min(150, vh * 0.35)) / Math.max(1, y1 - y0)); k = Math.min(kCover, kFit); }
        var x = W * k <= vw ? (vw - W * k) / 2 : Math.min(0, Math.max(vw - W * k, vw / 2 - cx * k));
        var y = H * k <= vh ? (vh - H * k) / 2 : Math.min(0, Math.max(vh - H * k, vh / 2 - cy * k));
        var miss = gSt ? GH - (gSt[1] * k + y) : 0; /* r26: jak w grze (R-9.16) — najpierw mapa schodzi, potem rośnie */
        if (miss > 0) { y = Math.ceil(y + miss); if (y > 0) { k = headK(k, vh); y = Math.max(0, Math.ceil(GH - gSt[1] * k)); x = W * k <= vw ? (vw - W * k) / 2 : Math.min(0, Math.max(vw - W * k, vw / 2 - cx * k)); } }
        cam.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px) scale(' + k + ')';
        cam.style.setProperty('--inv', String(1 / k));
      }
    };
  };
})();
