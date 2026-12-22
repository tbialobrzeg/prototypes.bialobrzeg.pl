/* Komponenty centrum dowodzenia. Każdy komponent jest rysowany tu raz; katalog i ekrany wywołują te same funkcje.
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
    results: { pass: 'zielony', fail: 'czerwony', not_run: 'nieuruchomiony', stale: 'nieaktualny', no_test: 'bez testu', planned: 'zaplanowany', running: 'w toku', manual: 'ręczny' },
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
  const RESULT_ICON = { pass: '✓', fail: '✕', stale: '!', no_test: '–', not_run: '○', planned: '◷', running: '↻', manual: '✎' };
  function resultBadge(result, elementId, extra) {
    return h('span', { class: `result ${result}`, 'data-component-id': 'component.test-result-badge', 'data-element-id': elementId,
      'data-variant': result }, h('span', { class: 'ico', 'aria-hidden': 'true' }, RESULT_ICON[result]), L.results[result],
      extra ? h('span', { class: 'when num' }, extra) : null);
  }

  const SIGNAL = { good: ['✓', 'w porządku'], warning: ['!', 'wymaga uwagi'], critical: ['✕', 'czerwone'] };
  function signal(kind) {
    return h('span', { class: `signal ${kind}`, role: 'img', 'aria-label': SIGNAL[kind][1] }, SIGNAL[kind][0]);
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
        disabled: status === 'busy', onclick: onRefresh }, h('span', { class: 'spin', 'aria-hidden': 'true' }), 'Odśwież'));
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

  /* component.product-card */
  function productCard(p, { elementId, onOpen, now }) {
    const run = p.last_full_run;
    const active = p.active_task
      ? h('div', { class: 'card-active' }, h('span', { class: 'label' }, 'W toku'),
        h('div', { class: 'row' }, h('span', { class: 'mono' }, p.active_task.id), stateBadge(p.active_task.state, `${elementId}.active-state`),
          h('span', { class: 'elapsed num', 'data-element-id': `${elementId}.elapsed` }, p.active_task.started ? `trwa ${dur(minutesBetween(p.active_task.started, now))}` : 'bez startu')),
        h('span', { class: 'title' }, p.active_task.title),
        p.active_task.started ? stateTimeline({ detail: { states: p.active_task.states.filter((x) => x.state !== 'open') }, start: p.active_task.started, end: now, now, compact: true, elementId: `${elementId}.phases` }) : null)
      : h('div', { class: 'card-active none' }, h('span', { class: 'label' }, 'W toku'), 'Brak zadania w toku');
    return h('button', { class: 'card', 'data-component-id': 'component.product-card', 'data-element-id': elementId,
      'data-variant': p.active_task ? 'with-active' : 'idle', 'data-interaction-id': 'interaction.open-product', onclick: onOpen,
      'aria-label': `${p.name}: otwórz zadania` },
    h('div', { class: 'card-head' }, signal(p.signal), h('h3', {}, p.name),
      run ? resultBadge(run.result, `${elementId}.last-run`, dm(run.at)) : h('span', { class: 'result none muted', 'data-element-id': `${elementId}.last-run`, 'data-variant': 'none' }, 'bez pełnego przebiegu')),
    h('div', { class: 'metrics' },
      metric({ value: p.open_tasks, label: 'otwarte', elementId: `${elementId}.open` }),
      metric({ value: p.closed_last_7_days, label: 'zamknięte w 7 dni', elementId: `${elementId}.closed7` }),
      run ? metric({ value: `${run.passed}/${run.passed + run.failed}`, label: 'testy zielone', tone: run.failed ? 'critical' : null, elementId: `${elementId}.tests` })
        : metric({ value: '—', label: 'testy zielone', elementId: `${elementId}.tests` }),
      'stale_cases' in p
        ? metric({ value: `${p.case_gaps} / ${p.stale_cases}`, label: 'bez testu / nieaktualne', tone: p.case_gaps || p.stale_cases ? 'warning' : null, elementId: `${elementId}.gaps` })
        : metric({ value: p.case_gaps, label: 'przypadki bez testu', tone: p.case_gaps ? 'warning' : null, elementId: `${elementId}.gaps` })),
    active);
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
    const head = h('tr', {}, columns.map((c) => h('th', { class: c.right ? 'r' : null, scope: 'col',
      'aria-sort': sort && sort.key === c.key ? (sort.dir === 'desc' ? 'descending' : 'ascending') : null },
    h('button', { 'data-element-id': `${elementId}.sort.${c.key}`, 'data-interaction-id': 'interaction.sort-column', onclick: () => onSort(c.key) }, c.label))));
    const body = rows.map((r) => {
      const nav = rowNavigable(r);
      return h('tr', { class: nav ? 'nav' : null, tabindex: nav ? '0' : null, 'data-element-id': `${elementId}.row.${r.id}`,
        'data-interaction-id': nav ? 'interaction.open-task' : null, role: nav ? 'link' : null, 'aria-label': nav ? `Otwórz ${r.id}` : null,
        onclick: nav ? () => onRow(r) : null, onkeydown: nav ? (e) => { if (e.key === 'Enter') onRow(r); } : null },
      columns.map((c) => h('td', { class: c.right ? 'r num' : null }, c.cell(r))));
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
  function stateTimeline({ detail, start, end, now, selected, onSelect, elementId, compact }) {
    const scale = axisScale(start, end);
    const events = detail.events || [];
    const lane = h('div', { class: compact ? 'tl-lane' : 'tl-lane tall' });
    detail.states.forEach((st, i) => {
      if (st.state === 'closed' || st.state === 'cancelled') return;
      const stEnd = st.end || now;
      const id = `${elementId}.state.${i}`;
      const seg = h(compact ? 'div' : 'button', { class: `tl-seg st-${st.state} ${st.end ? '' : 'open-end'}`, style: `left:${scale.pct(st.start)}%;width:${scale.pct(stEnd) - scale.pct(st.start)}%;background-color:var(--st-${st.state})`,
        'data-element-id': id, 'data-interaction-id': compact ? null : 'interaction.select-state-segment', 'aria-pressed': compact ? null : (selected === id ? 'true' : 'false'),
        'aria-label': `${L.states[st.state]}, ${hm(st.start)}–${st.end ? hm(st.end) : 'teraz'}, ${dur(minutesBetween(st.start, stEnd))}`,
        onclick: compact ? null : () => onSelect({ kind: 'state', id, data: st, end: stEnd }) }, h('span', { class: 'lbl' }, `${L.states[st.state]} · ${dur(minutesBetween(st.start, stEnd))}`));
      tooltipOn(seg, `${L.states[st.state]} · ${hm(st.start)}–${st.end ? hm(st.end) : 'teraz'} · ${dur(minutesBetween(st.start, stEnd))}`);
      lane.append(seg);
    });
    events.filter((e) => e.type === 'question_user').forEach((e) => {
      lane.append(h('div', { class: 'tl-wait', style: `left:${scale.pct(e.at)}%;width:${scale.pct(e.end) - scale.pct(e.at)}%`, title: 'czekanie na Tomasza' }));
    });
    events.filter((e) => e.type === 'return').forEach((e) => lane.append(h('div', { class: 'tl-mark', style: `left:${scale.pct(e.at)}%` })));
    const isOpen = !detail.states[detail.states.length - 1].end && !['closed', 'cancelled'].includes(detail.states[detail.states.length - 1].state);
    if (isOpen && !compact) lane.append(h('div', { class: 'tl-now', style: `left:${scale.pct(now)}%` }, h('span', {}, 'teraz')));
    if (compact) {
      const phases = detail.states.filter((x) => !['closed', 'cancelled'].includes(x.state)).map((x) => h('span', {}, h('i', { class: 'sw', style: `background:var(--st-${x.state})` }), `${L.states[x.state]} ${dur(minutesBetween(x.start, x.end || now))}`));
      return h('div', { class: 'tl compact', 'data-component-id': 'component.state-timeline', 'data-element-id': elementId, 'data-variant': 'compact' }, lane, h('div', { class: 'tl-legend' }, phases));
    }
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
  const EV_ICON = { created: '+', started: '▶', question_user: '?', question_lead: '?', question: '?', answer: '↪', test_run: '⧗', gates: '⧗', candidate: '↑', return: '↩', review: '◎',
    user_acceptance: '★', plan: '☰', commit: '●', closed: '✓', suspended: '‖', resumed: '▶', cancelled: '✕' };
  function eventList({ events, selected, onSelect, elementId }) {
    return h('ul', { class: 'events', 'data-component-id': 'component.event-list', 'data-element-id': elementId },
      events.map((e) => {
        const id = `${elementId}.event.${e.id}`;
        return h('li', {}, h('button', { class: 'ev', 'aria-pressed': selected === id ? 'true' : 'false', 'data-element-id': id,
          'data-interaction-id': 'interaction.select-event', onclick: () => onSelect({ kind: 'event', id, data: e }) },
        h('span', { class: 't num' }, hm(e.at)), h('span', { class: `ev-ico ${e.type}`, 'aria-hidden': 'true' }, EV_ICON[e.type] || '·'),
        h('span', {}, h('div', { class: 'ttl' }, e.title), h('div', { class: 'who' }, L.actors[e.actor])),
        e.result ? resultBadge(e.result, `${id}.result`) : h('span', {})));
      }));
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
      title = `Przypadek ${d.id}`;
      rows = [['Poziom', level(d.level)], ['Plik', d.file ? h('span', { class: 'mono' }, d.file) : h('span', { class: 'muted' }, 'bez pliku')], ['Wynik', resultBadge(d.result, `${elementId}.result`)], ['Ostatni przebieg', d.ran ? dm(d.ran) : '—'],
        d.task ? ['Zadanie', h('a', { class: 'link mono', 'data-element-id': `${elementId}.task-link`, 'data-interaction-id': 'interaction.open-task', onclick: () => onOpenTask(d.task), role: 'link', tabindex: '0' }, d.task)]
          : ['Wpis katalogu', d.entry ? h('span', { class: 'mono' }, d.entry) : h('span', { class: 'muted' }, '—')]];
    }
    return h('aside', { class: 'detail', 'aria-label': 'Szczegóły', 'data-component-id': 'component.detail-panel', 'data-element-id': elementId, 'data-variant': s.kind },
      h('div', { class: 'detail-head' }, h('h3', {}, title), h('button', { class: 'close-x', 'aria-label': 'Zamknij szczegóły', 'data-element-id': `${elementId}.close`,
        'data-interaction-id': 'interaction.close-detail', onclick: onClose }, '✕')),
      h('dl', {}, rows.map(([k, v]) => [h('dt', {}, k), h('dd', {}, v)])));
  }

  /* Wynik kryterium: najgorszy z przypadków, bez przypadków — bez testu albo zaplanowany; same przypadki ręczne — ręczny. */
  function criterionResult(c) {
    if (!c.cases.length) return c.planned ? 'planned' : 'no_test';
    for (const r of ['fail', 'stale', 'not_run', 'running', 'no_test', 'planned']) if (c.cases.some((k) => k.result === r)) return r;
    if (c.cases.every((k) => k.result === 'manual')) return 'manual';
    return 'pass';
  }

  /* component.requirement-row */
  function requirementRow(r, { expanded, onToggle, onOpen, onOpenTask, elementId }) {
    const results = r.criteria.map(criterionResult);
    const n = (k) => results.filter((x) => x === k).length;
    const tally = r.status && !r.criteria.length ? h('span', { class: 'tally muted', 'data-element-id': `${elementId}.status` }, `stan: ${r.status}`)
      : h('span', { class: 'tally' }, ['pass', 'fail', 'stale', 'not_run', 'no_test', 'planned', 'manual'].filter((k) => n(k)).map((k) => resultBadge(k, `${elementId}.tally.${k}`, String(n(k)))));
    const body = expanded ? h('div', { class: 'req-body' },
      r.criteria.map((c) => h('div', { class: 'crit' }, h('span', { class: 'mono' }, c.id), h('span', {}, c.text, h('div', { class: 'muted', style: 'font-size:12px;margin-top:2px' },
        c.cases.length ? `${c.cases.length} ${c.cases.length === 1 ? 'przypadek' : 'przypadki'} testów` : (c.planned ? `test zaplanowany w ${c.planned}` : 'brak testu'))),
      resultBadge(criterionResult(c), `${elementId}.${c.id}.result`))),
      h('div', { class: 'req-tasks', style: 'padding-top:10px' }, r.tasks.length ? 'Zadania:' : 'Bez zadań', r.tasks.map((t) => h('a', { class: 'link mono', role: 'link', tabindex: '0', 'data-element-id': `${elementId}.task.${t}`,
        'data-interaction-id': 'interaction.open-task', onclick: () => onOpenTask(t) }, t)),
      h('span', { style: 'flex:1' }), h('a', { class: 'link', role: 'link', tabindex: '0', 'data-element-id': `${elementId}.open`, 'data-interaction-id': 'interaction.open-requirement', onclick: onOpen }, 'Szczegóły wymagania'))) : null;
    return h('div', { class: 'req', 'data-component-id': 'component.requirement-row', 'data-element-id': elementId, 'data-variant': expanded ? 'expanded' : 'collapsed', 'data-expanded': expanded ? 'true' : 'false' },
      h('button', { class: 'req-head', 'aria-expanded': expanded ? 'true' : 'false', 'data-element-id': `${elementId}.toggle`, 'data-interaction-id': 'interaction.toggle-requirement', onclick: onToggle },
        h('span', { class: 'chev', 'aria-hidden': 'true' }, '›'), h('span', { class: 'mono' }, r.id), h('span', { class: 'ttl' }, r.title),
        r.status && !r.criteria.length ? null : h('span', { class: 'muted' }, `${r.criteria.length} kryt.`), tally), body);
  }

  /* component.test-case-row */
  function testCaseRow(k, { selected, onSelect, elementId }) {
    return h('button', { class: 'case', 'aria-pressed': selected ? 'true' : 'false', 'data-component-id': 'component.test-case-row', 'data-element-id': elementId,
      'data-interaction-id': 'interaction.select-test-case', onclick: onSelect },
    h('span', { class: 'mono' }, k.id), h('span', {}, level(k.level)), h('span', { class: 'mono muted' }, k.file || '—'), resultBadge(k.result, `${elementId}.result`), h('span', { class: 'muted num' }, k.ran ? dm(k.ran) : '—'));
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

  /* component.app-shell */
  function appShell({ products, currentProduct, crumbs, tabs, refresh, banner, content, panel, onProduct, onHome }) {
    const nav = h('nav', { class: 'shell-nav', 'aria-label': 'Produkty' },
      h('div', { class: 'shell-brand' }, 'Centrum dowodzenia', h('small', {}, 'Software Factory')),
      h('button', { class: 'nav-item', 'data-element-id': 'element.nav.overview', 'data-interaction-id': 'interaction.open-overview', 'aria-current': currentProduct ? null : 'page', onclick: onHome }, h('span', { class: 'name' }, 'Przegląd')),
      h('div', { class: 'shell-section' }, 'Produkty'),
      products.map((p) => navItem(p, { current: currentProduct === p.id, elementId: `element.nav.product.${p.id}`, onSelect: () => onProduct(p.id) })));
    const top = h('header', { class: 'shell-top' }, h('div', { class: 'shell-crumbs' }, crumbs), tabs ? h('div', { class: 'shell-tabs', role: 'tablist' }, tabs) : null, h('div', { class: 'shell-spacer' }), refresh);
    const main = h('main', { class: `shell-content ${panel ? 'with-panel' : ''}` }, panel ? [h('div', { class: 'scroll' }, banner, content), panel] : [banner, content]);
    return h('div', { class: 'shell', 'data-component-id': 'component.app-shell', 'data-element-id': 'element.app-shell' }, nav, h('div', { class: 'shell-main' }, top, main));
  }

  window.CC = { h, dur, durS, hm, dm, minutesBetween, labels: L, stateBadge, resultBadge, signal, navItem, refreshStatus, metric, productCard, filterBar, dataTable,
    stateTimeline, workTimeline, categoryBreakdown, eventList, detailPanel, requirementRow, testCaseRow, emptyState, errorBanner, appShell, criterionResult };
})();
