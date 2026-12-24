/* Komponenty Dyspozytorni Fabryk. Każdy komponent jest rysowany tu raz; katalog i ekrany wywołują te same funkcje.
   Dane z fixture zawsze trafiają do DOM przez textContent. */
(function () {
  'use strict';

  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'style') el.style.cssText = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat(Infinity)) {
      if (kid === null || kid === undefined || kid === false) continue;
      el.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
    }
    return el;
  }

  const { icon, has: hasIcon, productKind } = window.CCIcons;

  const pad = (n) => String(n).padStart(2, '0');
  /* Czas lokalny RRRR-MM-DDTGG:MM albo RRRR-MM-DDTGG:MM:SS (dane procesu mają sekundy). */
  const parse = (s) => new Date(s.length === 16 ? s + ':00' : s);
  const minutesBetween = (a, b) => Math.round((parse(b) - parse(a)) / 60000);
  function dur(min) {
    if (min === null || min === undefined) return '—';
    if (min < 60) return `${min} min`;
    const d = Math.floor(min / 1440), hh = Math.floor((min % 1440) / 60), mm = min % 60;
    if (d) return `${d} d ${hh} h`;
    return mm ? `${hh} h ${mm} min` : `${hh} h`;
  }
  /* Czas w sekundach: poniżej minuty w sekundach, dalej jak dur. */
  const durS = (sec) => sec < 60 ? `${Math.round(sec)} s` : dur(Math.round(sec / 60));
  const hm = (s) => { const d = parse(s); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const dm = (s) => { const d = parse(s); return `${pad(d.getDate())}.${pad(d.getMonth() + 1)} ${hm(s)}`; };

  /* Etykiety interfejsu: jedno źródło dla prototypu i aplikacji. */
  const L = {
    states: { open: 'otwarte', planning: 'planowanie', awaiting_plan_approval: 'plan do oceny', implementing: 'realizacja', awaiting_verification: 'odbiór',
      suspended: 'wstrzymane', closed: 'zamknięte', cancelled: 'anulowane' },
    categories: { implementation: 'kod', tests: 'testy (pisanie)', test_run: 'uruchamianie testów', process: 'proces', analysis: 'analiza' },
    actors: { lead: 'Lider', executor: 'Wykonawca', reviewer: 'Recenzent', other: 'Inni' },
    results: { pass: 'zielony', fail: 'czerwony', not_run: 'nieuruchomiony', stale: 'nieaktualny', no_test: 'bez testu', planned: 'zaplanowany', running: 'w toku', manual: 'ręczny', unknown: 'wynik nieznany' },
    levels: { unit: 'jednostkowy', integration: 'integracyjny', e2e: 'ścieżka użytkownika', measurement: 'pomiar', manual: 'ręczny', visual: 'wizualny', schema: 'schemat danych',
      property: 'własności' },
  };
  const level = (k) => L.levels[k] || k;

  /* component.task-state-badge */
  function stateBadge(state, elementId) {
    return h('span', { class: `state ${state}`, style: `--c: var(--st-${state})`, 'data-component-id': 'component.task-state-badge',
      'data-element-id': elementId, 'data-variant': state }, L.states[state]);
  }

  /* component.test-result-badge */
  function resultBadge(result, elementId, extra) {
    return h('span', { class: `result ${result}`, 'data-component-id': 'component.test-result-badge', 'data-element-id': elementId,
      'data-variant': result }, h('span', { class: 'ico' }, icon(result === 'unknown' ? 'question' : result, { size: 12 })), L.results[result],
      extra ? h('span', { class: 'when num' }, extra) : null);
  }

  /* Sygnał produktu: ikona wyniku i etykieta; w karcie produktu ten sam sygnał ma wygląd kolumny sygnalizacyjnej maszyny. */
  const SIGNALS = { good: ['pass', 'w porządku'], warning: ['stale', 'wymaga uwagi'], critical: ['fail', 'czerwone'] };
  function signal(kind) {
    return h('span', { class: `signal ${kind}`, role: 'img', 'aria-label': SIGNALS[kind][1] }, icon(SIGNALS[kind][0], { size: 12 }));
  }
  function signalTower(kind, elementId, source) {
    return h('span', { class: `tower ${kind}`, 'data-element-id': elementId, 'data-variant': kind },
      h('span', { class: 'lamps', 'aria-hidden': 'true' }, ['critical', 'warning', 'good'].map((k) => h('i', { class: k === kind ? `on ${k}` : '' }))), h('span', { class: 'txt' }, h('b', {}, SIGNALS[kind][1]), source ? h('span', {}, source) : null));
  }

  /* component.product-nav-item */
  function navItem(product, { current, elementId, onSelect }) {
    return h('button', { class: 'nav-item', 'data-component-id': 'component.product-nav-item', 'data-element-id': elementId,
      'data-interaction-id': 'interaction.open-product', 'aria-current': current ? 'page' : null, onclick: onSelect },
    h('span', { class: 'name' }, product.name), signal(product.signal));
  }

  /* component.refresh-status */
  function refreshStatus({ status, refreshedAt, onRefresh, elementId }) {
    const label = status === 'busy' ? 'Odświeżanie…' : status === 'error' ? `Nieaktualne, dane z ${hm(refreshedAt)}` : `Odświeżono ${hm(refreshedAt)}`;
    return h('div', { class: `refresh ${status}`, 'data-component-id': 'component.refresh-status', 'data-element-id': elementId, 'data-variant': status },
      h('span', { class: 'when num', 'aria-live': 'polite' }, label),
      h('button', { class: 'btn', 'data-element-id': elementId + '.button', 'data-interaction-id': 'interaction.refresh',
        disabled: status === 'busy', onclick: onRefresh }, status === 'busy' ? h('span', { class: 'spin', 'aria-hidden': 'true' }) : icon('running', { size: 14 }), 'Odśwież'));
  }

  /* component.metric */
  function metric({ value, label, tone, elementId, icon, variant }) {
    if (variant === 'fact') {
      return h('div', { class: 'metric fact', 'data-component-id': 'component.metric', 'data-element-id': elementId, 'data-variant': 'fact' },
        h('span', { class: 'label' }, label), h('span', { class: 'value num' }, value));
    }
    return h('div', { class: `metric ${tone || ''}`, 'data-component-id': 'component.metric', 'data-element-id': elementId, 'data-variant': tone || 'neutral' },
      h('span', { class: 'value num' }, icon || null, value), h('span', { class: 'label' }, label));
  }

  /* component.production-line: bieżące miejsce zadania na stacjach z line.js; historię w czasie pokazuje state-timeline. */
  const STATION = { order: 'Zlecenie', build: 'Realizacja', gates: 'Bramki', review: 'Odbiór', done: 'Zamknięcie' };
  const LINE = { working: ['planned', 'w toku'], live: ['started', 'praca'], queued: ['order', 'czeka na start'], waiting: ['question', 'czeka na odpowiedź Lidera'], suspended: ['suspended', 'wstrzymane'], red: ['fail', 'czerwone bramki'],
    done: ['pass', 'zamknięte'], cancelled: ['cancelled', 'anulowane'], empty: ['no_test', 'bez zadania'], no_data: ['question', 'brak danych o przebiegu'] };
  const SVGNS = 'http://www.w3.org/2000/svg';
  function s(tag, attrs, ...kids) {
    const el = document.createElementNS(SVGNS, tag);
    for (const [k, v] of Object.entries(attrs || {})) if (v !== null && v !== undefined) el.setAttribute(k, v);
    el.append(...kids.flat(Infinity).filter(Boolean));
    return el;
  }
  const rect = (x, y, w, hh, r, cls) => s('rect', { x, y, width: w, height: hh, rx: r, class: cls });
  const line = (d, cls) => s('path', { d, class: cls });
  const lamp = (x, y, cls) => s('circle', { cx: x, cy: y, r: 3.2, class: `lamp ${cls || ''}` });
  /* Głębia bez gradientów: ciemniejsza boczna ścianka, jaśniejsza górna krawędź i cień styku z taśmą. */
  const side = (x, y, w, hh) => rect(x, y + 1, w - 1, hh - 2, 2, 'side');
  const block = (x, y, w, hh, r = 4) => [rect(x, y, w, hh, r, 'body'), side(x + w - 6, y, 6, hh), line(`M${x + r} ${y + 1.5}H${x + w - r}`, 'top')];
  const contact = (x, rx) => s('ellipse', { cx: x, cy: 151, rx, ry: 4, class: 'contact' });
  const crate = (x, y, cls) => s('g', { transform: `translate(${x} ${y})`, class: `crate ${cls || ''}` }, rect(-19, -28, 38, 28, 3, 'box'), side(12, -28, 7, 28), line('M-16 -26.5H16', 'top'), line('M-19 -19H19M-7 -28V-19M7 -28V-19', 'band'));
  /* Maszyny stacji: środek w x = 0, taśma na y = 150. */
  const MACHINE = {
    order: () => [contact(0, 42), rect(-13, 18, 26, 32, 2, 'paper'), line('M-7 26H7M-7 32H7M-7 38H2', 'print'), line('M-50 44H50L26 88H-26Z', 'body'), line('M48 45L26 87H17L36 45Z', 'side'), line('M-47 45.5H47', 'top'), line('M-40 52H34', 'edge'), block(-34, 88, 68, 62), rect(-22, 108, 44, 42, 3, 'hollow'), lamp(18, 98)],
    build: () => [contact(43, 23), contact(-42, 24), block(26, 72, 34, 78), rect(31, 80, 20, 16, 2, 'glass'), line('M33 104H50M33 110H44', 'edge'), lamp(35, 122), lamp(45, 122), block(-60, 126, 36, 24), line('M-42 126L-48 74L-4 48L10 84', 'arm'), s('circle', { cx: -48, cy: 74, r: 7, class: 'joint' }), s('circle', { cx: -4, cy: 48, r: 6, class: 'joint' }), s('circle', { cx: -42, cy: 124, r: 7, class: 'joint' }), line('M1 98V88H19V98', 'grip')],
    gates: (st) => [contact(-43, 14), contact(43, 14), line('M-52 150V58Q-52 44 -38 44H38Q52 44 52 58V150H34V78H-34V150Z', 'body'), side(46, 58, 6, 92), side(-40, 80, 6, 70), line('M-38 45.5H38', 'top'), line('M-34 78H34', 'edge'), line('M-30 82V148M-18 82V148M-6 82V148M6 82V148M18 82V148M30 82V148', 'beam'), ...[-14, 0, 14].map((x) => lamp(x, 61, st.result === 'pass' ? 'pass' : st.result === 'fail' ? 'fail' : ''))],
    review: () => [contact(-52, 8), contact(52, 8), line('M-52 150V48H52V150', 'frame'), block(-58, 40, 116, 12), line('M-6 78L-28 150H28L6 78Z', 'cone'), block(-17, 52, 34, 24), s('circle', { cx: -2, cy: 65, r: 7, class: 'lens' }), rect(32, 84, 30, 22, 3, 'glass'), line('M37 95L42 100L53 89', 'edge')],
    done: (st) => [contact(-52, 8), contact(52, 8), line('M-52 150V40M52 150V40', 'frame'), block(-56, 34, 112, 10, 3), line('M-52 78H52M-52 114H52', 'shelf'), [[-28, 78], [2, 78], [32, 78], [-28, 114], [2, 114]].map(([x, y]) => s('g', { transform: `translate(${x} ${y}) scale(.62)` }, crate(0, 0, 'stored'))), st.status === 'current' ? s('g', { transform: 'translate(32 114) scale(.62)' }, crate(0, 0, 'live')) : null],
  };
  function lineScene(info) {
    const at = info.stations.findIndex((x) => x.id === info.current), x = (i) => 100 + i * 200, end = at < 0 ? 0 : x(at);
    const rollers = Array.from({ length: 39 }, (_, i) => s('circle', { cx: 25 + i * 25, cy: 163, r: 4.5, class: 'roller' }));
    const stations = info.stations.length ? info.stations : Object.keys(STATION).map((id) => ({ id, status: 'off' }));
    return s('svg', { viewBox: '0 0 1000 192', class: 'line-scene', 'aria-hidden': 'true' },
      line('M20 10H980M100 10V34M300 10V50M500 10V44M700 10V40M900 10V34', 'pipe'), line('M0 188H1000', 'floor'),
      line('M60 172V188M260 172V188M460 172V188M660 172V188M860 172V188M160 172V188M360 172V188M560 172V188M760 172V188M940 172V188', 'leg'),
      rect(8, 150, 984, 22, 11, 'belt'), rollers, line('M20 150H980', 'track'), end ? line(`M20 150H${end}`, 'track lit') : null,
      stations.map((st, i) => s('g', { transform: `translate(${x(i)} 0)`, class: `machine ${st.status}`, 'data-station': st.id }, MACHINE[st.id](st))),
      at >= 0 && info.current !== 'done' ? [contact(end, 24), crate(end, 150, 'live')] : null);
  }
  const spent = (min) => min === 0 ? '< 1 min' : dur(min);
  /* Wartość i dopisek stacji; brak danych jest nazwany, nigdy nie zastąpiony zerem. */
  function stationText(st) {
    if (st.id === 'order') return [spent(st.minutes), st.requirements.length ? st.requirements.join(', ') : 'bez wymagania'];
    if (st.id === 'build') return st.minutes === null ? ['—', 'nie zaczęta'] : [spent(st.minutes), `${st.attempts} ${plural(st.attempts, 'podejście', 'podejścia', 'podejść')}`];
    if (st.id === 'gates') return st.status === 'unknown' ? ['—', 'brak danych'] : st.runs ? [{ pass: 'zielone', fail: 'czerwone' }[st.result] || L.results[st.result], `${st.runs} ${plural(st.runs, 'przebieg', 'przebiegi', 'przebiegów')}${st.beforeReturn ? ', przed zwrotem' : ''}`] : ['—', 'brak przebiegu'];
    if (st.id === 'review') return st.minutes === null ? ['—', st.status === 'skipped' ? 'nie doszło' : 'jeszcze nie'] : [spent(st.minutes), st.reviews ? `${st.reviews} ${plural(st.reviews, 'recenzja', 'recenzje', 'recenzji')}` : st.reviews === null ? 'brak danych' : 'bez recenzji'];
    return st.at ? [dm(st.at), st.commit ? `commit ${st.commit}` : 'bez commitu'] : ['—', st.cancelled ? 'anulowane' : 'w toku'];
  }
  /* Czasy linii: pobyt na stacji i ostatnia aktywność; `dataAt` to czas pobrania danych — gdy są starsze niż
     granica świeżości, aktywność mówi, z kiedy pochodzi (ekran zadania; na ekranie startowym czas danych stoi w nagłówku). */
  function lineTimes(info, { now, dataAt, elementId }) {
    const since = { waiting: 'czeka od', suspended: 'wstrzymane od' }[info.variant] || 'na stacji od', { idle } = info;
    const old = dataAt && minutesBetween(dataAt, now) >= window.CCLine.FRESH_MINUTES;
    return h('span', { class: 'line-times' }, info.since ? h('span', { class: 'line-since num' }, `${since} ${dur(Math.max(0, minutesBetween(info.since, now)))}`) : null,
      idle !== null ? h('span', { class: 'line-activity num', 'data-element-id': `${elementId}.activity` }, `ostatnia aktywność ${idle ? `${dur(idle)} temu` : 'przed chwilą'}${old ? ` (dane z ${hm(dataAt)})` : ''}`) : null);
  }
  const returnsText = (n) => `${n} ${plural(n, 'zwrot', 'zwroty', 'zwrotów')}`;
  /* `titled: false` pomija ID i tytuł (ekran zadania ma je w nagłówku). */
  function productionLine({ task, now, activityAt, elementId, titled = true, dataAt }) {
    const info = window.CCLine.stations(task, now, activityAt), { live } = info, [ico, label] = LINE[live ? 'live' : info.variant];
    const title = task && titled ? [h('span', { class: 'mono' }, task.id), h('span', { class: 'line-title' }, task.title)] : null;
    return h('section', { class: `pline is-${info.variant}${live ? ' live' : ''}`, 'aria-label': task ? `Linia zadania ${task.id}: ${label}` : 'Linia bez zadania', 'data-component-id': 'component.production-line', 'data-element-id': elementId, 'data-variant': info.variant, 'data-stage': info.current },
      h('header', { class: 'line-head' }, h('span', { class: 'line-state', 'data-element-id': `${elementId}.state` }, icon(ico), label),
        title, lineTimes(info, { now, dataAt, elementId })),
      h('div', { class: 'line-body' }, lineScene(info),
      info.returns ? h('div', { class: 'line-return', 'data-element-id': `${elementId}.returns` }, h('span', {}, icon('return', { size: 12 }), `${returnsText(info.returns)} do realizacji`)) : null,
      info.stations.length ? h('ol', { class: 'line-stations' }, info.stations.map((st) => { const [value, note] = stationText(st);
        return h('li', { class: `${st.status} ${st.result || ''}`, 'aria-current': st.status === 'current' ? 'step' : null, 'data-element-id': `${elementId}.${st.id}` },
          h('span', { class: 'name' }, icon(st.id), STATION[st.id]), h('span', { class: 'value num' }, value), h('span', { class: 'note' }, note)); }))
        : h('p', { class: 'line-none' }, info.variant === 'empty' ? 'Brak zadania w toku.' : 'Zadanie nie ma zapisanych stanów ani zdarzeń.')));
  }
  /* Czas w skrócie linii: krótszy zapis, bo pięć stacji mieści się w wierszu linii. */
  const short = (min) => min < 60 ? spent(min) : min < 1440 ? `${Math.floor(min / 60)} h ${pad(min % 60)}` : dur(min);
  /* Ta sama linia w skrócie: pięć stacji z czasami pod spodem; odcinek do bieżącej stacji świeci, a przy pracy się rusza. */
  function stationTrack({ task, now, activityAt, elementId }) {
    const info = window.CCLine.stations(task, now, activityAt), at = window.CCLine.ORDER.indexOf(info.current), stations = info.stations.length ? info.stations : Object.keys(STATION).map((id) => ({ id, status: 'off' }));
    const under = (st) => st.id === 'gates' ? { pass: 'zielone', fail: 'czerwone' }[st.result] || (st.status === 'unknown' ? 'brak danych' : '—') : st.minutes === null || st.minutes === undefined ? '—' : short(st.minutes);
    const name = info.current ? `Stacja: ${STATION[info.current]}, ${LINE[info.variant][1]}; ${stations.map((st) => `${STATION[st.id]}: ${under(st)}`).join(', ')}` : LINE[info.variant][1];
    return h('span', { class: `strack is-${info.variant}${info.live ? ' live' : ''}`, style: `--lit:${Math.max(0, at) * 20}%`, role: 'img', 'aria-label': name, 'data-element-id': elementId, 'data-variant': info.variant, 'data-stage': info.current },
      stations.map((st) => h('span', { class: `stop ${st.status} ${st.result || ''}` }, h('i', {}, icon(st.id, { size: 14 })), h('span', { class: 'num' }, info.stations.length ? under(st) : ''))));
  }

  /* component.line-row: jedno bieżące zadanie w niskim wierszu; cały wiersz otwiera zadanie. */
  function lineRow({ product, now, elementId, onOpen }) {
    const task = product.active_task, info = window.CCLine.stations(task, now, task.activity_at), look = info.live ? 'live' : info.variant;
    return h('button', { class: 'lrow', 'data-component-id': 'component.line-row', 'data-element-id': elementId, 'data-variant': info.variant, 'data-stage': info.current,
      'data-interaction-id': 'interaction.open-task', 'aria-label': `${product.name}, ${task.id} ${task.title}: ${stateName(look)}${info.current ? `, stacja ${STATION[info.current]}` : ''}. Otwórz zadanie`, onclick: onOpen },
    h('span', { class: 'lrow-task' },
      h('span', { class: 'lrow-top' }, h('b', {}, product.name), stateChip(look, info.current, `${elementId}.state`),
        info.returns ? h('span', { class: 'lrow-returns', 'data-element-id': `${elementId}.returns` }, icon('return', { size: 12 }), returnsText(info.returns)) : null),
      h('span', { class: 'lrow-title', title: `${task.id} ${task.title}` }, h('span', { class: 'mono' }, task.id), ` ${task.title}`)),
    stationTrack({ task, now, activityAt: task.activity_at, elementId: `${elementId}.track` }),
    lineTimes(info, { now, elementId }));
  }
  /* Linie wszystkich zadań w toku; bez nich jedno zdanie z ostatnio zamkniętym zadaniem. */
  function lineList({ products, now, elementId, onOpen }) {
    const running = window.CCLine.running(products), closed = running.length ? null : window.CCLine.latestClosed(products);
    return h('section', { class: 'lines', 'aria-label': 'Linie produkcyjne', 'data-element-id': elementId },
      h('h2', {}, 'Linie produkcyjne', h('span', { class: 'muted' }, running.length ? `${running.length} ${plural(running.length, 'zadanie', 'zadania', 'zadań')} w toku` : 'żaden produkt nie ma zadania w toku')),
      running.length ? h('div', { class: 'lrows' }, running.map((p) => lineRow({ product: p, now, elementId: `${elementId}.${p.id}`, onOpen: () => onOpen(p) })))
        : closed ? h('p', { class: 'lines-none', 'data-element-id': `${elementId}.last-closed` }, 'Ostatnio zamknięte: ', h('b', {}, closed.product.name), ' · ', h('span', { class: 'mono' }, closed.task.id), ` ${closed.task.title} · ${dm(closed.task.closed)}`) : null);
  }

  /* component.product-card: stan całej fabryki produktu; bieżące zadanie ma swoją linię pod kartami. */
  const stateName = (look) => ({ waiting: 'czeka na Lidera', no_data: 'brak danych' }[look] || LINE[look][1]);
  const stateChip = (look, stage, elementId) => h('span', { class: `card-state is-${look}`, 'data-stage': stage, 'data-element-id': elementId }, icon(LINE[look][0], { size: 12 }), stateName(look));
  /* Skąd bierze się sygnał: ta sama kolejność co `signal` w danych procesu. */
  function signalSource(p) {
    const own = p.last_full_run && p.last_full_run.modules;
    if (p.signal === 'critical') return own ? 'testy procesu' : 'testy wymagań';
    if (p.signal === 'good') return own ? 'testy procesu' : p.tested === false ? 'bez testów wymagań' : null;
    const tests = p.case_gaps || p.stale_cases, returned = p.active_task && p.active_task.returns, failed = p.last_full_run && p.last_full_run.failed;
    if (failed) return returned ? 'testy i zwrot' : tests ? 'testy i braki' : plural(failed, 'nieudany test', 'nieudane testy', 'nieudane testy');
    return tests && returned ? 'braki i zwrot zadania' : tests ? 'braki w testach' : returned ? 'zwrot w zadaniu' : null;
  }
  /* Wynik pełnego przebiegu; przerwany przed podsumowaniem nie ma liczb. */
  const passedOf = (run) => run.passed === null ? 'przerwane' : `${run.passed}/${run.passed + run.failed}`;
  function productCard(p, { elementId, onOpen, now }) {
    const run = p.last_full_run, task = p.active_task, info = window.CCLine.stations(task, now, task && task.activity_at), look = info.live ? 'live' : info.variant;
    const [kindIcon, kindName] = productKind(p.id), own = run && run.modules, untested = p.tested === false && !own, last = (p.recent_closed || [])[0];
    const fact = (id, label, value, note, tone, full = note) => h('span', { class: `cfact ${tone || ''}`, 'data-element-id': `${elementId}.${id}` }, h('span', { class: 'k' }, label), h('span', { class: 'v num' }, value), h('span', { class: 'n num', title: full }, note));
    const gaps = [p.case_gaps ? `${p.case_gaps} bez testu` : null, p.stale_cases ? `${p.stale_cases} ${plural(p.stale_cases, 'nieaktualny', 'nieaktualne', 'nieaktualnych')}` : null].filter(Boolean);
    const late = run && run.result === 'pass' && run.failed; /* nieudany w późniejszym przebiegu niż ostatni pełny */
    const known = p.requirements !== null && p.requirements !== undefined;
    return h('button', { class: 'card', 'data-component-id': 'component.product-card', 'data-element-id': elementId,
      'data-variant': task ? 'with-active' : 'idle', 'data-interaction-id': 'interaction.open-product', onclick: onOpen,
      'aria-label': `${p.name}: otwórz zadania` },
    h('span', { class: 'card-head' }, h('span', { class: 'plate' }, icon(kindIcon, { size: 18 })), h('span', { class: 'names' }, h('b', {}, p.name), h('span', { class: 'kind' }, kindName)),
      signalTower(p.signal, `${elementId}.signal`, signalSource(p))),
    h('span', { class: 'card-work' }, stateChip(look, info.current, `${elementId}.active-state`),
      h('span', { class: 'num', 'data-element-id': `${elementId}.open` }, `${p.open_tasks} ${plural(p.open_tasks, 'otwarte zadanie', 'otwarte zadania', 'otwartych zadań')}`)),
    h('span', { class: 'cfacts' },
      fact('requirements', 'Wymagania', known ? p.requirements : '—', known ? '' : 'brak danych'),
      fact('tests', 'Testy', untested || !run ? '—' : passedOf(run), untested ? 'brak danych' : !run ? 'bez przebiegu' : late ? `${run.failed} ${plural(run.failed, 'nieudany', 'nieudane', 'nieudanych')}` : dm(run.at),
        run && !untested && (run.failed || run.result === 'fail') ? 'critical' : null, late ? `Ostatni pełny przebieg ${dm(run.at)}: zielony` : undefined),
      own ? fact('modules', 'Moduły', run.modules, run.skipped === null ? '' : `pominięte: ${run.skipped}`)
        : fact('gaps', 'Braki', untested ? '—' : (p.case_gaps || 0) + (p.stale_cases || 0), untested ? 'brak danych' : gaps.length === 2 ? `w tym ${gaps[0]}` : gaps[0] || 'bez braków', gaps.length && !untested ? 'warning' : null, untested ? undefined : gaps.join(', ') || undefined)),
    h('span', { class: 'card-last', 'data-element-id': `${elementId}.recent`, title: last ? `Zamknięte w 7 dni: ${p.closed_last_7_days}. Ostatnio ${dm(last.closed)}: ${last.id} ${last.title}, ${last.commit ? `commit ${last.commit}` : 'bez commitu'}` : null },
      h('span', { class: 'closed7 num' }, icon('done', { size: 12 }), `${p.closed_last_7_days} w 7 dni`), h('span', { class: 'what' }, last ? last.title : 'brak zamkniętych zadań')));
  }

  /* component.product-links: wyjście do działającego produktu; zwykły link, bo okno aplikacji nie otwiera nowych okien skryptem. */
  function productLinks(p, { elementId }) {
    if (!p.links) return null;
    const { app, prototype, error } = p.links;
    const link = (kind, label, href) => h('a', { href, target: '_blank', rel: 'noopener noreferrer', title: href, 'data-element-id': `${elementId}.${kind}`,
      'data-interaction-id': 'interaction.open-product-link' }, icon('external', { size: 12 }), label);
    const missing = [app || p.id === 'proces' ? null : 'aplikacji', prototype ? null : 'prototypu'].filter(Boolean);
    return h('span', { class: 'plinks', 'data-component-id': 'component.product-links', 'data-element-id': elementId, 'data-variant': error ? 'error' : missing.length ? 'partial' : 'ready' },
      app ? link('app', 'Otwórz opublikowaną wersję', app) : null, prototype ? link('prototype', 'Otwórz prototyp', prototype) : null,
      error ? h('span', { class: 'problem', role: 'status' }, `Błędny adres: ${error}`) : missing.length ? h('span', { class: 'none' }, `Brak adresu ${missing.join(' i ')}`) : null);
  }

  /* component.filter-bar */
  function filterBar({ states, counts, selected, query, onToggle, onQuery, elementId }) {
    const chips = states.map((s) => h('button', { class: 'chip', 'aria-pressed': selected.includes(s) ? 'true' : 'false',
      'data-element-id': `${elementId}.${s}`, 'data-interaction-id': 'interaction.toggle-state-filter', onclick: () => onToggle(s) },
    L.states[s], h('span', { class: 'count num' }, counts[s] || 0)));
    return h('div', { class: 'filters', role: 'group', 'aria-label': 'Filtr stanu', 'data-component-id': 'component.filter-bar', 'data-element-id': elementId,
      'data-variant': selected.length ? 'active' : 'default' },
    chips, h('input', { class: 'search', type: 'search', placeholder: 'Szukaj po ID albo tytule', value: query || '', 'aria-label': 'Szukaj zadania',
      'data-element-id': `${elementId}.search`, 'data-interaction-id': 'interaction.search-tasks', oninput: (e) => onQuery(e.target.value) }));
  }

  /* component.data-table */
  function dataTable({ columns, rows, sort, onSort, onRow, rowNavigable, elementId, emptyEl }) {
    const head = h('tr', {}, columns.map((c) => h('th', { class: c.right ? 'r' : null, scope: 'col', 'data-column': c.key,
      'aria-sort': sort && sort.key === c.key ? (sort.dir === 'desc' ? 'descending' : 'ascending') : null },
    h('button', { 'data-element-id': `${elementId}.sort.${c.key}`, 'data-interaction-id': 'interaction.sort-column', onclick: () => onSort(c.key) }, c.label))));
    const body = rows.map((r) => {
      const nav = rowNavigable(r);
      return h('tr', { class: nav ? 'nav' : null, tabindex: nav ? '0' : null, 'data-element-id': `${elementId}.row.${r.id}`,
        'data-interaction-id': nav ? 'interaction.open-task' : null, role: nav ? 'link' : null, 'aria-label': nav ? `Otwórz ${r.id}` : null,
        onclick: nav ? () => onRow(r) : null, onkeydown: nav ? (e) => { if (e.key === 'Enter') onRow(r); } : null },
      columns.map((c) => h('td', { class: c.right ? 'r num' : null, 'data-column': c.key }, c.cell(r))));
    });
    return h('div', { class: 'table-wrap', 'data-component-id': 'component.data-table', 'data-element-id': elementId, 'data-variant': rows.length ? 'default' : 'empty' },
      h('table', { class: 'data' }, h('thead', {}, head), h('tbody', {}, body)), rows.length ? null : emptyEl);
  }

  /* Wspólna geometria osi czasu. */
  function axisScale(start, end) {
    const total = Math.max(1, minutesBetween(start, end));
    return { total, pct: (s) => (minutesBetween(start, s) / total) * 100 };
  }
  function axisTicks(start, end, scale) {
    const step = scale.total <= 90 ? 15 : scale.total <= 240 ? 30 : scale.total <= 720 ? 60 : scale.total <= 2160 ? 180 : scale.total <= 4320 ? 360 : 1440;
    const first = parse(start);
    first.setHours(0, Math.ceil((first.getHours() * 60 + first.getMinutes() + first.getSeconds() / 60) / step) * step, 0, 0);
    const ticks = [];
    for (let d = first; d <= parse(end); d = new Date(d.getTime() + step * 60000)) {
      const s = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
      ticks.push(h('span', { class: 'tl-tick num', style: `left:${scale.pct(s)}%` }, step >= 1440 ? dm(s).slice(0, 5) : hm(s)));
    }
    return h('div', { class: 'tl-axis', 'aria-hidden': 'true' }, ticks);
  }
  function tooltipOn(seg, text) {
    seg.addEventListener('mouseenter', () => {
      const tip = h('div', { class: 'tip', role: 'tooltip' }, text);
      const lane = seg.parentElement; const r = seg.getBoundingClientRect(); const lr = lane.getBoundingClientRect();
      tip.style.left = `${r.left - lr.left + r.width / 2}px`; tip.style.top = '0px';
      lane.append(tip); seg._tip = tip;
    });
    seg.addEventListener('mouseleave', () => { if (seg._tip) seg._tip.remove(); });
  }

  /* component.state-timeline */
  function stateTimeline({ detail, start, end, now, selected, onSelect, elementId }) {
    const scale = axisScale(start, end);
    const events = detail.events || [];
    const lane = h('div', { class: 'tl-lane tall' });
    detail.states.forEach((st, i) => {
      if (st.state === 'closed' || st.state === 'cancelled') return;
      const stEnd = st.end || now;
      const id = `${elementId}.state.${i}`;
      const seg = h('button', { class: `tl-seg st-${st.state} ${st.end ? '' : 'open-end'}`, style: `left:${scale.pct(st.start)}%;width:${scale.pct(stEnd) - scale.pct(st.start)}%;background-color:var(--st-${st.state})`,
        'data-element-id': id, 'data-interaction-id': 'interaction.select-state-segment', 'aria-pressed': selected === id ? 'true' : 'false',
        'aria-label': `${L.states[st.state]}, ${hm(st.start)}–${st.end ? hm(st.end) : 'teraz'}, ${dur(minutesBetween(st.start, stEnd))}`,
        onclick: () => onSelect({ kind: 'state', id, data: st, end: stEnd }) }, h('span', { class: 'lbl' }, h('i', {}), h('span', {}, L.states[st.state]), h('span', {}, `\u00a0· ${dur(minutesBetween(st.start, stEnd))}`)));
      tooltipOn(seg, `${L.states[st.state]} · ${hm(st.start)}–${st.end ? hm(st.end) : 'teraz'} · ${dur(minutesBetween(st.start, stEnd))}`);
      lane.append(seg);
    });
    events.filter((e) => e.type === 'question_user').forEach((e) => {
      lane.append(h('div', { class: 'tl-wait', style: `left:${scale.pct(e.at)}%;width:${scale.pct(e.end) - scale.pct(e.at)}%`, title: 'czekanie na Tomasza' }));
    });
    events.filter((e) => e.type === 'return').forEach((e) => lane.append(h('div', { class: 'tl-mark', style: `left:${scale.pct(e.at)}%` })));
    const isOpen = !detail.states[detail.states.length - 1].end && !['closed', 'cancelled'].includes(detail.states[detail.states.length - 1].state);
    if (isOpen) lane.append(h('div', { class: 'tl-now', style: `left:${scale.pct(now)}%` }, h('span', {}, 'teraz')));
    return h('div', { class: 'tl', 'data-component-id': 'component.state-timeline', 'data-element-id': elementId, 'data-variant': isOpen ? 'in-progress' : 'closed' },
      h('div', { class: 'tl-grid' }, h('span', { class: 'tl-lane-label' }, 'Stan'), lane, h('span', {}), axisTicks(start, end, scale)),
      h('div', { class: 'tl-legend' }, ['open', 'implementing', 'awaiting_verification', ...['planning', 'awaiting_plan_approval', 'suspended'].filter((s) => detail.states.some((x) => x.state === s))]
        .map((s) => h('span', {}, h('i', { class: 'sw', style: `background:var(--st-${s})` }), L.states[s])),
        h('span', {}, h('i', { class: 'sw wait' }), 'czekanie na Tomasza'), h('span', {}, h('i', { class: 'sw mark' }), 'zwrot do poprawy')));
  }

  /* component.work-timeline */
  const CATS = ['implementation', 'tests', 'test_run', 'process', 'analysis'];
  function workTimeline({ detail, start, end, now, selected, onSelect, elementId, cursorAt }) {
    const scale = axisScale(start, end);
    const actors = ['lead', 'executor', 'reviewer', 'other'].filter((a) => detail.segments.some((s) => s.actor === a));
    const rows = [];
    actors.forEach((a) => {
      const lane = h('div', { class: 'tl-lane' });
      detail.segments.forEach((s, i) => {
        if (s.actor !== a) return;
        const id = `${elementId}.segment.${i}`;
        const m = minutesBetween(s.start, s.end);
        const seg = h('button', { class: 'tl-seg', style: `left:${scale.pct(s.start)}%;width:${scale.pct(s.end) - scale.pct(s.start)}%;background-color:var(--cat-${s.category})`,
          'data-element-id': id, 'data-interaction-id': 'interaction.select-work-segment', 'aria-pressed': selected === id ? 'true' : 'false',
          'aria-label': `${L.actors[a]}, ${L.categories[s.category]}, ${hm(s.start)}–${hm(s.end)}, ${dur(m)}`,
          onclick: () => onSelect({ kind: 'segment', id, data: s }) });
        tooltipOn(seg, `${L.actors[a]} · ${L.categories[s.category]} · ${hm(s.start)}–${hm(s.end)} · ${dur(m)}`);
        lane.append(seg);
      });
      if (cursorAt) lane.append(h('div', { class: 'tl-cursor', style: `left:${scale.pct(cursorAt)}%` }));
      if (detail.states[detail.states.length - 1].end === null && !['closed', 'cancelled'].includes(detail.states[detail.states.length - 1].state)) lane.append(h('div', { class: 'tl-now', style: `left:${scale.pct(now)}%` }));
      rows.push(h('span', { class: 'tl-lane-label' }, L.actors[a]), lane);
    });
    return h('div', { class: 'tl', 'data-component-id': 'component.work-timeline', 'data-element-id': elementId },
      h('div', { class: 'tl-grid' }, rows, h('span', {}), axisTicks(start, end, scale)),
      h('div', { class: 'tl-legend' }, CATS.map((c) => h('span', {}, h('i', { class: 'sw', style: `background:var(--cat-${c})` }), L.categories[c])),
        h('span', {}, h('i', { class: 'sw', style: 'background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--hair)' }), 'bez pracy (między turami)')));
  }

  /* component.category-breakdown */
  function categoryBreakdown({ detail, elementId }) {
    const sums = Object.fromEntries(CATS.map((c) => [c, 0]));
    if (detail.work_totals) CATS.forEach((c) => { sums[c] = Math.round((detail.work_totals[c] || 0) / 60); }); // dane procesu: sumy w sekundach
    else detail.segments.forEach((s) => { sums[s.category] += minutesBetween(s.start, s.end); });
    const total = Object.values(sums).reduce((a, b) => a + b, 0);
    const bar = h('div', { class: 'bd-bar', role: 'img', 'aria-label': 'Podział czasu pracy na kategorie' },
      CATS.filter((c) => sums[c]).map((c) => h('div', { style: `flex:${sums[c]};background:var(--cat-${c})`, title: `${L.categories[c]}: ${dur(sums[c])}` })));
    const rows = CATS.map((c) => h('tr', {}, h('td', {}, h('span', { style: 'display:inline-flex;gap:8px;align-items:center' }, h('i', { class: 'sw', style: `background:var(--cat-${c})` }), L.categories[c])),
      h('td', { class: 'r num' }, dur(sums[c])), h('td', { class: 'r num muted' }, total ? `${Math.round((sums[c] / total) * 100)}%` : '—')));
    return h('div', { 'data-component-id': 'component.category-breakdown', 'data-element-id': elementId }, bar,
      h('table', { class: 'bd' }, h('tbody', {}, rows),
        h('tfoot', {}, h('tr', {}, h('td', {}, 'Suma pracy aktorów'), h('td', { class: 'r num' }, dur(total)), h('td', { class: 'r num' }, '100%')))));
  }

  /* component.event-list */
  const EVENT_ICON = { question_user: 'question', question_lead: 'question', test_run: 'gates', closed: 'done', resumed: 'started' };
  const eventIcon = (type) => { const name = EVENT_ICON[type] || type; return icon(hasIcon(name) ? name : 'event', { size: 12 }); };
  function eventList({ events, selected, onSelect, elementId }) {
    return h('ul', { class: 'events', 'data-component-id': 'component.event-list', 'data-element-id': elementId },
      events.map((e) => {
        const id = `${elementId}.event.${e.id}`;
        return h('li', {}, h('button', { class: 'ev', 'aria-pressed': selected === id ? 'true' : 'false', 'data-element-id': id,
          'data-interaction-id': 'interaction.select-event', onclick: () => onSelect({ kind: 'event', id, data: e }) },
        h('span', { class: 't num' }, hm(e.at)), h('span', { class: `ev-ico ${e.type}` }, eventIcon(e.type)),
        h('span', {}, h('div', { class: 'ttl' }, e.title), h('div', { class: 'who' }, L.actors[e.actor])),
        e.result ? resultBadge(e.result, `${id}.result`) : h('span', {})));
      }));
  }

  /* component.commit-list: commity zadania z plikami; plik to przycisk podglądu zmian, który rozwija się pod nim (drugi klik zamyka). */
  function commitList({ commits, selected, onSelect, renderSelected, elementId }) {
    if (!commits.length) return emptyState({ title: 'Brak commitów', body: 'Żaden commit repozytorium nie ma w wiadomości ID tego zadania.', elementId: `${elementId}.empty` });
    const counts = (a, r, binary) => binary ? h('span', { class: 'muted' }, 'binarny')
      : h('span', { class: 'delta num' }, h('span', { class: 'plus' }, `+${a}`), h('span', { class: 'minus' }, `−${r}`));
    return h('div', { class: 'commits', 'data-component-id': 'component.commit-list', 'data-element-id': elementId },
      commits.map((c) => h('div', { class: 'commit', 'data-element-id': `${elementId}.commit.${c.short}` },
        h('div', { class: 'commit-head' }, h('span', { class: 'mono hash' }, c.short), h('span', { class: 'commit-title', title: c.title }, c.title),
          h('span', { class: 'muted num nowrap' }, dm(c.date)), counts(c.added, c.removed, false)),
        h('ul', { class: 'commit-files' }, c.files.map((f) => {
          const id = `${elementId}.commit.${c.short}.file.${f.path}`;
          const on = selected && selected.commit === c.short && selected.file === f.path;
          const total = (f.added || 0) + (f.removed || 0);
          return h('li', {}, h('button', { class: 'commit-file', 'aria-pressed': on ? 'true' : 'false', 'data-element-id': id,
            'data-interaction-id': 'interaction.open-diff', onclick: () => onSelect(on ? null : { commit: c.short, file: f.path }) },
          h('span', { class: 'mono path', title: f.path }, f.path),
          f.secret ? h('span', { class: 'tag' }, 'sekret') : h('span', {}),
          counts(f.added, f.removed, f.binary),
          h('span', { class: 'delta-bar', 'aria-hidden': 'true' }, total ? [h('i', { class: 'plus', style: `flex:${f.added}` }), h('i', { class: 'minus', style: `flex:${f.removed}` })] : null)),
          on && renderSelected ? renderSelected() : null);
        })))));
  }

  /* component.diff-view: zmiany jednego pliku (dodane, usunięte, kontekst, nagłówki fragmentów). */
  function diffView({ state, data, error, target, onClose, onRetry, elementId }) {
    const head = h('div', { class: 'diff-head' }, h('span', { class: 'mono path' }, target.file), h('span', { class: 'mono muted' }, target.commit),
      data && !data.binary ? h('span', { class: 'delta num' }, h('span', { class: 'plus' }, `+${data.added}`), h('span', { class: 'minus' }, `−${data.removed}`)) : null,
      h('span', { class: 'spacer' }), h('button', { class: 'close-x', 'aria-label': 'Zamknij podgląd zmian', 'data-element-id': `${elementId}.close`,
        'data-interaction-id': 'interaction.close-diff', onclick: onClose }, '✕'));
    let body, variant = state;
    if (state === 'loading') body = h('div', { class: 'diff-note muted' }, 'Wczytuję zmiany…');
    else if (state === 'error') body = h('div', { class: 'diff-note' }, h('span', {}, `Nie udało się wczytać zmian: ${error}`),
      h('button', { class: 'btn', 'data-element-id': `${elementId}.retry`, 'data-interaction-id': 'interaction.retry-diff', onclick: onRetry }, 'Ponów'));
    else if (data.secret) { variant = 'secret'; body = h('div', { class: 'diff-note muted' }, 'Plik o nazwie jak sekret: treść zmian ukryta, widać tylko liczby linii.'); }
    else if (data.binary) { variant = 'binary'; body = h('div', { class: 'diff-note muted' }, 'Plik binarny: bez podglądu treści.'); }
    else {
      variant = data.truncated ? 'truncated' : 'ready';
      body = [h('div', { class: 'diff-scroll' }, h('table', { class: 'diff' }, h('tbody', {}, data.lines.map((l) => l.kind === 'hunk'
        ? h('tr', { class: 'hunk' }, h('td', { colspan: '3' }, l.text))
        : h('tr', { class: l.kind }, h('td', { class: 'ln num' }, l.old === null ? '' : String(l.old)), h('td', { class: 'ln num' }, l.new === null ? '' : String(l.new)),
          h('td', { class: 'code mono' }, h('span', { class: 'sign', 'aria-hidden': 'true' }, l.kind === 'add' ? '+' : l.kind === 'del' ? '−' : ' '), l.text)))))),
        data.truncated ? h('div', { class: 'diff-note muted', 'data-element-id': `${elementId}.truncated` }, `Przycięto: pokazano ${data.lines.length} z ${data.total_lines} linii.`) : null];
    }
    return h('section', { class: 'diff-view', 'aria-label': `Zmiany ${target.file}`, 'data-component-id': 'component.diff-view', 'data-element-id': elementId, 'data-variant': variant }, head, body);
  }

  /* component.detail-panel */
  function detailPanel({ selection, onClose, elementId, onOpenTask }) {
    const s = selection; let title, rows;
    if (s.kind === 'segment') {
      const d = s.data;
      title = `${L.actors[d.actor]}: ${L.categories[d.category]}`;
      rows = [['Początek', dm(d.start)], ['Koniec', dm(d.end)], ['Czas', d.seconds !== undefined ? durS(d.seconds) : dur(minutesBetween(d.start, d.end))], ['Kategoria', h('span', { style: 'display:inline-flex;gap:6px;align-items:center' }, h('i', { class: 'sw', style: `background:var(--cat-${d.category})` }), L.categories[d.category])],
        ['Wywołania narzędzi', String(d.tool_calls)], ['Pliki', d.files.length ? h('ul', { class: 'files mono' }, d.files.map((f) => h('li', {}, f))) : h('span', { class: 'muted' }, 'bez plików')]];
    } else if (s.kind === 'state') {
      const d = s.data;
      title = `Stan: ${L.states[d.state]}`;
      rows = [['Początek', dm(d.start)], ['Koniec', d.end ? dm(d.end) : 'trwa'], ['Czas', dur(minutesBetween(d.start, s.end))], ['Wejście', d.reason]];
    } else if (s.kind === 'event') {
      const d = s.data;
      title = d.title;
      rows = [['Czas', d.end ? `${dm(d.at)}–${hm(d.end)} (${dur(minutesBetween(d.at, d.end))})` : dm(d.at)], ['Aktor', L.actors[d.actor]], ['Szczegóły', d.detail]];
      if (d.gate) rows.push(['Bramka', h('span', { class: 'mono' }, d.gate)], ['Przyczyna', h('span', { class: 'mono' }, d.cause)]);
      if (d.result) rows.push(['Wynik', resultBadge(d.result, `${elementId}.result`)]);
    } else {
      const d = s.data;
      const text = (t) => h('div', { class: 'long' }, paragraphs(t || '—'));
      title = `Test ${d.id}`;
      rows = [['Wynik', resultBadge(d.result, `${elementId}.result`, d.ran ? dm(d.ran) : null)], ['Robi', text(d.action)], ['Oczekuje', text(d.expected)], ['Warunki', text(d.input)],
        ['Pokrywa', h('span', { class: 'mono' }, d.covers.join(', '))], ['Poziom', level(d.level)], ['Plik', d.file ? h('span', { class: 'mono' }, d.file) : h('span', { class: 'muted' }, 'bez pliku')]];
      if (d.planned) rows.push(['Zadanie', h('a', { class: 'link mono', 'data-element-id': `${elementId}.task-link`, 'data-interaction-id': 'interaction.open-task', onclick: () => onOpenTask(d.planned), role: 'link', tabindex: '0' }, d.planned)]);
      if (d.entry) rows.push(['Wpis katalogu', h('span', { class: 'mono' }, d.entry)]);
    }
    return h('aside', { class: 'detail', 'aria-label': 'Szczegóły', 'data-component-id': 'component.detail-panel', 'data-element-id': elementId, 'data-variant': s.kind },
      h('div', { class: 'detail-head' }, h('h3', {}, title), h('button', { class: 'close-x', 'aria-label': 'Zamknij szczegóły', 'data-element-id': `${elementId}.close`,
        'data-interaction-id': 'interaction.close-detail', onclick: onClose }, '✕')),
      h('dl', {}, rows.map(([k, v]) => [h('dt', {}, k), h('dd', {}, v)])));
  }

  /* ---- Wymagania: karta, kryterium, test, filtr i spis. Wyniki, skróty i liczniki liczy komenda danych. ---- */
  const RESULT_ORDER = ['fail', 'stale', 'not_run', 'no_test', 'planned', 'manual', 'pass'];
  const ATTENTION = ['fail', 'stale', 'not_run', 'no_test'];
  const plural = (n, one, few, many) => n === 1 ? one : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? few : many;
  const RESULT_FORMS = { pass: ['zielony', 'zielone', 'zielonych'], fail: ['czerwony', 'czerwone', 'czerwonych'], stale: ['nieaktualny', 'nieaktualne', 'nieaktualnych'],
    not_run: ['nieuruchomiony', 'nieuruchomione', 'nieuruchomionych'], no_test: ['brakujący', 'brakujące', 'brakujących'], planned: ['zaplanowany', 'zaplanowane', 'zaplanowanych'],
    manual: ['ręczny', 'ręczne', 'ręcznych'], running: ['w toku', 'w toku', 'w toku'] };
  const present = (counts) => RESULT_ORDER.filter((k) => counts[k]);

  /* „4 testy: 1 czerwony, 3 zielone”; jeden wynik: „4 testy, wszystkie zielone”. */
  function countsText(counts) {
    const kinds = present(counts), n = kinds.reduce((sum, k) => sum + counts[k], 0);
    const total = `${n} ${plural(n, 'test', 'testy', 'testów')}`;
    if (!n) return 'bez testów';
    if (kinds.length === 1) return n === 1 ? `${total}, ${RESULT_FORMS[kinds[0]][0]}` : `${total}, ${plural(n, '', 'wszystkie', 'wszystkie')} ${RESULT_FORMS[kinds[0]][1]}`;
    return `${total}: ${kinds.map((k) => `${counts[k]} ${plural(counts[k], ...RESULT_FORMS[k])}`).join(', ')}`;
  }

  /* component.test-summary: wynik testów słowami i ikoną najgorszego wyniku. */
  function testSummary({ counts, result, planned, elementId }) {
    const text = present(counts).length ? countsText(counts) : planned ? `test zaplanowany w ${planned}` : 'brak testu';
    return h('span', { class: `result summary ${result}`, 'data-component-id': 'component.test-summary', 'data-element-id': elementId, 'data-variant': result },
      h('span', { class: 'ico' }, icon(result, { size: 12 })), text);
  }

  /* component.coverage-bar: udział wyników testów wymagania (każdy test raz). */
  function coverageBar({ counts, elementId }) {
    return h('div', { class: 'coverage', role: 'img', 'aria-label': countsText(counts), 'data-component-id': 'component.coverage-bar', 'data-element-id': elementId },
      ['pass', 'manual', 'planned', 'no_test', 'not_run', 'stale', 'fail'].filter((k) => counts[k]).map((k) => h('i', { class: k, style: `flex:${counts[k]}` })));
  }

  /* Podświetlone trafienia; tekst zawsze przez textContent. */
  function marked(text, query) {
    if (!query) return [text];
    const low = text.toLowerCase(), out = [];
    let at = 0;
    for (let i = low.indexOf(query); i >= 0; i = low.indexOf(query, at)) {
      if (i > at) out.push(text.slice(at, i));
      out.push(h('mark', {}, text.slice(i, i + query.length)));
      at = i + query.length;
    }
    if (at < text.length) out.push(text.slice(at));
    return out;
  }
  /* Skrót albo, gdy trafienie jest dalej w tekście, fragment wokół trafienia. */
  function shortened(short, full, query) {
    if (!query || short.toLowerCase().includes(query)) return marked(short, query);
    const i = full.toLowerCase().indexOf(query);
    if (i < 0) return [short];
    const from = i > 70 ? full.indexOf(' ', i - 70) + 1 : 0, start = from > 0 && from <= i ? from : Math.max(0, i - 70);
    const stop = i + query.length + 100, end = stop < full.length ? Math.max(full.lastIndexOf(' ', stop), i + query.length) : full.length;
    return [start ? '… ' : '', ...marked(full.slice(start, end), query), end < full.length ? ' …' : ''];
  }
  /* Długi tekst w akapitach po kilka zdań, bez łamania w środku nawiasu; słowa bez zmian. */
  function paragraphs(text, query) {
    const out = [], inside = (t) => t.length < 1200 && t.split('(').length > t.split(')').length;
    for (const part of text.split(/(?<=[.;])\s+(?=[„(]?[A-ZĄĆĘŁŃÓŚŹŻ])/)) {
      if (out.length && (out[out.length - 1].length < 260 || inside(out[out.length - 1]))) out[out.length - 1] += ` ${part}`; else out.push(part);
    }
    return out.map((t) => h('p', {}, marked(t, query)));
  }

  /* component.test-case: co test robi i czego oczekuje; ID, poziom i plik drugorzędnie. */
  function testCase(k, { selected, onSelect, also, query, elementId }) {
    const inInput = query && ![k.action, k.expected].some((t) => t.toLowerCase().includes(query)) && k.input.toLowerCase().includes(query);
    return h('button', { class: `tcase ${k.result}`, 'aria-pressed': selected ? 'true' : 'false', 'data-component-id': 'component.test-case', 'data-element-id': elementId,
      'data-variant': k.result, 'data-interaction-id': 'interaction.select-test-case', onclick: onSelect },
    resultBadge(k.result, `${elementId}.result`),
    h('span', { class: 'say' },
      h('span', { class: 'line' }, h('b', {}, 'Robi'), h('span', {}, shortened(k.action_excerpt, k.action, query))),
      h('span', { class: 'line' }, h('b', {}, 'Oczekuje'), h('span', {}, shortened(k.expected_excerpt, k.expected, query))),
      inInput ? h('span', { class: 'line' }, h('b', {}, 'Warunki'), h('span', {}, shortened('', k.input, query))) : null,
      h('span', { class: 'meta' }, h('span', { class: 'mono' }, marked(k.id, query)), h('span', {}, level(k.level)), k.file ? h('span', { class: 'mono file' }, marked(k.file, query)) : null,
        k.ran ? h('span', { class: 'num' }, dm(k.ran)) : null, k.planned ? h('span', {}, `zaplanowany w ${k.planned}`) : null,
        also.length ? h('span', {}, `pokrywa też ${also.join(', ')}`) : null)));
  }

  /* component.criterion-row: zwinięte pokazuje skrót i wynik testów, otwarte pełny tekst i testy.
     Bez onToggle (ekran wymagania) jest zawsze otwarte. */
  function criterionRow(c, { tests, hidden, open, onToggle, onSelect, selectedId, caseId, query, elementId }) {
    const head = [h('span', { class: 'chev', 'aria-hidden': 'true' }, onToggle ? '›' : ''), h('span', { class: 'mono' }, marked(c.id, query)),
      open ? h('span', { class: 'muted' }, onToggle ? 'Zwiń kryterium' : 'Kryterium') : h('span', { class: 'text' }, shortened(c.excerpt, c.text, query)),
      testSummary({ counts: c.counts, result: c.result, planned: c.planned, elementId: `${elementId}.result` })];
    const ordered = tests.slice().sort((a, b) => RESULT_ORDER.indexOf(a.result) - RESULT_ORDER.indexOf(b.result));
    return h('section', { class: `criterion ${c.result}`, 'aria-label': `Kryterium ${c.id}`, 'data-component-id': 'component.criterion-row', 'data-element-id': elementId,
      'data-variant': open ? 'open' : 'closed' },
    onToggle ? h('button', { class: 'criterion-head', 'aria-expanded': open ? 'true' : 'false', 'data-element-id': `${elementId}.toggle`, 'data-interaction-id': 'interaction.toggle-criterion', onclick: onToggle }, head)
      : h('div', { class: 'criterion-head' }, head),
    open ? h('div', { class: 'criterion-body' }, h('div', { class: 'criterion-text' }, paragraphs(c.text, query)),
      ordered.length ? h('div', { class: 'tcases' }, ordered.map((k) => { const id = caseId(k, c); return testCase(k, { selected: selectedId === id, onSelect: () => onSelect(k, id), query, elementId: id,
        also: k.covers.filter((x) => x !== c.id) }); }))
        : hidden ? null : h('div', { class: 'no-tests', 'data-element-id': `${elementId}.empty` }, c.planned ? `Test tego kryterium doda zadanie ${c.planned}.` : 'Kryterium nie ma testu ani zadania, które go doda.'),
      hidden ? h('div', { class: 'no-tests' }, `Ukryto ${hidden} ${plural(hidden, 'test', 'testy', 'testów')} bez szukanego tekstu.`) : null) : null);
  }

  /* component.module-list: moduły testów procesu powiązane z wymaganiem albo narzędziowe (z powodem); najgorszy wynik pierwszy. */
  const MODULE_ORDER = ['fail', 'unknown', 'pass'];
  const worst = (modules) => MODULE_ORDER.find((k) => modules.some((m) => m.result === k));
  function moduleSummary(modules, elementId) {
    const base = { 'data-element-id': elementId, 'data-component-id': 'component.module-summary' };
    if (!modules.length) return h('span', { ...base, class: 'muted', 'data-variant': 'none' }, 'bez testów skryptowych');
    const w = worst(modules), n = modules.filter((m) => m.result === w).length, count = `${modules.length} ${plural(modules.length, 'moduł', 'moduły', 'modułów')}`;
    const note = w === 'pass' ? (n === 1 ? 'zielony' : 'wszystkie zielone') : w === 'fail' ? `${n} ${plural(n, 'czerwony', 'czerwone', 'czerwonych')}` : 'wynik nieznany';
    return h('span', { ...base, class: `result summary ${w}`, 'data-variant': w }, h('span', { class: 'ico' }, icon(w === 'unknown' ? 'question' : w, { size: 12 })), `Powiązane moduły testów: ${count}, ${note}`);
  }
  function moduleList({ modules, title, note, elementId }) {
    const ordered = modules.slice().sort((a, b) => MODULE_ORDER.indexOf(a.result) - MODULE_ORDER.indexOf(b.result));
    return h('section', { class: 'panel modules', 'aria-label': title, 'data-component-id': 'component.module-list', 'data-element-id': elementId, 'data-variant': modules.length ? worst(modules) : 'none' },
      h('h2', {}, title, modules.length ? h('span', { class: 'count num' }, modules.length) : null), note ? h('p', { class: 'muted' }, note) : null,
      modules.length ? h('ul', {}, ordered.map((m) => h('li', { 'data-element-id': `${elementId}.${m.module}` }, resultBadge(m.result, `${elementId}.${m.module}.result`),
        h('div', { class: 'what' }, m.checks, m.tool ? h('div', { class: 'muted' }, m.tool) : null), h('span', { class: 'mono muted' }, m.module)))) : h('div', { class: 'muted' }, 'bez testów skryptowych'));
  }

  /* component.requirement-card: wymaganie zawsze otwarte; rozwija się tylko kryterium. */
  function requirementCard(r, { rows, onOpen, query, elementId }) {
    const cases = present(r.counts).length > 0;
    return h('article', { class: 'rcard', 'aria-label': `${r.id} ${r.title}`, 'data-component-id': 'component.requirement-card', 'data-element-id': elementId, 'data-variant': r.kind },
      h('header', { class: 'rcard-head' }, h('span', { class: 'mono' }, r.id), h('h2', {}, marked(r.title, query)), r.kind === 'standing' ? h('span', { class: 'tag' }, 'stałe') : null,
        r.status ? h('span', { class: 'tag', 'data-element-id': `${elementId}.status` }, `stan: ${r.status}`) : null,
        h('span', { class: 'grow' }), cases ? h('span', { class: 'muted num' }, countsText(r.counts)) : null,
        h('button', { class: 'btn', 'data-element-id': `${elementId}.open`, 'data-interaction-id': 'interaction.open-requirement', onclick: onOpen }, 'Otwórz wymaganie')),
      cases ? coverageBar({ counts: r.counts, elementId: `${elementId}.coverage` }) : null,
      r.description ? h('p', { class: 'rcard-text' }, marked(r.description, query)) : null,
      r.modules ? h('div', { class: 'rcard-modules' }, moduleSummary(r.modules, `${elementId}.modules`)) : null,
      rows.length ? h('div', { class: 'criteria' }, rows) : null);
  }

  /* component.requirement-filter: grupy kryteriów z liczbami, przełącznik testów i wyszukiwanie po pełnych tekstach. */
  function requirementFilter({ groups, active, onGroup, showTests, onShowTests, query, onQuery, elementId }) {
    return h('div', { class: 'filters', role: 'group', 'aria-label': 'Filtr kryteriów', 'data-component-id': 'component.requirement-filter', 'data-element-id': elementId, 'data-variant': active },
      groups.map((g) => h('button', { class: 'chip', 'aria-pressed': g.id === active ? 'true' : 'false', 'data-element-id': `${elementId}.${g.id}`, 'data-interaction-id': 'interaction.filter-criteria', onclick: () => onGroup(g.id) },
        g.label, h('span', { class: 'count num' }, g.count))),
      h('input', { class: 'search wide', type: 'search', placeholder: groups.length ? 'Szukaj w opisach i testach' : 'Szukaj w opisach', value: query, 'aria-label': 'Szukaj w wymaganiach',
        'data-element-id': `${elementId}.search`, 'data-interaction-id': 'interaction.search-requirements', oninput: (e) => onQuery(e.target.value) }),
      onShowTests ? h('button', { class: 'btn', 'aria-pressed': showTests ? 'true' : 'false', 'data-element-id': `${elementId}.show-tests`, 'data-interaction-id': 'interaction.toggle-all-tests', onclick: onShowTests },
        showTests ? 'Zwiń testy' : 'Pokaż wszystkie testy') : null);
  }

  /* component.requirement-index: spis przewijający do karty; liczba kryteriów wymagających uwagi. */
  function requirementIndex({ items, onJump, elementId }) {
    return h('nav', { class: 'rindex', 'aria-label': 'Spis wymagań', 'data-component-id': 'component.requirement-index', 'data-element-id': elementId },
      items.map((r) => { const red = r.criteria.filter((c) => c.result === 'fail').length, due = r.criteria.filter((c) => ATTENTION.includes(c.result)).length;
        return h('button', { 'data-requirement': r.id, 'data-element-id': `${elementId}.${r.id}`, 'data-interaction-id': 'interaction.jump-to-requirement', onclick: () => onJump(r.id) },
          h('span', { class: 'mono' }, r.id), h('span', { class: 'name', title: r.title }, r.title),
          due ? h('span', { class: `due num ${red ? 'fail' : 'stale'}`, title: red ? 'kryteria z czerwonym testem' : 'kryteria wymagające uwagi' }, red || due) : null); }));
  }

  /* component.empty-state */
  function emptyState({ title, body, elementId, action }) {
    return h('div', { class: 'empty', 'data-component-id': 'component.empty-state', 'data-element-id': elementId }, h('div', { class: 'big' }, title), h('div', {}, body), action ? h('div', { style: 'margin-top:14px' }, action) : null);
  }

  /* component.error-banner */
  function errorBanner({ refreshedAt, onRetry, elementId, status }) {
    return h('div', { class: 'banner', role: 'alert', 'data-component-id': 'component.error-banner', 'data-element-id': elementId, 'data-variant': status || 'default' },
      h('span', { class: 'ico', 'aria-hidden': 'true' }, '!'),
      h('span', { class: 'txt' }, h('b', {}, 'Nie udało się odświeżyć danych'), `Komenda process nie odpowiedziała. Pokazujemy dane z ${hm(refreshedAt)}.`),
      h('button', { class: 'btn', 'data-element-id': `${elementId}.retry`, 'data-interaction-id': 'interaction.retry-refresh', onclick: onRetry, disabled: status === 'retrying' }, status === 'retrying' ? 'Ponawiam…' : 'Ponów'));
  }

  /* Przerysowanie bez utraty miejsca czytania: element `anchor` (albo przewinięcie) zostaje na tej samej wysokości,
     a pole, w którym użytkownik pisze, zachowuje kursor. */
  const scroller = (root) => root.querySelector('.shell-content.with-panel > .scroll') || root.querySelector('.shell-content');
  function keepPlace(root, draw, anchor) {
    const find = () => anchor && root.querySelector(`[data-element-id="${CSS.escape(anchor)}"]`);
    const before = scroller(root), top = before ? before.scrollTop : 0, el = find(), y = el ? el.getBoundingClientRect().top : null;
    const active = document.activeElement, field = active && active.matches('input[data-element-id]') ? [active.dataset.elementId, active.selectionStart, active.selectionEnd] : null;
    draw();
    const input = field && root.querySelector(`[data-element-id="${CSS.escape(field[0])}"]`);
    if (input) { input.focus({ preventScroll: true }); input.setSelectionRange(field[1], field[2]); }
    const after = scroller(root);
    if (!after) return;
    after.scrollTop = top;
    if (y !== null && find()) after.scrollTop += find().getBoundingClientRect().top - y;
  }

  /* component.app-shell */
  function appShell({ products, currentProduct, crumbs, tabs, refresh, banner, content, panel, onProduct, onHome, onScroll }) {
    const nav = h('nav', { class: 'shell-nav', 'aria-label': 'Produkty' },
      h('div', { class: 'shell-brand' }, 'Dyspozytornia Fabryk', h('small', {}, 'Software Factory')),
      h('button', { class: 'nav-item', 'data-element-id': 'element.nav.overview', 'data-interaction-id': 'interaction.open-overview', 'aria-current': currentProduct ? null : 'page', onclick: onHome }, h('span', { class: 'name' }, 'Fabryki')),
      h('div', { class: 'shell-section' }, 'Produkty'),
      products.map((p) => navItem(p, { current: currentProduct === p.id, elementId: `element.nav.product.${p.id}`, onSelect: () => onProduct(p.id) })));
    const top = h('header', { class: 'shell-top' }, h('div', { class: 'shell-crumbs' }, crumbs), tabs ? h('div', { class: 'shell-tabs', role: 'tablist' }, tabs) : null, h('div', { class: 'shell-spacer' }), refresh);
    const main = h('main', { class: `shell-content ${panel ? 'with-panel' : ''}`, onscroll: panel ? null : onScroll }, panel ? [h('div', { class: 'scroll' }, banner, content), panel] : [banner, content]);
    return h('div', { class: 'shell', 'data-component-id': 'component.app-shell', 'data-element-id': 'element.app-shell' }, nav, h('div', { class: 'shell-main' }, top, main));
  }

  window.CC = { commitList, diffView, h, dur, durS, hm, dm, minutesBetween, labels: L, stateBadge, resultBadge, signal, navItem, refreshStatus, metric, productCard, productLinks, lineRow, lineList, productionLine, stationTrack, signalTower, icon, passedOf, filterBar, dataTable,
    stateTimeline, workTimeline, categoryBreakdown, eventList, detailPanel, testSummary, coverageBar, testCase, criterionRow, requirementCard, moduleList, requirementFilter, requirementIndex, ATTENTION, RESULT_ORDER, plural, resultForms: RESULT_FORMS, keepPlace,
    emptyState, errorBanner, appShell };
})();
