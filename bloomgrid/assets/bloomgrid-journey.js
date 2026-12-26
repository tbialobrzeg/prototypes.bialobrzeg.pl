/* r18: podróż ślimakiem (component.lands-map, component.snail-cart, component.land-gate, component.gardener-wave).
   Scena jest funkcją czasu: at(ms) ustawia wszystko, więc klatka capture, odtwarzanie i przyspieszenie ×3 liczą to samo.
   Kraina = jeden kawałek mapy 1500 × 837 jedn. z drogą wchodzącą środkiem dołu i wychodzącą środkiem góry; następna leży wyżej (krok 0,9). */
(function () {
  'use strict';
  var h = BG.h, W = 1500, H = 837, STEP = 0.9 * H, DIR = 'assets/journey/';
  /* SEEN: ślimak bez przezroczystych brzegów obrazu zajmuje 580 z 700 px szerokości. Szeroki układ: widoczny ślimak = 19% szerokości okna (P3). */
  var SEEN = 580 / 700;
  /* side: droga po prawej (1) albo lewej (-1) stronie krainy; stop: ślimak przed bramą, foot: ogrodnik obok niego przy bramie (szeroki układ). */
  var LANDS = [
    { id: 'home', side: 1, stop: [985, 528], foot: [800, 520] },
    { id: 'spring-meadow', side: -1, stop: [350, 535], foot: [530, 562] },
    { id: 'summer-rose-garden', side: 1, stop: [1135, 535], foot: [955, 556] },
    { id: 'golden-orchard', side: -1, stop: [612, 768], foot: [764, 744] },
    { id: 'frost-garden', side: 1, stop: [1135, 540], foot: [955, 560] }
  ];
  function landAt(i) { return LANDS[i === 0 ? 0 : (i - 1) % 4 + 1]; }
  /* Środek namalowanej drogi, strona prawa; lewa to odbicie. */
  var ROAD = 'M750 837 L750 800 C750 722 1205 765 1208 585 C1211 435 1205 345 1140 250 C1065 145 750 168 750 50 L750 0', pts = null;
  function road(side) {
    if (!pts) { var p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', ROAD); var L = p.getTotalLength(); pts = []; for (var i = 0; i <= 240; i++) { var q = p.getPointAtLength(L * i / 240); pts.push([q.x, q.y]); } }
    return pts.map(function (q) { return [side > 0 ? q[0] : W - q[0], q[1]]; });
  }
  function near(list, y) { var b = 0; list.forEach(function (p, i) { if (Math.abs(p[1] - y) < Math.abs(list[b][1] - y)) b = i; }); return b; }
  function up(i, p) { return [p[0], p[1] - i * STEP]; }
  /* Droga od bramy krainy i do bramy krainy i + 1. */
  function route(i) {
    var a = landAt(i), b = landAt(i + 1), ra = road(a.side), rb = road(b.side), out = [up(i, a.stop)];
    ra.slice(near(ra, a.stop[1] - 30)).forEach(function (p) { if (p[1] > H * 0.05) out.push(up(i, p)); });
    rb.slice(0, near(rb, b.stop[1] + (b.id === 'golden-orchard' ? 12 : 30)) + 1).forEach(function (p) { if (p[1] < H * 0.95) out.push(up(i + 1, p)); });
    out.push(up(i + 1, b.stop));
    /* gładkie zakręty: średnia z sąsiadów, końce bez zmian */
    for (var k = 0; k < 6; k++) out = out.map(function (p, j) { return j === 0 || j === out.length - 1 ? p : [(out[j - 1][0] + p[0] + out[j + 1][0]) / 3, (out[j - 1][1] + p[1] + out[j + 1][1]) / 3]; });
    var d = [0]; for (var j = 1; j < out.length; j++) d.push(d[j - 1] + Math.hypot(out[j][0] - out[j - 1][0], out[j][1] - out[j - 1][1]));
    return { p: out, d: d, len: d[d.length - 1] };
  }
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function part(t, from, dur) { return clamp((t - from) / dur); }
  function soft(u) { return u * u * (3 - 2 * u); }
  /* component.snail-cart: jeden pojazd na mapie i pod bramą; empty(1) = kozioł pusty. component.gardener-wave: ogrodnik z machającym przedramieniem. */
  BG.snailCart = function () {
    function img(src, left) { return h('img', { src: DIR + src + '.webp', alt: '', 'class': left ? 'is-left' : null }); }
    var right = h('div', {}, img('snail'), img('snail-empty')), left = h('div', {}, img('snail', true), img('snail-empty', true));
    var el = h('div', { 'class': 'bg-snail', 'data-component-id': 'component.snail-cart' }, h('div', { 'class': 'bg-snail-body' }, left, right));
    el.empty = function (on) { [left, right].forEach(function (s) { s.children[0].style.opacity = on ? 0 : 1; s.children[1].style.opacity = on ? 1 : 0; }); el.setAttribute('data-empty', on ? 'true' : 'false'); };
    /* f: 1 w prawo, -1 w lewo; pomiędzy — przenikanie, spód zostaje kryjący do połowy. */
    el.face = function (f) { left.style.opacity = f <= 0 ? 1 : f >= 1 ? 0 : 1 - f; right.style.opacity = f >= 0 ? 1 : f <= -1 ? 0 : 1 + f; };
    el.rock = function (deg) { el.firstChild.style.transform = 'rotate(' + deg.toFixed(3) + 'deg)'; };
    el.empty(false); el.face(1); return el;
  };
  BG.gardenerWave = function () {
    var arm = h('i', { 'class': 'bg-wave-arm' }), el = h('div', { 'class': 'bg-wave', 'data-component-id': 'component.gardener-wave' }, h('i', { 'class': 'bg-wave-body' }), arm);
    el.wave = function (deg) { arm.style.transform = 'rotate(' + deg.toFixed(2) + 'deg)'; };
    return el;
  };
  function waveAt(t) { return t < 0 ? 0 : -1 + 13 * Math.sin(t / 290 * Math.PI) * clamp(t / 300); }
  /* Zeskok (u 0 → 1): z kozła łukiem na ziemię, z ugięciem przy lądowaniu; wsiadanie to ten sam ruch od końca. from i to = stopy, w px. */
  function hop(el, u, from, to, size) {
    var f = clamp(u / 0.82), x = from[0] + (to[0] - from[0]) * f, y = from[1] + (to[1] - from[1]) * f * f - Math.sin(f * Math.PI) * size * 0.16;
    var land = u > 0.82 ? Math.sin((u - 0.82) / 0.18 * Math.PI) : 0;
    el.style.transform = 'translate(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px) scale(' + (1 + 0.05 * land).toFixed(3) + ',' + (1 - 0.07 * land).toFixed(3) + ')';
  }
  /* element.game.journey-ride — from: numer krainy na mapie, z której rusza (0 = domek). Zwraca { el, duration, marks, at, play, faster, still }. */
  BG.journeyRide = function (o) {
    var i = o.from, a = landAt(i), b = landAt(i + 1), way = route(i), vw = o.w, vh = o.h, tall = vh > vw * 1.2, k = vw / W, cart = vw * (tall ? 0.24 : 0.19 / SEEN), cartH = cart * 522 / 700;
    var home = i === 0, name = o.name, size = cart * 0.44;
    var el = h('div', { 'class': 'bg-scene bg-ride' + (tall ? ' is-tall' : ''), 'data-element-id': 'element.game.journey-ride', 'data-from': a.id, 'data-to': b.id, 'data-scene': home ? 'ride-start' : 'ride', role: 'img', 'aria-label': o.label });
    var map = h('div', { 'class': 'bg-lands', 'data-component-id': 'component.lands-map' });
    var snail = BG.snailCart(), man = BG.gardenerWave();
    snail.style.width = cart + 'px'; man.style.height = size + 'px'; map.append(snail, man); el.append(map);
    var plate = h('div', { 'class': 'bg-gate-name' }, h('b', {}, name));
    /* component.land-gate: brama na całe okno (okno pionowe); w szerokim oknie ogrodnik zeskakuje przy bramie na mapie. */
    var gate = null, gs, gm, u = Math.min(vw / 100, vh / 200), gw = 84 * u, gh = 36 * u;
    if (tall) {
      gs = BG.snailCart(); gm = BG.gardenerWave(); gs.style.width = gw + 'px'; gm.style.height = gh + 'px';
      gate = h('div', { 'class': 'bg-gate', 'data-component-id': 'component.land-gate', 'data-land': b.id }, h('img', { 'class': 'bg-gate-picture', src: DIR + 'gate-' + b.id + '.webp', alt: '' }), gs, gm);
      el.append(gate);
    }
    el.append(plate);
    /* Czasy (ms) */
    var T = {}, c = 0;
    T.look = c; if (home && !tall) c += 3400;             /* szeroki układ: najpierw przegląd krain przed nami, potem domek */
    T.stand = c; c += home ? 1500 : 900;                  /* element widać, postój */
    T.board = c; c += 700; T.ready = c; c += 600;         /* wsiada, chwila postoju */
    T.ride = c; T.rideMs = Math.max(4500, Math.min(6000, Math.round(way.len / 270 * 1000))); c += T.rideMs;
    T.stop = c; c += 500;
    if (tall) { T.gate = c; c += 400; T.drive = T.gate; c += 2400; T.halt = c; c += 400; }
    T.hop = c; c += 800; T.wave = c; c += 2600; T.end = c;
    var lookBy = Math.max(0, (3 * STEP + 90) * k - vh * 0.55);
    function toGate(l) { return l.foot[0] > l.stop[0] ? 1 : -1; } /* przy bramie ślimak patrzy na bramę */
    function xy(p) { return [p[0] * k, p[1] * k]; }
    function cam(y) { return Math.max(vh - H * k, vh * (tall ? 0.80 : 0.72) - y * k); } /* pod domkiem nie ma już mapy */
    function put(p, face, bob) { snail.style.transform = 'translate(' + (p[0] * k - cart / 2).toFixed(2) + 'px,' + (p[1] * k - cartH * 0.86 + (bob || 0)).toFixed(2) + 'px)'; snail.face(face); }
    function seat(p, face) { return [p[0] * k + face * cart * 0.16, p[1] * k - cartH * 0.36]; }
    function show(e, on) { e.style.opacity = on ? 1 : 0; }
    function at(t) {
      t = Math.max(0, Math.min(T.end, t));
      var s = soft(part(t, T.ride, T.rideMs)) * 0.35 + (function (v) { return v < 0.12 ? v * v / 0.24 / 0.88 : v > 0.88 ? 1 - (1 - v) * (1 - v) / 0.24 / 0.88 : (v - 0.06) / 0.88; })(part(t, T.ride, T.rideMs)) * 0.65;
      var dist = s * way.len, j = 1; while (j < way.d.length - 1 && way.d[j] < dist) j++;
      var f = (dist - way.d[j - 1]) / (way.d[j] - way.d[j - 1] || 1), p = [way.p[j - 1][0] + (way.p[j][0] - way.p[j - 1][0]) * f, way.p[j - 1][1] + (way.p[j][1] - way.p[j - 1][1]) * f];
      
      var riding = t > T.ride && t < T.stop, face = turn(dist);
      put(p, face, riding ? Math.sin(t / 70) * 0.9 : 0); snail.rock(riding ? Math.sin(t / 120) * 0.5 : 0);
      var y = cam(p[1]); if (T.stand > T.look) { var q = soft(part(t, T.look + 700, 2100)); y = cam(p[1]) + (1 - q) * lookBy; }
      map.style.transform = 'translateY(' + y.toFixed(2) + 'px)';
      /* na mapie: wsiada przy starcie */
      var onMap = t < T.ready || (!tall && t >= T.hop), foot, st;
      if (t < T.ready) { st = xy(way.p[0]); foot = xy(up(i, a.foot)); hop(man, 1 - part(t, T.board, 700), seat(way.p[0], face), foot, size); man.wave(t < T.board ? waveAt(t - T.stand - 200) * part(T.board - t, 0, 300) : 0); }
      else if (!tall && t >= T.hop) { var e = way.p[way.p.length - 1]; foot = xy(up(i + 1, b.foot)); hop(man, part(t, T.hop, 800), seat(e, face), foot, size); man.wave(waveAt(t - T.wave)); }
      show(man, onMap); snail.empty(onMap);
      if (tall) {
        gate.style.opacity = soft(part(t, T.gate, 400)).toFixed(3); gate.style.visibility = t < T.gate ? 'hidden' : 'visible';
        var v = 1 - Math.pow(1 - part(t, T.drive, 2400), 2.2), gx = vw / 2 - 57 * u, gb = vh - 24 * u, dx = -98 * u * (1 - v), dy = 46 * u * (1 - v), moving = t > T.drive && t < T.halt;
        gs.style.transform = 'translate(' + (gx + dx).toFixed(2) + 'px,' + (gb - gw * 522 / 700 + dy).toFixed(2) + 'px)'; gs.rock(moving ? Math.sin(t / 120) * 0.6 * (1.15 - v) : 0);
        gs.empty(t >= T.hop); show(gm, t >= T.hop);
        hop(gm, part(t, T.hop, 800), [gx + gw * 0.62, gb - gh * 0.55], [gx + 86.5 * u, gb + 1 * u], gh); gm.wave(waveAt(t - T.wave));
      }
      var pl = soft(part(t, tall ? T.halt : T.stop, 400)); plate.style.opacity = pl.toFixed(3); plate.style.transform = 'translate(-50%,' + ((1 - pl) * -10).toFixed(1) + 'px)';
      el.setAttribute('data-time', String(Math.round(t)));
      el.dataset.point = [p[0].toFixed(0), p[1].toFixed(0)].join(' ');
    }
    /* Strona, w którą patrzy ślimak: znak ruchu w poziomie, na końcach w stronę bramy; zmiana trwa 80 jedn. drogi (ok. 0,25 s). */
    var turns = (function () {
      var cur = toGate(a), list = [[0, cur]];
      for (var j = 1; j < way.p.length; j++) { var dx = way.p[j][0] - way.p[j - 1][0], len = way.d[j] - way.d[j - 1]; if (Math.abs(dx) / (len || 1) < 0.25) continue; var sg = dx > 0 ? 1 : -1; if (sg !== cur) { cur = sg; list.push([Math.max(60, way.d[j]), sg]); } }
      if (cur !== toGate(b)) list.push([way.len - 45, toGate(b)]);
      return list;
    })();
    function turn(d) { var fc = turns[0][1]; for (var j = 1; j < turns.length; j++) fc += (turns[j][1] - fc) * soft(clamp((d - turns[j][0] + 40) / 80)); return fc; }
    var rate = 1;
    el.addEventListener('click', function () { rate = 3; });
    /* Tylko krainy, które kamera w ogóle pokaże; w pionie mniejsze pliki. Kraina niżej przykrywa miękką krawędź następnej. */
    var low = cam(way.p[0][1]), high = Math.max(cam(way.p[way.p.length - 1][1]), T.stand > T.look ? low + lookBy : 0);
    for (var n = Math.max(0, Math.floor((low - vh) / k / STEP) + 1); n * STEP * k < high + H * k; n++) {
      var t = h('img', { src: DIR + 'map-' + landAt(n).id + (tall ? '-phone' : '') + '.webp', alt: '', 'data-land': landAt(n).id });
      t.style.cssText = 'top:' + (-n * STEP * k).toFixed(2) + 'px;width:' + vw + 'px;height:' + (H * k).toFixed(2) + 'px;z-index:' + (20 - n + i); map.insertBefore(t, snail);
    }
    /* Dźwięki (P11): istniejące próbki gry; prototyp ich nie odtwarza. music = start przenikania muzyki krainy docelowej. */
    var cues = [{ at: T.ride, sound: 'scene.wind' }, { at: T.hop + 656, sound: 'scene.step' }, { at: tall ? T.halt : T.stop, sound: 'scene.caption' }], music = T.ride;
    if (T.stand > T.look) cues.unshift({ at: T.look + 700, sound: 'scene.wind' });
    if (o.onExit) {
      var quit = BG.iconButton({ elementId: 'element.game.exit', label: o.exitLabel, icon: 'home', interactionId: 'interaction.game.journey-ride.exit', action: 'tap', expected: 'przerywa podróż i wraca na ekran startowy; poziom jest już zapisany, podróż się nie powtórzy', onClick: function (e) { if (e) e.stopPropagation(); el.remove(); o.onExit(); } });
      el.append(h('div', { 'class': 'bg-ride-exit' }, quit));
    }
    function onKey(e) { if (!el.isConnected) { window.removeEventListener('keydown', onKey); return; } if (e.key === 'Escape') { rate = 3; e.preventDefault(); } }
    window.addEventListener('keydown', onKey);
    at(0);
    return { el: el, duration: T.end, marks: T, cues: cues, music: music, at: at, turns: turns, faster: function () { rate = 3; },
      images: [].map.call(el.querySelectorAll('img'), function (m) { return m.src; }),
      /* Przed pokazaniem: scena staje na chwilę w kilku punktach trasy, żeby przeglądarka narysowała obrazy zawczasu (bez tego pierwsze klatki rwą do 300 ms). */
      warm: function () { var q = 0; return new Promise(function (res) { (function step() { if (!el.isConnected || q > T.end) { at(0); return requestAnimationFrame(function () { res(true); }); } at(q); q += T.end / 24; requestAnimationFrame(step); })(); }); },
      /* Ograniczenie ruchu: jedna stała klatka (ogrodnik przed bramą, z nazwą krainy) przez 3000 ms. */
      play: function (from) { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { at(T.wave); return new Promise(function (res) { setTimeout(function () { res(el.isConnected); }, 3000); }); }
        var t = from || 0, last = null; return new Promise(function (res) { (function step(now) { if (!el.isConnected) return res(false); if (last !== null) t += Math.min(50, now - last) * rate; last = now; at(t); if (t < T.end) requestAnimationFrame(step); else res(true); })(performance.now()); }); } };
  };
  BG.JOURNEY_LANDS = LANDS;
})();
